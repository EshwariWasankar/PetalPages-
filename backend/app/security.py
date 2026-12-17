"""Guest-session tokens + in-memory rate limiting.

Guest sessions let local-only users use AI without registration: the server
issues a signed, revocable-ish token with a TTL and strict per-token limits.
Dev-grade HMAC token — production should move to a DB-backed session store.
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import time
import uuid
from collections import defaultdict, deque

from .config import get_settings


def _b64e(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode()


def _b64d(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))


def issue_guest_token() -> tuple[str, str]:
    """Return (token, expiresAt-iso)."""
    s = get_settings()
    ttl = s.guest_session_ttl_hours * 3600
    payload = {"sub": f"guest-{uuid.uuid4().hex[:16]}", "iat": int(time.time()), "exp": int(time.time()) + ttl}
    body = _b64e(json.dumps(payload, separators=(",", ":")).encode())
    sig = hmac.new(s.session_secret.encode(), body.encode(), hashlib.sha256).digest()
    token = f"{body}.{_b64e(sig)}"
    expires_at = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(payload["exp"]))
    return token, expires_at


def verify_guest_token(token: str) -> str | None:
    """Return subject id if valid & unexpired, else None."""
    s = get_settings()
    try:
        body, sig = token.split(".", 1)
    except ValueError:
        return None
    expected = hmac.new(s.session_secret.encode(), body.encode(), hashlib.sha256).digest()
    if not hmac.compare_digest(_b64d(sig), expected):
        return None
    try:
        payload = json.loads(_b64d(body))
    except Exception:
        return None
    if int(payload.get("exp", 0)) < time.time():
        return None
    sub = payload.get("sub")
    return sub if isinstance(sub, str) else None


class RateLimiter:
    """Simple sliding-window per-subject limiter (in-memory, per-process)."""

    def __init__(self) -> None:
        self._hits: dict[str, deque[float]] = defaultdict(deque)

    def allow(self, key: str, limit: int, window_s: float = 60.0) -> bool:
        now = time.monotonic()
        q = self._hits[key]
        while q and now - q[0] > window_s:
            q.popleft()
        if len(q) >= limit:
            return False
        q.append(now)
        return True


_limiter = RateLimiter()


def rate_limit_ok(subject: str) -> bool:
    return _limiter.allow(subject, get_settings().analyze_rate_per_min, 60.0)
