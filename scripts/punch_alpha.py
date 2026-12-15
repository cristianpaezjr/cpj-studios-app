#!/usr/bin/env python3
"""Punch real alpha from chroma-green or edge-connected checker/light backgrounds."""

from __future__ import annotations

import sys
from collections import deque
from pathlib import Path

from PIL import Image


def is_chroma_green(r: int, g: int, b: int) -> bool:
    return g >= 90 and g >= r + 30 and g >= b + 30


def is_light_or_checker_bg(r: int, g: int, b: int) -> bool:
    mx, mn = max(r, g, b), min(r, g, b)
    sat = mx - mn
    avg = (r + g + b) / 3.0
    # white / light gray / drawn checker tiles
    if sat <= 28 and avg >= 155:
        return True
    if sat <= 22 and 95 <= avg <= 210:
        return True
    return False


def flood_transparent(img: Image.Image, predicate) -> Image.Image:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    seen = [[False] * h for _ in range(w)]
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))

    while q:
        x, y = q.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or seen[x][y]:
            continue
        seen[x][y] = True
        r, g, b, a = px[x, y]
        if a == 0:
            continue
        if not predicate(r, g, b):
            continue
        px[x, y] = (r, g, b, 0)
        q.append((x + 1, y))
        q.append((x - 1, y))
        q.append((x, y + 1))
        q.append((x, y - 1))

    # Soften fringe: kill near-bg pixels adjacent to transparency
    px = rgba.load()
    kill: list[tuple[int, int]] = []
    for x in range(w):
        for y in range(h):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if not predicate(r, g, b):
                continue
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < w and 0 <= ny < h and px[nx, ny][3] == 0:
                    kill.append((x, y))
                    break
    for x, y in kill:
        r, g, b, _ = px[x, y]
        px[x, y] = (r, g, b, 0)

    return rgba


def process(path: Path, out: Path) -> None:
    img = Image.open(path)
    sample = img.convert("RGB")
    # Prefer chroma if corners look green
    corners = [
        sample.getpixel((2, 2)),
        sample.getpixel((sample.width - 3, 2)),
        sample.getpixel((2, sample.height - 3)),
        sample.getpixel((sample.width - 3, sample.height - 3)),
    ]
    greenish = sum(1 for c in corners if is_chroma_green(*c[:3])) >= 2
    pred = is_chroma_green if greenish else is_light_or_checker_bg
    result = flood_transparent(img, pred)
    out.parent.mkdir(parents=True, exist_ok=True)
    result.save(out, "PNG")
    print(f"ok {out.name} ({'chroma' if greenish else 'edge-bg'})")


def main() -> None:
    if len(sys.argv) < 3:
        print("usage: punch_alpha.py <in> <out>")
        sys.exit(1)
    process(Path(sys.argv[1]), Path(sys.argv[2]))


if __name__ == "__main__":
    main()
