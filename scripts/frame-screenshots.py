#!/usr/bin/env python3
"""Puts each raw 1320x2868 simulator screenshot in a folder into the device
frame used by the landing page's phone images, writing public/media-kit/framed.
The raw screenshots are not kept in this repo.

Needs Pillow:  python3 scripts/frame-screenshots.py <folder of raw screenshots>
Then run scripts/build-media-kit-zip.sh to refresh the zip.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

PUBLIC = Path(__file__).resolve().parent.parent / "public"
FRAME = PUBLIC / "images/phones/device_home.png"  # 3000x6000, frame around a screen
OUT = PUBLIC / "media-kit/framed"

# Measured on the frame image: where its screen sits, and its Dynamic Island.
SCREEN = (181, 134, 2638, 5732)  # x, y, width, height
SCREEN_RADIUS = 372
ISLAND = (1128, 214, 1870, 436)  # left, top, right, bottom
OUT_SIZE = (1500, 3000)


def rounded_mask(size, radius, scale=2):
    big = Image.new("L", (size[0] * scale, size[1] * scale), 0)
    ImageDraw.Draw(big).rounded_rectangle(
        (0, 0, big.width - 1, big.height - 1), radius * scale, fill=255
    )
    return big.resize(size, Image.LANCZOS)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    raw = Path(sys.argv[1]).expanduser()
    OUT.mkdir(exist_ok=True)
    frame = Image.open(FRAME).convert("RGBA")
    x, y, w, h = SCREEN

    # Black out the frame's own screen so nothing of it shows at the edges.
    base = frame.copy()
    pad = 4
    blank = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 255))
    base.paste(blank, (x - pad, y - pad), rounded_mask(blank.size, SCREEN_RADIUS + pad))
    mask = rounded_mask((w, h), SCREEN_RADIUS)

    for shot in sorted(raw.glob("*.png")):
        screen = Image.open(shot).convert("RGBA").resize((w, h), Image.LANCZOS)
        framed = base.copy()
        framed.paste(screen, (x, y), mask)
        ImageDraw.Draw(framed).rounded_rectangle(ISLAND, 111, fill=(0, 0, 0, 255))
        framed.resize(OUT_SIZE, Image.LANCZOS).save(OUT / shot.name, optimize=True)
        print("wrote", OUT / shot.name)


if __name__ == "__main__":
    main()
