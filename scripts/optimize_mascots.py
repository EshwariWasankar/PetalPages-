"""Normalize the 16 mascot PNGs into web-optimized WebP assets.

Rules (per PRODUCT_SPEC §10):
- Regular expressions -> consistent ~512x512 transparent canvases,
  preserved aspect/proportions, consistent baseline, no stretching.
- welcome_peeking.png / side_peeking.png -> special compositions,
  scaled to fit a 512px box preserving aspect, no regular alignment.
- Originals in petal_pages_refereces_sources are never modified.

Output: src/assets/mascot/<canonical>.webp
"""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(r"D:\petal_pages🌸")
SRC = ROOT / "petal_pages_refereces_sources" / "mascot"
OUT = ROOT / "cute project ❤️(●'◡'●)" / "src" / "assets" / "mascot"

CANVAS = 512
# Regular expressions: fit character bbox into this box, bottom-aligned.
REGULAR_BOX = 420
BASELINE_Y = 500
SPECIAL_FIT = 500  # max dimension for peeking compositions

SPECIAL = {"welcome_peeking.png", "side_peeking.png"}


def alpha_bbox(im: Image.Image):
    alpha = im.getchannel("A")
    # threshold to ignore faint noise
    mask = alpha.point(lambda a: 255 if a > 8 else 0)
    return mask.getbbox()


def process_regular(im: Image.Image) -> Image.Image:
    bbox = alpha_bbox(im)
    if not bbox:
        raise ValueError("empty alpha")
    crop = im.crop(bbox)
    w, h = crop.size
    scale = REGULAR_BOX / max(w, h)
    nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
    crop = crop.resize((nw, nh), Image.LANCZOS)
    canvas = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    x = (CANVAS - nw) // 2
    y = BASELINE_Y - nh
    canvas.alpha_composite(crop, (x, y))
    return canvas


def process_special(im: Image.Image) -> Image.Image:
    w, h = im.size
    scale = SPECIAL_FIT / max(w, h)
    nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
    resized = im.resize((nw, nh), Image.LANCZOS)
    canvas = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    canvas.alpha_composite(resized, ((CANVAS - nw) // 2, (CANVAS - nh) // 2))
    return canvas


def canonical(name: str) -> str:
    return name.replace(".png", "").replace("_", "-") + ".webp"


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    report = []
    for src in sorted(SRC.glob("*.png")):
        im = Image.open(src).convert("RGBA")
        out_im = process_special(im) if src.name in SPECIAL else process_regular(im)
        dest = OUT / canonical(src.name)
        out_im.save(dest, "WEBP", quality=88, method=6)
        report.append(
            {
                "src": src.name,
                "src_size": src.stat().st_size,
                "src_dims": f"{im.width}x{im.height}",
                "out": dest.name,
                "out_size": dest.stat().st_size,
                "out_dims": "512x512",
            }
        )
        print(f"{src.name:28} {im.width}x{im.height} -> {dest.name} ({dest.stat().st_size/1024:.0f} KB)")
    (OUT / "manifest.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    total_src = sum(r["src_size"] for r in report)
    total_out = sum(r["out_size"] for r in report)
    print(f"\nTotal: {total_src/1e6:.1f} MB -> {total_out/1e6:.2f} MB")


if __name__ == "__main__":
    main()
