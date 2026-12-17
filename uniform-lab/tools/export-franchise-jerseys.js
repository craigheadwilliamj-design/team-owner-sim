// Reads the game's own uniforms for all 32 clubs (read-only: the defaults the game derives from each club's id and
// colors, exactly as season-desk.html draws them) and writes them as designs for the jersey-front template, so the
// player preview can show each club in the new renderer side by side with nothing migrated.
//   node uniform-lab/tools/export-franchise-jerseys.js
// Writes uniform-lab/data/franchise-jerseys.json. Nothing in the game, its saves or its tests changes.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('../../test/harness');

const root = path.join(__dirname, '..', '..');
const { api } = loadGame(path.join(root, 'season-desk.html'), { exportNames: ['clubs', 'kitsOf', 'kitHex', 'kitNumber', 'kitSvg', 'KIT_SETS', 'teamName'] });

// The game draws its uniforms with the Uniform Lab's engine (the UNI block). This export keeps the older jersey-front
// template's comparison going: each club's jersey onto the template's elements, with what the template cannot draw
// listed as notDrawn.
const { UNI } = loadGame(path.join(root, 'season-desk.html'), { exportNames: ['UNI'] }).api;
// Sleeve stripes (by preset: Single, Double, Triple) onto the template's sleeve-stripes element.
const SLEEVES = [
  trim => ({ pattern: 'three-stripe', stripe: 'none', stripeMid: trim }),
  trim => ({ pattern: 'two-stripe', stripe: trim, stripeMid: 'none' }),
  trim => ({ pattern: 'three-stripe', stripe: trim, stripeMid: trim }),
];
// Collars (by index) and number fonts (by name) onto the template's collar styles and number fonts.
const COLLARS = ['v', 'v', 'v', 'crew', 'notch'];
const FONTS = { 'Collegiate Block': 'graduate', 'Condensed Block': 'shoulders', 'Rounded Block': 'rounded', 'Speed Italic': 'italic' };

const clubs = api.clubs.map(t => {
  const kits = api.kitsOf(t.id), hex = slot => api.kitHex(t, kits, slot);
  const sets = {};
  for (const set of api.KIT_SETS) {
    const K = kits[set];
    if (!K) continue;
    const J = K.jersey, S = J.spots.sleeves, font = UNI.FONTS[J.nf].name, collar = COLLARS[J.collar];
    const sleeve = S && S.cat === 'sleeve-stripes' ? SLEEVES[S.preset]?.(hex(S.colors[0])) : null;
    const outlines = J.noutline === 'Double' ? 2 : J.noutline === 'Single' ? 1 : 0;
    const named = (piece, spot, d) => UNI.findItem(UNI.spotDef(piece, spot), d.cat, d.preset)?.name ?? spot;
    sets[set] = {
      kind: 'gridiron.uniform-design', version: 1, template: 'jersey-front',
      colors: {
        body: hex(J.base), sleeves: hex(J.sleeves === 'none' ? J.base : J.sleeves), collar: hex(J.collarColor),
        stripe: sleeve?.stripe ?? 'none', stripeMid: sleeve?.stripeMid ?? 'none',
        number: hex(J.nfill), numberOutline: outlines ? hex(J.ntrim) : 'none', numberOutline2: outlines > 1 ? hex(J.nouter) : 'none',
      },
      patterns: sleeve ? { 'sleeve-stripes': sleeve.pattern } : {},
      styles: collar ? { collar } : {},
      fonts: FONTS[font] ? { 'front-number': FONTS[font] } : {},
      hidden: sleeve ? [] : ['sleeve-stripes'],
      number: J.num,
      // What the game draws that this template does not, so the comparison is honest.
      notDrawn: [S && !sleeve ? 'sleeves: ' + named('jersey', 'sleeves', S) : null,
        ...['shoulders', 'sides', 'chest', 'piping', 'pattern'].filter(k => J.spots[k]).map(k => k + ': ' + named('jersey', k, J.spots[k])),
        ...J.spots.graphics.map(g => 'graphic: ' + named('jersey', 'graphics', g)),
        J.logo ? 'chest logo' : null, J.word ? 'wordmark' : null,
        collar ? null : 'collar ' + UNI.JERSEY.DATA.collars[J.collar].name, FONTS[font] ? null : 'number font ' + font].filter(Boolean),
      // The game's drawing of the whole set, for side-by-side comparison (shown as an image, never as markup).
      currentSvg: api.kitSvg(t, kits, set, {}).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '),
    };
  }
  const logo = 'assets/clubs/' + t.id + '-logo.webp';
  return { id: t.id, name: api.teamName(t.id), abbr: t.abbr, logo: fs.existsSync(path.join(root, logo)) ? '../' + logo : null, sets };
});

const out = path.join(__dirname, '..', 'data', 'franchise-jerseys.json');
fs.writeFileSync(out, JSON.stringify({ source: 'season-desk.html default uniforms (kitsOf), exported by uniform-lab/tools/export-franchise-jerseys.js', clubs }, null, 1) + '\n');
console.log('wrote ' + path.relative(process.cwd(), out) + ': ' + clubs.length + ' clubs');
