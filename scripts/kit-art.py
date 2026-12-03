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
right arm (69,31), trousers (0,90), socks (0,150). The template is only 100 pixels wide, so nothing is copied pixel
for pixel: each shape is blown up eight times, softened, and traced along its edge (marching squares), which turns
the stair-steps into smooth outlines. What comes out, as SVG path data in template pixels:
  edge       each piece's silhouette; the page clips the colors to it and strokes it as the outer outline
  regions    the spots the game colors: shell, ear, sleeve, collar, num, pants, socks, and the pieces whole
  ink        the template's lines inside each piece (seams, collar, belt, the split of the legs)
  extras     the number outline (the numbers grown a pixel), the shoulder yoke, and helmet stripes that follow
             the crown at set depths
The facemask's bars are a pixel apart, too fine to trace; the page draws them as rods on the template's bars.

Needs Pillow and numpy.
"""
import argparse, json, math, subprocess
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'scripts' / 'kit-template'
START, END = '/* kit-art:start */', '/* kit-art:end */'
W, H = 100, 170
CELLS = {'helmet': (0, 0), 'arm-left': (0, 31), 'body': (31, 31), 'arm-right': (69, 31), 'trousers': (0, 90), 'socks': (0, 150)}
EAR = (46, 17)  # a pixel of the helmet's ear hole


def lum(p):
    return (p[0] + p[1] + p[2]) / 3


S = 8             # tracing detail: pixels of the template per output unit
HELMET_INK = 125  # the helmet's outline is grey, the rest black
INK_LEVEL = 0.42


def mask_of(cells):
    m = np.zeros((H, W))
    for x, y in cells:
        if 0 <= x < W and 0 <= y < H:
            m[y, x] = 1
    return m


def upsample(m):
    return np.kron(m, np.ones((S, S)))


def blur(a, sigma):
    """Gaussian blur, by rows and then columns."""
    r = max(1, int(sigma * 3))
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2)
    k /= k.sum()
    out = a
    for axis in (0, 1):
        pad = [(0, 0), (0, 0)]
        pad[axis] = (r, r)
        p = np.pad(out, pad)  # past the canvas is outside
        n = out.shape[axis]
        out = sum(w * (p[i:i + n, :] if axis == 0 else p[:, i:i + n]) for i, w in enumerate(k))
    return out


def erode(m):
    out = m.copy()
    out[1:, :] &= m[:-1, :]
    out[:-1, :] &= m[1:, :]
    out[:, 1:] &= m[:, :-1]
    out[:, :-1] &= m[:, 1:]
    out[0, :] = out[-1, :] = False
    out[:, 0] = out[:, -1] = False
    return out


def smooth(m):
    """SVG path data for a 0/1 pixel mask, its stair-steps smoothed into curves."""
    return trace(blur(upsample(m), 0.45 * S))


def trace(f, level=0.5):
    """Marching squares: the closed outlines where the field f crosses level, simplified, in template pixels."""
    f = np.pad(f, 1)
    hh, ww = f.shape
    b = f >= level
    idx = b[:-1, :-1] * 8 + b[:-1, 1:] * 4 + b[1:, 1:] * 2 + b[1:, :-1] * 1
    def cross(y0, x0, y1, x1):
        a0, a1 = f[y0, x0], f[y1, x1]
        t = (level - a0) / (a1 - a0) if a1 != a0 else 0.5
        return (x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)
    # Edges of a cell: top, right, bottom, left, as keys shared with the neighbouring cell.
    nxt = {}
    ys, xs = np.nonzero((idx > 0) & (idx < 15))
    # Segments run with the inside on the left, so loops close and holes come out reversed.
    table = {1: [(3, 2)], 2: [(2, 1)], 3: [(3, 1)], 4: [(1, 0)], 5: None, 6: [(2, 0)], 7: [(3, 0)], 8: [(0, 3)],
             9: [(0, 2)], 10: None, 11: [(0, 1)], 12: [(1, 3)], 13: [(1, 2)], 14: [(2, 3)]}
    for y, x in zip(ys.tolist(), xs.tolist()):
        c = int(idx[y, x])
        key = lambda e: (('h', y, x) if e == 0 else ('v', y, x + 1) if e == 1 else ('h', y + 1, x) if e == 2 else ('v', y, x))
        segs = table[c]
        if segs is None:
            centre = (f[y, x] + f[y, x + 1] + f[y + 1, x] + f[y + 1, x + 1]) / 4 >= level
            if c == 5:
                segs = [(1, 0), (3, 2)] if not centre else [(1, 2), (3, 0)]
            else:
                segs = [(0, 3), (2, 1)] if not centre else [(0, 1), (2, 3)]
        for a, e in segs:
            nxt[key(a)] = key(e)
    def point(k):
        kind, y, x = k
        return cross(y, x, y, x + 1) if kind == 'h' else cross(y, x, y + 1, x)
    loops = []
    while nxt:
        start, _ = next(iter(nxt.items()))
        loop, k = [], start
        while k in nxt:
            loop.append(point(k))
            k = nxt.pop(k)
        if len(loop) > 2:
            loops.append(loop)
    out = []
    for loop in loops:
        pts = simplify(loop + [loop[0]], 0.12 * S)[:-1]
        if len(pts) < 3:
            continue
        # back to template pixels; the padding moved everything one cell
        fmt = lambda v: ('%.2f' % ((v - 1) / S)).rstrip('0').rstrip('.')
        out.append('M' + ' '.join(fmt(x) + ',' + fmt(y) for x, y in pts) + 'Z')
    return ''.join(out)


def simplify(pts, tol):
    """Douglas-Peucker."""
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        i, j = stack.pop()
        (x0, y0), (x1, y1) = pts[i], pts[j]
        dx, dy = x1 - x0, y1 - y0
        L = math.hypot(dx, dy) or 1e-9
        best, bi = -1, -1
        for k in range(i + 1, j):
            d = abs(dy * (pts[k][0] - x0) - dx * (pts[k][1] - y0)) / L if (dx or dy) else math.hypot(pts[k][0] - x0, pts[k][1] - y0)
            if d > best:
                best, bi = d, k
        if best > tol:
            keep[bi] = True
            stack += [(i, bi), (bi, j)]
    return [p for p, k in zip(pts, keep) if k]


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

    # Ink: how dark the template's outline is at each pixel, 0 to 1, against its own ink (grey on the helmet, black
    # elsewhere). The spots that are white in the template (numbers, collar, ear hole) carry no ink.
    dark = np.zeros((H, W))
    for y in range(H):
        for x in range(W):
            if (x, y) in outside or region.get((x, y)) in ('ear', 'collar', 'num'):
                continue
            p = px[x, y]
            if white(p):
                continue
            base = HELMET_INK if y < 31 else 0
            dark[y, x] = min(1, (p[3] / 255) * (255 - lum(p)) / (255 - base))
    # Each piece's silhouette: everything not outside (bar the facemask), the outer anti-aliasing counted by how dark it is.
    # The facemask's bars are a pixel apart, too fine to trace; the page draws them over the template's.
    in_mask = lambda x, y: x >= 57 and 19 <= y < 31
    near_out = lambda x, y: any(not inside(*n) or n in outside for n in ((x + i, y + j) for i in (-1, 0, 1) for j in (-1, 0, 1)))
    pieces = {'helmet': ('helmet',), 'jersey': ('arm-left', 'body', 'arm-right'), 'pants': ('trousers',), 'socks': ('socks',)}
    cover = {k: np.zeros((H, W)) for k in pieces}
    border = set()
    for y in range(H):
        for x in range(W):
            if (x, y) in outside or in_mask(x, y):
                continue
            k = next(k for k, cs in pieces.items() if cell_of[(x, y)] in cs)
            if (x, y) in region and not near_out(x, y):
                cover[k][y, x] = 1
            elif near_out(x, y):
                border.add((x, y))
                cover[k][y, x] = 1 if (x, y) in region and dark[y, x] < 0.05 else min(1, dark[y, x] / 0.7)
            else:
                cover[k][y, x] = 1
    sil = {k: blur(upsample(v), (1.0 if k == 'helmet' else 0.5) * S) for k, v in cover.items()}
    art = {'edge': {'helmet': trace(sil['helmet']), 'body': ''.join(trace(sil[k]) for k in ('jersey', 'pants', 'socks'))}}

    # Each spot reaches under the outline beside it, so the colors meet beneath the ink and fill out to the silhouette
    # (the page clips them to it).
    q = deque(region)
    while q:
        x, y = q.popleft()
        for n in nb4(x, y):
            if inside(*n) and n not in region and n not in outside and cell_of[n] == cell_of[(x, y)]:
                region[n] = region[(x, y)]
                q.append(n)

    cells = lambda *names: {c for c, r in region.items() if r in names}
    grow1 = lambda cs: {(c[0] + i, c[1] + j) for c in cs for i in (-1, 0, 1) for j in (-1, 0, 1)}
    for name in ('shell', 'ear', 'sleeve', 'collar', 'num'):
        art[name] = smooth(mask_of(cells(name)))
    for name in ('pants', 'socks'):
        art[name] = smooth(mask_of(grow1(cells(name))))
    art['helmet'] = smooth(mask_of(grow1(cells('shell', 'ear'))))
    jersey = cells('body', 'sleeve', 'collar', 'num')
    art['jersey'] = smooth(mask_of(grow1(jersey)))
    num, body = cells('num'), cells('body')
    art['numOut'] = smooth(mask_of(grow1(num) & (body | num)))
    art['yoke'] = smooth(mask_of({c for c in grow1(jersey) if c[1] <= 31 + 15}))

    # Helmet stripes: bands at a set depth below the edge of the shell, over its crown, worked out at full detail.
    hel = sil['helmet'] >= 0.5
    # depth: the distance to the nearest point of the shell's top edge
    # measured from a rounder dome than the shell, so the bands keep one even arc over the template's small notches
    dome = blur(upsample(cover['helmet']), 2.2 * S) >= 0.5
    edge = dome & ~erode(dome)
    ey, ex = np.nonzero(edge)
    top = (ey < 15 * S) & (ex < 56 * S)
    ey, ex = ey[top].astype(float), ex[top].astype(float)
    depth = np.full(hel.shape, 1e9)
    ys, xs = np.nonzero((hel | dome) & (np.arange(hel.shape[0])[:, None] < 16 * S))
    for i in range(0, len(ys), 4000):
        yy_, xx_ = ys[i:i + 4000, None], xs[i:i + 4000, None]
        depth[ys[i:i + 4000], xs[i:i + 4000]] = np.sqrt((yy_ - ey) ** 2 + (xx_ - ex) ** 2).min(axis=1)
    yy, xx = np.mgrid[0:hel.shape[0], 0:hel.shape[1]]
    crown = hel & (yy < 15 * S) & (xx >= 33 * S) & (xx < 57 * S)
    bands = {'single': [(1.2, 3.4)], 'double': [(1.2, 2.4), (3.4, 4.6)], 'triple': [(1.2, 2.0), (2.8, 3.6), (4.4, 5.2)], 'wide': [(1.2, 5.2)]}
    stripes = {}
    for kind, bb in bands.items():
        C = np.zeros(hel.shape, bool)
        for lo, hi in bb:
            C |= crown & (depth > lo * S) & (depth <= hi * S)
        B = crown & (depth > bb[0][0] * S) & (depth <= bb[-1][1] * S) & ~C
        stripes[kind] = {'C': trace(blur(C.astype(float), S * 0.15)), 'B': trace(blur(B.astype(float), S * 0.15)) if B.any() else ''}
    art['stripe'] = stripes

    # The lines inside each piece (seams, collar, belt, the split of the legs, the facemask), traced from the
    # template's ink where it is at least this dark. The outer outline is drawn from the silhouette instead.
    inner = dark.copy()
    for x, y in border:
        inner[y, x] = 0
    inner[19:31, 57:] = 0  # the facemask is drawn by the page
    hd, bd = inner.copy(), inner.copy()
    hd[31:, :] = 0
    bd[:31, :] = 0
    art['ink'] = {'helmet': trace(blur(upsample(hd), 0.4 * S), INK_LEVEL), 'body': trace(blur(upsample(bd), 0.4 * S), INK_LEVEL)}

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
