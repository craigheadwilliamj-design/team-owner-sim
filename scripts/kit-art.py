#!/usr/bin/env python3
"""Turns the Wikipedia uniform template into the shapes the game colors in, and writes them into the page.

    python3 scripts/kit-art.py             scripts/kit-template/*.png -> KIT_ART in season-desk.html, then index.html
    python3 scripts/kit-art.py --no-build  leave index.html alone

The template is Wikipedia's American football uniform: partly transparent PNGs laid over solid color, so the
transparent pixels are where a color goes and the rest is outline. Sources (Wikimedia Commons):
    helmet.png     "Kit helmet af.png"               Rolando, CC BY-SA 3.0
    arm-left.png   "Kit left arm af.png"             Rolando, CC BY-SA 3.0 (arm-right.png is its mirror)
    body.png       "Kit body af whitenumbers.png"    Rolando, CC BY-SA 3.0
    trousers.png   "Kit trousers.png"                Rolando, CC BY-SA 3.0
    socks.png      "Kit socks af.png"                Louis Alberto Guel, public domain
The shapes this writes are adapted from them, so they carry CC BY-SA 3.0 too.

The pieces sit where the template puts them, on one 100x170 canvas: helmet at (0,0), left arm (0,31), body (31,31),
right arm (69,31), trousers (0,90), socks (0,150). Each pixel becomes one of:
  outside    white joined to the edge (and the gaps in the facemask): left out, so the page shows through
  a region   a spot the game colors: shell, mask, ear, sleeve, body, collar, num, pants, socks
  ink        the template's own outline, drawn over the colors at its own darkness
Regions and ink go out as SVG path data made of pixel rectangles. Generated extras ride along: the number outline
(the numbers grown by a pixel), the shoulder yoke, the jersey as a whole (for patterns), and helmet stripes that
follow the crown, worked out at twice the resolution so they keep their curve.

Needs Pillow (pip install pillow).
"""
import argparse, json, math, subprocess
from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'scripts' / 'kit-template'
START, END = '/* kit-art:start */', '/* kit-art:end */'
W, H = 100, 170
CELLS = {'helmet': (0, 0), 'arm-left': (0, 31), 'body': (31, 31), 'arm-right': (69, 31), 'trousers': (0, 90), 'socks': (0, 150)}
EAR = (46, 17)  # a pixel of the helmet's ear hole


def lum(p):
    return (p[0] + p[1] + p[2]) / 3


def runs_path(cells, scale=1):
    """SVG path data covering a set of (x, y) pixels: runs on each row, stacked into rectangles where rows repeat."""
    rows = {}
    for x, y in cells:
        rows.setdefault(y, []).append(x)
    spans = {}
    for y, xs in rows.items():
        xs.sort()
        out, s = [], xs[0]
        for a, b in zip(xs, xs[1:] + [None]):
            if b != a + 1:
                out.append((s, a + 1))
                if b is not None:
                    s = b
        spans[y] = out
    parts, open_ = [], {}
    for y in sorted(spans) + [None]:
        cur = set(spans.get(y, [])) if y is not None else set()
        for sp in list(open_):
            if sp not in cur or (y is not None and open_[sp][1] != y):
                y0, y1 = open_.pop(sp)
                parts.append((sp[0], y0, sp[1] - sp[0], y1 - y0))
        for sp in cur:
            if sp in open_:
                open_[sp] = (open_[sp][0], y + 1)
            else:
                open_[sp] = (y, y + 1)
    fmt = lambda v: ('%g' % (v / scale))
    parts.sort(key=lambda r: (r[1], r[0]))
    return ''.join('M%s,%sh%sv%sh-%sz' % (fmt(x), fmt(y), fmt(w), fmt(h), fmt(w)) for x, y, w, h in parts)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--page', default=str(ROOT / 'season-desk.html'))
    ap.add_argument('--no-build', action='store_true')
    args = ap.parse_args()

    canvas = Image.new('RGBA', (W, H), (255, 255, 255, 255))
    cell_of = {}
    for name, (ox, oy) in CELLS.items():
        im = Image.open(SRC / (name + '.png')).convert('RGBA')
        canvas.paste(im, (ox, oy))
        for y in range(im.size[1]):
            for x in range(im.size[0]):
                cell_of[(ox + x, oy + y)] = name
    px = canvas.load()
    inside = lambda x, y: 0 <= x < W and 0 <= y < H
    nb4 = lambda x, y: ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1))
    white = lambda p: p[3] == 255 and lum(p) >= 250
    clear = lambda p: p[3] < 100 or (p[3] < 255 and lum(p) >= 160)  # where color shows through

    # Outside: white joined to the edge of the canvas.
    outside = set()
    q = deque([(x, y) for x in range(W) for y in (0, H - 1)] + [(x, y) for y in range(H) for x in (0, W - 1)])
    while q:
        x, y = q.popleft()
        if (x, y) in outside or not inside(x, y) or not white(px[x, y]):
            continue
        outside.add((x, y))
        q.extend(nb4(x, y))

    # Components of clear pixels and of enclosed white, each within its own piece.
    seen, comps = set(), []
    for y in range(H):
        for x in range(W):
            if (x, y) in outside or (x, y) in seen:
                continue
            p = px[x, y]
            kind = 'clear' if clear(p) else 'white' if white(p) else None
            if not kind:
                continue
            cell, comp, q = cell_of[(x, y)], [], deque([(x, y)])
            while q:
                a, b = q.popleft()
                if (a, b) in seen or (a, b) in outside or not inside(a, b) or cell_of[(a, b)] != cell:
                    continue
                pp = px[a, b]
                if (clear(pp) and kind == 'clear') or (white(pp) and kind == 'white'):
                    seen.add((a, b))
                    comp.append((a, b))
                    q.extend(nb4(a, b))
            comps.append((cell, kind, comp))

    region = {}
    def sleeve_side(x, y):
        """Left-arm pixels below the shoulder seam and outside the armpit line belong to the sleeve."""
        return y - 31 > 13 + (x - 16) * 0.5625 and x <= 28 and y - 31 <= 37
    for cell, kind, comp in comps:
        for (x, y) in comp:
            if cell == 'helmet':
                if kind == 'white':
                    name = 'ear' if abs(x - EAR[0]) <= 2 and abs(y - EAR[1]) <= 2 else None
                elif len(comp) <= 2:
                    name = 'mask' if x >= 57 and y >= 20 else None
                else:
                    name = 'mask' if x >= 57 and y >= 20 else 'shell'
            elif cell in ('arm-left', 'arm-right'):
                lx = x if cell == 'arm-left' else 99 - x
                name = 'sleeve' if kind == 'clear' and sleeve_side(lx, y) else 'body' if kind == 'clear' else None
            elif cell == 'body':
                name = 'body' if kind == 'clear' else ('collar' if y - 31 <= 15 else 'num')
            elif cell == 'trousers':
                name = 'pants' if kind == 'clear' else None
            else:
                name = 'socks' if kind == 'clear' else None
            if name:
                region[(x, y)] = name
            else:
                outside.add((x, y))

    # Ink: what the template draws over the colors. Partly see-through ink takes the color of the region beside it.
    ink = {}
    for y in range(H):
        for x in range(W):
            if (x, y) in outside or region.get((x, y)) in ('ear', 'collar', 'num'):
                continue
            p = px[x, y]
            if p[3] == 255 and not white(p):
                L = lum(p)
                g, a = (0, (255 - L) / 255) if L >= 140 else (round(L), 1.0)
            elif 0 < p[3] < 255:
                g, a = round(lum(p)), p[3] / 255
            else:
                continue
            a = round(a * 8) / 8
            if a >= 1 / 8:
                ink[(x, y)] = (min((0, 40, 80, 125), key=lambda v: abs(v - g)), a)
    q = deque(region)
    while q:
        x, y = q.popleft()
        for n in nb4(x, y):
            if n in ink and n not in region and ink[n][1] < 1 and cell_of[n] == cell_of[(x, y)]:
                region[n] = region[(x, y)]
                q.append(n)

    cells = lambda name: {c for c, r in region.items() if r == name}
    art = {name: runs_path(cells(name)) for name in ('shell', 'mask', 'ear', 'sleeve', 'body', 'collar', 'num', 'pants', 'socks')}
    num, body = cells('num'), cells('body')
    art['numOut'] = runs_path({n for c in num for n in nb4(*c) + ((c[0] + 1, c[1] + 1), (c[0] - 1, c[1] - 1), (c[0] + 1, c[1] - 1), (c[0] - 1, c[1] + 1)) if n in body})
    jersey = body | cells('sleeve')
    art['yoke'] = runs_path({c for c in jersey if c[1] <= 31 + 15})
    art['jersey'] = runs_path(jersey | cells('collar') | num)

    # Helmet stripes at twice the resolution: bands at a set depth below the crown, over the top of the shell.
    shell2 = {(2 * x + i, 2 * y + j) for (x, y) in cells('shell') | cells('mask') for i in (0, 1) for j in (0, 1)}
    edge2 = [(x, y) for (x, y) in shell2 if any(n not in shell2 for n in nb4(x, y))]
    top2 = [(x, y) for (x, y) in edge2 if y < 2 * 15 and x < 2 * 58]
    def depth(x, y):
        return min(math.hypot(x - a, y - b) for a, b in top2)
    crown = [(x, y) for (x, y) in shell2 if y < 2 * 17 and 2 * 34 <= x < 2 * 57]
    d = {c: depth(*c) for c in crown}
    bands = {'single': [('C', 1, 4.5)], 'double': [('C', 1, 3), ('C', 4.5, 6.5)], 'triple': [('C', 1, 2.5), ('C', 4, 5.5), ('C', 7, 8.5)],
             'wide': [('C', 1, 7)]}
    stripes = {}
    for kind, bb in bands.items():
        C = {c for c in crown if any(lo <= d[c] < hi for _, lo, hi in bb)}
        lo, hi = bb[0][1], bb[-1][2]
        B = {c for c in crown if lo <= d[c] < hi and c not in C}
        stripes[kind] = {'C': runs_path(C, 2), 'B': runs_path(B, 2)}
    art['stripe'] = stripes

    groups = {}
    for (x, y), (g, a) in ink.items():
        groups.setdefault(('h' if y < 31 else 'b', g, a), set()).add((x, y))
    art['ink'] = {'helmet': [], 'body': []}
    for (part, g, a), cs in sorted(groups.items()):
        art['ink']['helmet' if part == 'h' else 'body'].append(['#%02x%02x%02x' % (g, g, g), a, runs_path(cs)])

    page_path = Path(args.page)
    page = page_path.read_text()
    i, j = page.index(START) + len(START), page.index(END)
    block = '\nconst KIT_ART=' + json.dumps(art, separators=(',', ':')) + ';\n'
    page_path.write_text(page[:i] + block + page[j:])
    print('KIT_ART: %d characters' % len(block))
    if not args.no_build:
        subprocess.run(['node', str(ROOT / 'scripts' / 'build.js')], check=True)


if __name__ == '__main__':
    main()
