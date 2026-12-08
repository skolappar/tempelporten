#!/usr/bin/env python3
"""Ikoner för Tempelporten: ett trappstegstorn (shikhara) med gyllene krona, på indigo botten."""
import os
from PIL import Image, ImageDraw

ACC = (46, 64, 87)       # indigo
PAPER = (251, 246, 236)
GULD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    k = 0.72 if maskable else 0.90
    # sockel
    bw = S * 0.62 * k
    bx = (S - bw) / 2
    by = S * 0.74
    bh = S * 0.10 * k
    d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=S * 0.012, fill=PAPER)
    # tre trappsteg som smalnar av uppåt
    for i in range(3):
        f = 1 - i * 0.22
        w = bw * f
        h = S * 0.13 * k
        x = (S - w) / 2
        y = by - (i + 1) * h
        d.rounded_rectangle([x, y, x + w, y + h], radius=S * 0.010, fill=PAPER)
    # krona och gyllene knopp
    cy = by - 3 * S * 0.13 * k
    r = S * 0.055 * k
    d.ellipse([S / 2 - r, cy - r * 2.0, S / 2 + r, cy], fill=GULD)
    # port i sockeln
    pw = bw * 0.22
    ph = bh * 0.78
    d.rounded_rectangle([S / 2 - pw / 2, by + bh - ph, S / 2 + pw / 2, by + bh], radius=pw * 0.25, fill=ACC)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
