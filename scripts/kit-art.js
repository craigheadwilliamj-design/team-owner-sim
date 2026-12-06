// Splices a Kit Lab export into season-desk.html, as the KIT_ART table between the KIT-ART markers.
//   node scripts/kit-art.js kit-art.json      (or: npm run kit-art -- kit-art.json)
// Then run npm run build and npm test. The export is checked first: known kinds only, keys the game can save,
// path data that is only path data, colors that are roles or club slots, and every shipped key still there
// (saves hold them). Nothing is written if any check fails.
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const target = path.join(root, 'season-desk.html');

const ROLES = { decal: ['main', 'trim'], stripe: ['main', 'between'], mask: ['main'], collar: ['main'], sleeve: ['main'], pattern: ['main'], legs: ['main', 'between'], sock: ['main'] };
const SLOTS = ['p', 's', 'a', 'w', 'k', 'g'];
const KEY = /^[a-z][a-z0-9]{0,19}$/;
const PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]*$/;
const num = (v, lo, hi) => typeof v === 'number' && isFinite(v) && v >= lo && v <= hi;

// The table as it stands in a season-desk.html text.
function readArt(html) {
  const m = html.match(/\/\/ KIT-ART:BEGIN\nconst KIT_ART=([\s\S]*?);\n\/\/ KIT-ART:END/);
  if (!m) throw new Error('season-desk.html has no KIT-ART block');
  return { art: JSON.parse(m[1]), start: m.index, end: m.index + m[0].length };
}

// Problems with a table, as sentences; none means it can ship. shipped: the table it replaces.
function check(art, shipped) {
  const errs = [];
  if (!art || typeof art !== 'object') return ['not a table'];
  for (const cat of Object.keys(art)) if (!ROLES[cat]) errs.push('unknown kind: ' + cat);
  for (const cat of Object.keys(ROLES)) {
    const opts = art[cat];
    if (!opts || typeof opts !== 'object') { errs.push(cat + ': missing'); continue; }
    for (const k of Object.keys(shipped[cat] ?? {})) if (!opts[k]) errs.push(cat + '.' + k + ': shipped, so it must stay (saves use it)');
    const colorOk = c => c === undefined || ROLES[cat].includes(c) || SLOTS.includes(c);
    for (const [k, o] of Object.entries(opts)) {
      const at = cat + '.' + k;
      if (!KEY.test(k)) errs.push(at + ': a key is lowercase letters and digits');
      if (typeof o?.label !== 'string' || !o.label.trim() || o.label.length > 24 || /[<>\u0000-\u001f]/.test(o.label)) errs.push(at + ': needs a plain label up to 24 characters');
      if (cat === 'stripe') {
        if (!Array.isArray(o.bands)) { errs.push(at + ': needs bands'); continue; }
        o.bands.forEach((b, i) => { if (!Array.isArray(b) || !num(b[0], 0, 12) || !num(b[1], 0.1, 12) || !colorOk(b[2])) errs.push(at + ' band ' + (i + 1) + ': [depth 0-12, width 0.1-12, color]'); });
        if (o.side !== undefined && !num(o.side, 0.2, 6)) errs.push(at + ': side (the sliver in profile) is 0.2-6 wide');
        for (const f of Object.keys(o)) if (!['label', 'bands', 'side'].includes(f)) errs.push(at + ': unknown field ' + f);
        continue;
      }
      if (o.special !== undefined && !(cat === 'pattern' && o.special === 'fade')) errs.push(at + ': unknown special');
      if (o.tile !== undefined && !(cat === 'pattern' && Array.isArray(o.tile) && num(o.tile[0], 0.5, 40) && num(o.tile[1], 0.5, 40))) errs.push(at + ': tile is [width, height], 0.5-40');
      if (o.opacity !== undefined && !(cat === 'pattern' && Array.isArray(o.opacity) && num(o.opacity[0], 0.05, 1) && num(o.opacity[1], 0.05, 1))) errs.push(at + ': opacity is [subtle, bold], 0.05-1');
      if (o.seam !== undefined && !(cat === 'sleeve' && o.seam === true)) errs.push(at + ': seam is for sleeves');
      if (o.center !== undefined && !(cat === 'legs' && num(o.center, 20, 50))) errs.push(at + ': center is for leg stripes, an x from 20 to 50');
      if (o.sliver !== undefined && !(cat === 'legs' && num(o.sliver, 92, 150))) errs.push(at + ': sliver is for leg stripes, a y from 92 to 150');
      if (!Array.isArray(o.layers)) { errs.push(at + ': needs layers'); continue; }
      if (!o.layers.length && o.special !== 'fade') errs.push(at + ': has no art');
      if (cat === 'mask' && !(Array.isArray(o.front) && o.front.length)) errs.push(at + ': a facemask needs its front view too');
      if (o.front !== undefined && !(['mask', 'sleeve'].includes(cat) && Array.isArray(o.front))) errs.push(at + ': front is for facemasks and sleeve trim');
      const views = [['layer', o.layers], ['front layer', Array.isArray(o.front) ? o.front : []]];
      for (const [what, layers] of views) layers.forEach((l, i) => {
        const li = at + ' ' + what + ' ' + (i + 1);
        if (typeof l?.d !== 'string' || !l.d.trim() || !PATH.test(l.d) || !/^\s*[Mm]/.test(l.d)) errs.push(li + ': path data only, starting with M');
        if (!colorOk(l.color)) errs.push(li + ': color is ' + ROLES[cat].join(', ') + ' or a club slot (' + SLOTS.join(' ') + ')');
        if (l.stroke !== undefined && !num(l.stroke, 0.05, 20)) errs.push(li + ': stroke width 0.05-20');
        if (l.outline !== undefined && !(cat === 'decal' && num(l.outline, 0.05, 20))) errs.push(li + ': outline is for decals, 0.05-20');
        if (l.evenodd !== undefined && l.evenodd !== true) errs.push(li + ': evenodd is true or left out');
        if (l.join !== undefined && !['round', 'miter', 'bevel'].includes(l.join)) errs.push(li + ': join is round, miter or bevel');
        if (l.cap !== undefined && !['butt', 'round', 'square'].includes(l.cap)) errs.push(li + ': cap is butt, round or square');
        for (const f of Object.keys(l)) if (!['d', 'color', 'stroke', 'outline', 'evenodd', 'join', 'cap'].includes(f)) errs.push(li + ': unknown field ' + f);
      });
      for (const f of Object.keys(o)) if (!['label', 'layers', 'front', 'tile', 'opacity', 'seam', 'special', 'center', 'sliver'].includes(f)) errs.push(at + ': unknown field ' + f);
    }
  }
  return errs;
}

// The block's text: one option per line, so a change shows as the lines it touched.
const format = art => '{\n' + Object.entries(art).map(([c, opts]) => JSON.stringify(c) + ':{\n' +
  Object.entries(opts).map(([k, v]) => '  ' + JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + '\n}').join(',\n') + '\n}';

function splice(html, art) {
  const cur = readArt(html), errs = check(art, cur.art);
  if (errs.length) throw new Error('The export cannot ship:\n  ' + errs.join('\n  '));
  return html.slice(0, cur.start) + '// KIT-ART:BEGIN\nconst KIT_ART=' + format(Object.fromEntries(Object.keys(ROLES).map(c => [c, art[c]]))) + ';\n// KIT-ART:END' + html.slice(cur.end);
}

module.exports = { readArt, check, splice, format };

if (require.main === module) {
  const file = process.argv[2];
  if (!file) { console.error('Usage: npm run kit-art -- <Kit Lab export.json>'); process.exit(1); }
  let x;
  try { x = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { console.error('Could not read ' + file + ': ' + e.message); process.exit(1); }
  const html = fs.readFileSync(target, 'utf8');
  try {
    const out = splice(html, x?.art ?? x);
    if (out === html) { console.log('No change: the table already matches.'); process.exit(0); }
    fs.writeFileSync(target, out);
    console.log('Updated the KIT_ART table in season-desk.html. Now run: npm run build && npm test');
  } catch (e) { console.error(e.message); process.exit(1); }
}
