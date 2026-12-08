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

// The game's sleeve trims onto the template's sleeve-stripes element: a preset and the two stripe slots. The
// three-stripe preset's outer and middle stripes recolor independently, so it also draws one stripe (outer ones
// empty) and three of a color.
const SLEEVES = {
  stripe3: trim => ({ pattern: 'three-stripe', stripe: trim, stripeMid: trim }),
  stripe2: trim => ({ pattern: 'two-stripe', stripe: trim, stripeMid: 'none' }),
  stripe1: trim => ({ pattern: 'three-stripe', stripe: 'none', stripeMid: trim }),
  chevron: trim => ({ pattern: 'chevron', stripe: trim, stripeMid: 'none' }),
};

// The game's collar styles and number fonts onto the template's collar style group and number fonts.
const COLLARS = { v: 'v', crew: 'crew', notch: 'notch' };
const FONTS = { college: 'graduate', block: 'shoulders', rounded: 'rounded', italic: 'italic' };

const clubs = api.clubs.map(t => {
  const kits = api.kitsOf(t.id), hex = slot => api.kitHex(t, kits, slot);
  const sets = {};
  for (const set of api.KIT_SETS) {
    const K = kits[set];
    if (!K) continue;
    const J = K.jersey, sleeve = SLEEVES[J.sleeve]?.(hex(J.trim));
    sets[set] = {
      kind: 'gridiron.uniform-design', version: 1, template: 'jersey-front',
      colors: {
        body: hex(J.base), sleeves: hex(J.arms === 'none' ? J.base : J.arms), collar: hex(J.collar),
        stripe: sleeve?.stripe ?? 'none', stripeMid: sleeve?.stripeMid ?? 'none',
        number: hex(J.num), numberOutline: J.numOut === 'none' ? 'none' : hex(J.numOut),
        numberOutline2: J.numOut === 'none' || J.numOut2 === 'none' ? 'none' : hex(J.numOut2),
      },
      patterns: sleeve ? { 'sleeve-stripes': sleeve.pattern } : {},
      styles: COLLARS[J.collarStyle] ? { collar: COLLARS[J.collarStyle] } : {},
      fonts: FONTS[J.numFont] ? { 'front-number': FONTS[J.numFont] } : {},
      hidden: sleeve ? [] : ['sleeve-stripes'],
      number: api.kitNumber(t.abbr),
      // What the old designer had that this template does not draw yet, so the comparison is honest.
      notDrawn: [J.sleeve in SLEEVES || J.sleeve === 'plain' ? null : 'sleeve trim ' + J.sleeve, J.yoke !== 'none' ? 'yoke' : null,
        J.pattern !== 'none' ? 'pattern ' + J.pattern : null, J.chestLogo !== 'none' ? 'chest logo' : null, J.sleeveLogo !== 'none' ? 'sleeve logo' : null,
        COLLARS[J.collarStyle] ? null : 'collar style ' + J.collarStyle, FONTS[J.numFont] ? null : 'number font ' + J.numFont].filter(Boolean),
      // The game's current drawing of the whole set, for side-by-side comparison (shown as an image, never as markup).
      currentSvg: api.kitSvg(t, kits, set, {}).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '),
    };
  }
  const logo = 'assets/clubs/' + t.id + '-logo.webp';
  return { id: t.id, name: api.teamName(t.id), abbr: t.abbr, logo: fs.existsSync(path.join(root, logo)) ? '../' + logo : null, sets };
});

const out = path.join(__dirname, '..', 'data', 'franchise-jerseys.json');
fs.writeFileSync(out, JSON.stringify({ source: 'season-desk.html default uniforms (kitsOf), exported by uniform-lab/tools/export-franchise-jerseys.js', clubs }, null, 1) + '\n');
console.log('wrote ' + path.relative(process.cwd(), out) + ': ' + clubs.length + ' clubs');
