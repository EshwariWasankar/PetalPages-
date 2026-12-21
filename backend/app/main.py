"""PetalPages API — Phase 5."""
from __future__ import annotations

import logging
import time

from fastapi import Depends, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .llm import LLMError, analyze
from .schemas import AnalyzeRequest, AnalyzeResponse, GuestSessionResponse
from .security import issue_guest_token, rate_limit_ok, verify_guest_token

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(name)s %(levelname)s %(message)s")
# Privacy: never log diary content — only metadata.
log = logging.getLogger("petalpages.api")

app = FastAPI(title="PetalPages API", version="0.5.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5199", "http://localhost:5175", "http://localhost:5174", "http://localhost:5173", "capacitor://localhost", "http://localhost"],
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)

_started = time.time()


@app.get("/health")
def health() -> dict:
    s = get_settings()
    return {
        "ok": True,
        "service": "petalpages-api",
        "uptimeSec": round(time.time() - _started, 1),
        "llmConfigured": bool(s.gemini_api_key),
    }


@app.post("/api/v1/auth/guest-session", response_model=GuestSessionResponse)
def guest_session(request: Request) -> GuestSessionResponse:
    # light abuse guard on session minting
    ip = request.client.host if request.client else "unknown"
    if not rate_limit_ok(f"guest:{ip}"):
        raise HTTPException(status_code=429, detail="rate limited")
    token, expires = issue_guest_token()
    return GuestSessionResponse(token=token, expiresAt=expires)


def _subject(authorization: str | None) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="missing bearer token")
    sub = verify_guest_token(authorization.removeprefix("Bearer ").strip())
    if not sub:
        raise HTTPException(status_code=401, detail="invalid or expired token")
    return sub


@app.post("/api/v1/emotion/analyze", response_model=AnalyzeResponse)
async def emotion_analyze(
    req: AnalyzeRequest,
    request: Request,
    authorization: str | None = Header(default=None),
) -> AnalyzeResponse:
    s = get_settings()
    sub = _subject(authorization)

    if len(req.text) > s.max_text_chars:
        raise HTTPException(status_code=413, detail="text too large")
    if not rate_limit_ok(sub):
        raise HTTPException(status_code=429, detail="rate limited — try again shortly")

    t0 = time.time()
    try:
        resp = await analyze(req)
    except LLMError as e:
        log.warning("analyze failed for %s: %s", sub, e)
        raise HTTPException(status_code=502, detail="analysis unavailable")
    log.info("analyze ok sub=%s rev=%d ms=%d", sub, req.contentRevision, round((time.time() - t0) * 1000))
    return resp
