#!/usr/bin/env python3
"""Turns the club art source PNGs into the files the game loads, and lists them in the page.

    python3 scripts/art.py                 art-source/ -> assets/clubs/, then rebuilds index.html
    python3 scripts/art.py --src DIR --out DIR --page FILE --no-build

Source files can be named loosely. Each one needs the word "logo" or "wordmark" (or "word") in its name, and the
club, by id (club-06), nickname (centurions), or market and nickname (cincinnati-centurions). New York and Los
Angeles need the nickname, since two clubs share each market. Matching ignores case, spaces, dashes and
underscores. Anything that does not match is reported and left alone.

Logos are trimmed to their visible pixels and centered on a 256x256 transparent square (sharp at the 128px the game
shows them, and on high-density screens). Wordmarks are trimmed, scaled to 200px tall (at most 1000px wide) and
given a white outline like the logos'.
Faint leftover background (the haze some background removers leave) is cleared before trimming.
Both become WebP with transparency. Each path in the page carries a short hash of the file, so a replaced image is
fetched fresh instead of from the browser cache.

Needs Pillow (pip install pillow).
"""
import argparse, hashlib, json, re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
LOGO_BOX = 256
WORDMARK_H, WORDMARK_W = 200, 1000
KEYLINE = 7  # white outline around wordmarks, in px at full size
HAZE, EDGE = 16, 4  # alpha below HAZE is cleared; EDGE px around solid art keeps its soft edge
START, END = '/* club-art:start */', '/* club-art:end */'


def slug(text):
    return re.sub(r'[^a-z0-9]+', '', text.lower())


def seed_clubs(page):
    m = re.search(r'<script id="seed" type="application/json">(.*?)</script>', page, re.S)
    return json.loads(m.group(1))['teams']


def club_keys(teams):
    """Key -> club id, longest keys first. A market shared by two clubs is not a key."""
    keys, markets = {}, {}
    for t in teams:
        markets.setdefault(slug(t['market']), []).append(t['id'])
    for t in teams:
        keys[slug(t['id'])] = t['id']
        keys[slug(t['nickname'])] = t['id']
        keys[slug(t['market'] + t['nickname'])] = t['id']
        if t['market'] == 'Los Angeles':
            keys[slug('LA' + t['nickname'])] = t['id']
        if len(markets[slug(t['market'])]) == 1:
            keys[slug(t['market'])] = t['id']
    return sorted(keys.items(), key=lambda kv: -len(kv[0]))


def classify(path, keys):
    name = slug(path.stem)
    kind = 'wordmark' if 'wordmark' in name or 'word' in name else 'logo' if 'logo' in name else None
    for k in ('wordmark', 'word', 'logo'):
        name = name.replace(k, '')
    club = next((cid for key, cid in keys if key and key in name), None)
    return club, kind


def shared_market(path, teams):
    name = slug(path.stem)
    shared = {slug(t['market']) for t in teams if sum(u['market'] == t['market'] for u in teams) > 1}
    return next((t['market'] for t in teams if slug(t['market']) in shared and slug(t['market']) in name), None)


def dehazed(img):
    """Clears the faint haze background removal leaves behind (alpha well under half, far from the art). Pixels near
    a solid one keep their alpha, so anti-aliased edges stay soft; anything fainter than HAZE is cleared outright."""
    alpha = img.getchannel('A')
    near = alpha.point(lambda v: 255 if v >= 128 else 0).filter(ImageFilter.MaxFilter(EDGE * 2 + 1))
    alpha = ImageChops.multiply(alpha, near).point(lambda v: 0 if v < HAZE else v)
    img.putalpha(alpha)
    return img


def trimmed(img):
    img = dehazed(img.convert('RGBA'))
    box = img.getchannel('A').getbbox()
    return img.crop(box) if box else img


def make_logo(img):
    img = trimmed(img)
    img.thumbnail((LOGO_BOX, LOGO_BOX), Image.LANCZOS)
    square = Image.new('RGBA', (LOGO_BOX, LOGO_BOX), (0, 0, 0, 0))
    square.paste(img, ((LOGO_BOX - img.width) // 2, (LOGO_BOX - img.height) // 2), img)
    return square


def keylined(img, width):
    """The art on a white sticker outline, as the logos are drawn. Wordmarks sit on the club's own color and the
    header's turf, where dark ink in the club's colors would otherwise disappear."""
    pad = width + 2
    art = Image.new('RGBA', (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
    art.paste(img, (pad, pad), img)
    spread = art.getchannel('A').filter(ImageFilter.GaussianBlur(width / 2))
    ring = spread.point(lambda v: max(0, min(255, (v - 8) * 6)))
    out = Image.new('RGBA', art.size, (255, 255, 255, 0))
    out.putalpha(ring)
    out.alpha_composite(art)
    return out


def make_wordmark(img):
    img = trimmed(img)
    inner_h, inner_w = WORDMARK_H - KEYLINE * 2 - 4, WORDMARK_W - KEYLINE * 2 - 4
    scale = min(inner_h / img.height, inner_w / img.width)
    if scale < 1:
        img = img.resize((max(1, round(img.width * scale)), max(1, round(img.height * scale))), Image.LANCZOS)
    return keylined(img, KEYLINE)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', default=str(ROOT / 'art-source'))
    ap.add_argument('--out', default=str(ROOT / 'assets' / 'clubs'))
    ap.add_argument('--page', default=str(ROOT / 'season-desk.html'))
    ap.add_argument('--no-build', action='store_true')
    a = ap.parse_args()
    src, out, page_path = Path(a.src), Path(a.out), Path(a.page)
    page = page_path.read_text(encoding='utf-8')
    teams = seed_clubs(page)
    keys = club_keys(teams)
    out.mkdir(parents=True, exist_ok=True)

    found, skipped = {}, []
    for f in sorted(p for p in src.rglob('*') if p.suffix.lower() in ('.png', '.webp', '.jpg', '.jpeg')) if src.exists() else []:
        club, kind = classify(f, keys)
        if not club or not kind:
            city = not club and shared_market(f, teams)
            skipped.append(f'{f.name}: ' + (f'two clubs play in {city}, so add the nickname' if city else 'no club in the name' if not club else 'say "logo" or "wordmark" in the name'))
            continue
        if (club, kind) in found:
            skipped.append(f'{f.name}: a second {kind} for {club} (kept {found[(club, kind)].name})')
            continue
        found[(club, kind)] = f

    for (club, kind), f in sorted(found.items()):
        img = Image.open(f)
        img = make_logo(img) if kind == 'logo' else make_wordmark(img)
        target = out / f'{club}-{kind}.webp'
        img.save(target, 'WEBP', quality=88, method=6)
        print(f'  {f.name} -> {target.relative_to(out.parent.parent)} ({img.width}x{img.height}, {target.stat().st_size // 1024} KB)')

    # The manifest lists every processed file in the output folder, including ones made on earlier runs.
    art = {}
    for f in sorted(out.glob('club-*-*.webp')):
        m = re.fullmatch(r'(club-\d\d)-(logo|wordmark)', f.stem)
        if not m:
            continue
        digest = hashlib.sha1(f.read_bytes()).hexdigest()[:8]
        rel = f.relative_to(page_path.parent).as_posix() if f.is_relative_to(page_path.parent) else f.as_posix()
        art.setdefault(m.group(1), {})[m.group(2)] = f'{rel}?v={digest}'
    i, j = page.index(START) + len(START), page.index(END)
    page = page[:i] + json.dumps(art, separators=(',', ':')) + page[j:]
    page_path.write_text(page, encoding='utf-8')
    logos = sum('logo' in v for v in art.values())
    marks = sum('wordmark' in v for v in art.values())
    print(f'{logos} logos and {marks} wordmarks listed in {page_path.name}.')
    for line in skipped:
        print('  skipped ' + line)
    if not a.no_build:
        subprocess.run(['node', str(ROOT / 'scripts' / 'build.js')], check=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
