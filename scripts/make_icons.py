#!/usr/bin/env python3
"""Draw the Bob's Radio app icons (no extra libraries needed).

A big yellow circle with a black play triangle on a black background —
the same shape as the main Play button, so it's easy to recognise.

Usage: python3 scripts/make_icons.py
"""
import struct
import zlib
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "icons"
BLACK = (0, 0, 0)
YELLOW = (255, 214, 10)
SS = 3  # supersampling for smooth edges


def inside_triangle(x, y, a, b, c):
    def side(p, q, r):
        return (p[0] - r[0]) * (q[1] - r[1]) - (q[0] - r[0]) * (p[1] - r[1])

    d1, d2, d3 = side((x, y), a, b), side((x, y), b, c), side((x, y), c, a)
    neg = d1 < 0 or d2 < 0 or d3 < 0
    pos = d1 > 0 or d2 > 0 or d3 > 0
    return not (neg and pos)


def colour_at(u, v):
    """u, v in 0..1. Returns an RGB tuple."""
    dx, dy = u - 0.5, v - 0.5
    if dx * dx + dy * dy > 0.36 ** 2:
        return BLACK
    if inside_triangle(u, v, (0.40, 0.31), (0.68, 0.5), (0.40, 0.69)):
        return BLACK
    return YELLOW


def render(size):
    rows = []
    for py in range(size):
        row = bytearray([0])  # PNG filter type 0
        for px in range(size):
            r = g = b = 0
            for sy in range(SS):
                for sx in range(SS):
                    c = colour_at((px + (sx + 0.5) / SS) / size, (py + (sy + 0.5) / SS) / size)
                    r += c[0]; g += c[1]; b += c[2]
            n = SS * SS
            row += bytes((r // n, g // n, b // n))
        rows.append(bytes(row))
    return b"".join(rows)


def write_png(path, size):
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(render(size), 9))
    png += chunk(b"IEND", b"")
    path.write_bytes(png)
    print("wrote", path.relative_to(OUT.parent.parent))


SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="#000000"/>
  <circle cx="50" cy="50" r="36" fill="#ffd60a"/>
  <path d="M40 31 L68 50 L40 69 Z" fill="#000000"/>
</svg>
"""

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    write_png(OUT / "icon-192.png", 192)
    write_png(OUT / "icon-512.png", 512)
    write_png(OUT / "apple-touch-icon.png", 180)
    (OUT / "icon.svg").write_text(SVG)
    print("wrote web/icons/icon.svg")
