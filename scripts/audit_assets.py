"""PetalPages asset audit — scans the read-only resource collection and emits JSON.

Run with the asset-audit venv python:
  D:\\petal_pages<emoji>\\_devtools\\python\\asset-audit\\Scripts\\python.exe scripts\\audit_assets.py
"""
import json
import os
import sys
from pathlib import Path

from PIL import Image
from mutagen.mp3 import MP3
from mutagen.wave import WAVE

ROOT = Path(r"D:\petal_pages🌸")
RESOURCES = ROOT / "petal_pages_refereces_sources"
APP_IMPORTS = ROOT / "cute project ❤️(●'◡'●)" / "src" / "imports"
OUT = ROOT / "cute project ❤️(●'◡'●)" / "docs" / "asset-audit.json"

IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}
AUDIO_EXT = {".mp3", ".wav", ".ogg", ".m4a"}


def probe_image(p: Path):
    info = {"format": p.suffix.lstrip(".").lower()}
    if p.suffix.lower() == ".svg":
        head = p.read_text(encoding="utf-8", errors="replace")[:2000]
        import re
        m = re.search(r'<svg[^>]*>', head)
        tag = m.group(0) if m else ""
        w = re.search(r'width="([\d.]+)', tag)
        h = re.search(r'height="([\d.]+)', tag)
        vb = re.search(r'viewBox="([^"]+)"', tag)
        info["dimensions"] = (
            f"{w.group(1)}x{h.group(1)}" if w and h else (vb.group(1) if vb else "unknown")
        )
        info["has_alpha"] = "alpha" in head.lower() or "fill=\"none\"" in head.lower()
        return info
    try:
        with Image.open(p) as im:
            info["dimensions"] = f"{im.width}x{im.height}"
            info["mode"] = im.mode
            if "A" in im.mode or "transparency" in im.info:
                alpha = im.getchannel("A") if "A" in im.mode else None
                if alpha is not None:
                    lo, hi = alpha.getextrema()
                    info["has_alpha"] = hi > 0 and lo < 255
                    info["alpha_range"] = f"{lo}-{hi}"
                else:
                    info["has_alpha"] = True
            else:
                info["has_alpha"] = False
    except Exception as e:  # noqa: BLE001
        info["error"] = str(e)
    return info


def probe_audio(p: Path):
    info = {"format": p.suffix.lstrip(".").lower()}
    try:
        if p.suffix.lower() == ".mp3":
            a = MP3(p)
            info["duration_s"] = round(a.info.length, 2)
            info["bitrate_kbps"] = round(a.info.bitrate / 1000, 1)
            info["sample_rate"] = a.info.sample_rate
            info["channels"] = a.info.channels
        elif p.suffix.lower() == ".wav":
            a = WAVE(p)
            info["duration_s"] = round(a.info.length, 2)
            info["bitrate_kbps"] = round(a.info.bitrate / 1000, 1)
            info["sample_rate"] = a.info.sample_rate
            info["channels"] = a.info.channels
    except Exception as e:  # noqa: BLE001
        info["error"] = str(e)
    return info


def scan(folder: Path, category_prefix: str):
    rows = []
    for p in sorted(folder.rglob("*")):
        if not p.is_file():
            continue
        ext = p.suffix.lower()
        row = {
            "original_filename": p.name,
            "original_path": str(p.relative_to(ROOT)),
            "size_bytes": p.stat().st_size,
        }
        if ext in IMAGE_EXT:
            row["category"] = "image"
            row.update(probe_image(p))
        elif ext in AUDIO_EXT:
            row["category"] = "audio"
            row.update(probe_audio(p))
        else:
            row["category"] = "other"
        rows.append(row)
    return rows


def main():
    data = {
        "resources": scan(RESOURCES, "resource"),
        "app_imports": scan(APP_IMPORTS, "app-import"),
    }
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    for section, rows in data.items():
        print(f"== {section}: {len(rows)} files")
        for r in rows:
            extra = r.get("dimensions") or f"{r.get('duration_s','?')}s" or r.get("error", "")
            print(f"  {r['original_filename']!r:70} {r['size_bytes']:>9} B  {extra}")


if __name__ == "__main__":
    main()
