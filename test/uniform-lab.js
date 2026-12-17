// Node tests for the Uniform Lab's data model (uniform-lab/src/model.js) and its shipped data. The pixel and
// interaction checks need a browser: npm run lab:check.
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert/strict');
const M = require('../uniform-lab/src/model.js');
const R = require('../uniform-lab/src/render.js');

const LAB = path.join(__dirname, '..', 'uniform-lab');
const template = JSON.parse(fs.readFileSync(path.join(LAB, 'templates', 'jersey-front.json'), 'utf8'));
const franchise = JSON.parse(fs.readFileSync(path.join(LAB, 'data', 'franchise-jerseys.json'), 'utf8'));
const close = (a, b, eps = 1e-6) => assert(Math.abs(a - b) <= eps, a + ' != ' + b);

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('the jersey-front template validates, and its art and fonts exist', () => {
  assert.deepEqual(M.validateTemplate(template), []);
  for (const a of template.art) assert(fs.existsSync(path.join(LAB, a.src)), a.src);
  for (const f of template.fonts) assert(fs.existsSync(path.join(LAB, f.src)), f.src);
});

test('the proof of concept has what it promises: torso, sleeves and collar regions, mirrored sleeve masks, three stripes, an outlined number', () => {
  const r = id => template.regions.find(x => x.id === id);
  assert.equal(r('torso').mask.type, 'art');
  assert.equal(r('sleeves').mask.type, 'path'); assert(r('sleeves').mirror);
  assert.equal(r('collar').mask.type, 'path');
  assert.deepEqual(new Set(template.regions.map(x => x.slot).filter(s => !M.isHex(s))), new Set(['body', 'sleeves', 'collar']));
  const stripes = template.elements.find(e => e.id === 'sleeve-stripes');
  assert.equal(stripes.pattern, 'three-stripe'); assert.equal(stripes.clip, 'sleeves'); assert(stripes.mirror);
  assert.equal(template.patterns['three-stripe'].shapes.length, 3);
  const n = template.elements.find(e => e.type === 'number');
  assert.equal(n.outlines.length, 2);
});

test('validation catches broken templates', () => {
  const bad = M.clone(template);
  bad.elements[0].clip = 'nowhere';
  bad.regions[1].slot = 'nope';
  bad.elements.push({ ...M.clone(bad.elements[0]) });
  bad.patterns['three-stripe'].shapes[0].channel = 'z';
  const errs = M.validateTemplate(bad).join('\n');
  for (const want of ['unknown region nowhere', 'unknown slot nope', 'duplicate id sleeve-stripes', 'unknown channel z']) assert(errs.includes(want), want);
  assert(M.validateTemplate({ ...template, art: template.art.filter(a => a.role !== 'silhouette') }).some(e => e.includes('silhouette')));
});

test('matrices: element frames, the unit box, and the mirror', () => {
  const t = { x: 100, y: 50, width: 40, height: 20, rotation: 90, flipX: false };
  const m = M.unitToFrame(t);
  const [x, y] = M.apply(m, 0, 0);   // the box's top-left corner, rotated a quarter turn about the center
  close(x, 110); close(y, 30);
  const back = M.apply(M.invert(m), x, y); close(back[0], 0); close(back[1], 0);
  const [mx] = M.apply(M.mirrorMatrix(512), 172, 9); close(mx, 852);
  // Mirroring twice is the identity.
  const twice = M.mul(M.mirrorMatrix(512), M.mirrorMatrix(512)); [1, 0, 0, 1, 0, 0].forEach((v, i) => close(twice[i], v));
  // A flipped element mirrors its own box left to right.
  const f = M.apply(M.unitToFrame({ ...t, rotation: 0, flipX: true }), 0, 0); close(f[0], 120); close(f[1], 40);
});

test('paths: SVG output, mirroring keeps handles, bounds include handles', () => {
  const p = { closed: true, nodes: [{ x: 0, y: 0, ox: 10, oy: -10 }, { x: 30, y: 0, ix: 20, iy: -10 }, { x: 30, y: 30 }] };
  assert.equal(M.pathToSvg(p), 'M0,0C10,-10,20,-10,30,0L30,30L0,0Z');
  const m = M.mirrorPath(p, 512);
  assert.deepEqual(m.nodes[0], { x: 1024, y: 0, ox: 1014, oy: -10 });
  assert.deepEqual(M.pathBounds(p), { x: 0, y: -10, width: 30, height: 40 });
});

test('inserting a point splits a Bézier without changing its shape', () => {
  const p = { closed: false, nodes: [{ x: 0, y: 0, ox: 0, oy: 100 }, { x: 100, y: 100, ix: 0, iy: 100 }] };
  const at = (path, i, t) => { const a = path.nodes[i], b = path.nodes[i + 1], u = 1 - t;
    const P1 = [a.ox ?? a.x, a.oy ?? a.y], P2 = [b.ix ?? b.x, b.iy ?? b.y];
    return [u ** 3 * a.x + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t ** 3 * b.x, u ** 3 * a.y + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t ** 3 * b.y]; };
  const q = M.insertNode(p, 0, 0.3);
  assert.equal(q.nodes.length, 3);
  // Points along the old curve lie on the new pair of curves.
  const [ox, oy] = at(p, 0, 0.15), [nx, ny] = at(q, 0, 0.5); close(ox, nx, 1e-9); close(oy, ny, 1e-9);
  const [ox2, oy2] = at(p, 0, 0.65), [nx2, ny2] = at(q, 1, 0.5); close(ox2, nx2, 1e-9); close(oy2, ny2, 1e-9);
  const near = M.nearestOnPath(p, ...at(p, 0, 0.42));
  assert.equal(near.i, 0); close(near.t, 0.42, 0.03);
});

test('points: remove keeps a closed path closable, curve toggles both ways', () => {
  const tri = M.rectPath(0, 0, 10, 10);
  assert.equal(M.removeNode(tri, 0).nodes.length, 3);
  assert.equal(M.removeNode(M.removeNode(tri, 0), 0).nodes.length, 3);
  const c = M.toggleCurve(tri, 1);
  assert(M.hasIn(c.nodes[1]) && M.hasOut(c.nodes[1]));
  assert(!M.hasIn(M.toggleCurve(c, 1).nodes[1]));
});

test('refitting a shape keeps every point where it was', () => {
  const el = { type: 'shape', transform: { x: 300, y: 200, width: 120, height: 80, rotation: 33, flipX: true },
    path: { closed: true, nodes: [{ x: .2, y: .1 }, { x: .9, y: .3, ix: .7, iy: .2 }, { x: .4, y: .8 }] } };
  const r = M.refitShape(el), b = M.pathBounds(r.path);
  close(b.x, 0, 1e-3); close(b.y, 0, 1e-3); close(b.width, 1, 1e-3); close(b.height, 1, 1e-3);
  el.path.nodes.forEach((n, i) => {
    const a = M.apply(M.unitToFrame(el.transform), n.x, n.y), c = M.apply(M.unitToFrame(r.transform), r.path.nodes[i].x, r.path.nodes[i].y);
    close(a[0], c[0], 0.01); close(a[1], c[1], 0.01);
  });
  assert.equal(r.transform.rotation, 33); assert.equal(r.transform.flipX, true);
});

test('a drawn path becomes an element box and back', () => {
  const frame = { closed: true, nodes: [{ x: 100, y: 100 }, { x: 300, y: 120, ox: 320, oy: 200 }, { x: 150, y: 260 }] };
  const { transform, path } = M.pathToElementBox(frame);
  const again = M.transformPath(path, M.unitToFrame(transform));
  frame.nodes.forEach((n, i) => { close(again.nodes[i].x, n.x, 1e-2); close(again.nodes[i].y, n.y, 1e-2); });
});

test('editing helpers: duplicate, reorder, shape to preset', () => {
  const d = M.duplicateElement(template, 'sleeve-stripes');
  assert.equal(d.elements.length, template.elements.length + 1);
  assert.equal(d.elements[1].id, 'sleeve-stripes-1');
  assert.equal(template.elements.length, 3, 'the input is untouched');
  assert.deepEqual(M.reorder(template.elements, 'sleeve-stripes', 5).map(e => e.id).at(-1), 'sleeve-stripes');
  const withShape = M.clone(template);
  withShape.elements.push({ id: 'shape-1', type: 'shape', slot: 'stripe', path: M.rectPath(0, 0, 1, 1), transform: { x: 1, y: 1, width: 1, height: 1 } });
  const p = M.shapeToPreset(withShape, 'shape-1', 'block', 'Block');
  assert.deepEqual(p.elements.at(-1).channels, { a: 'stripe' });
  assert.equal(p.elements.at(-1).pattern, 'block');
  assert.deepEqual(M.validateTemplate(p), []);
});

test('designs: defaults from the template, none only for optional slots, preset swaps checked', () => {
  const d = M.designFromTemplate(template);
  assert.equal(d.colors.body, '#7a1f2b'); assert.equal(d.number, '27');
  const n = M.normalizeDesign({ colors: { body: '#ABCDEF', collar: 'none', numberOutline2: 'none', nope: '#000000' }, patterns: { 'sleeve-stripes': 'chevron', 'front-number': 'chevron' }, number: '123', hidden: ['sleeve-stripes', 'ghost'] }, template);
  assert.equal(n.colors.body, '#abcdef');
  assert.equal(n.colors.collar, '#111111', 'collar is not optional');
  assert.equal(n.colors.numberOutline2, 'none');
  assert(!('nope' in n.colors));
  assert.deepEqual(n.patterns, { 'sleeve-stripes': 'chevron' });
  assert.equal(n.number, '27');
  assert.deepEqual(n.hidden, ['sleeve-stripes']);
  assert.deepEqual(M.validateDesign(n, template), []);
  assert(M.validateDesign({ ...n, colors: { collar: 'none' } }, template).length);
  assert.equal(M.patternOf(template, n, template.elements[0]), 'chevron');
});

test('number layout: glyphs centered in the box, outlines inside it, fill and outlines share positions', () => {
  // A stand-in font: every glyph 0.6em wide, digits 0.7em tall, ink flush with the advance.
  const measure = (font, text) => { const size = parseFloat(font.match(/(\d+(\.\d+)?)px/)[1]);
    return { width: 0.6 * size * [...text].length, actualBoundingBoxAscent: 0.7 * size, actualBoundingBoxDescent: 0, actualBoundingBoxLeft: 0, actualBoundingBoxRight: 0.6 * size * [...text].length }; };
  const e = { ...template.elements.find(x => x.type === 'number'), tracking: 0 };
  const L = R.numberLayout(template, e, '27', measure);
  const pad = e.outlines.reduce((a, o) => a + o.width, 0);
  assert.equal(L.pad, pad);
  // Ink plus outlines fits the box, touching it on the tighter side.
  assert(L.ink.width + 2 * pad <= e.transform.width + 1e-6 && L.ink.height + 2 * pad <= e.transform.height + 1e-6);
  close(Math.max((L.ink.width + 2 * pad) / e.transform.width, (L.ink.height + 2 * pad) / e.transform.height), 1, 1e-9);
  // Centered: the run's ink spans symmetrically about the box center.
  const left = L.glyphs[0][1], right = L.glyphs[1][1] + 0.6 * L.size; close(left, -right, 1e-9);
  // Without outlines the digits grow into the room.
  const bare = R.numberLayout(template, { ...e, outlines: [] }, '27', measure);
  assert(bare.size > L.size);
});

test('franchise export: all 32 clubs, every set a valid design for the template', () => {
  assert.equal(franchise.clubs.length, 32);
  assert.equal(new Set(franchise.clubs.map(c => c.id)).size, 32);
  for (const c of franchise.clubs) {
    assert(c.sets.home && c.sets.away, c.id);
    for (const [set, d] of Object.entries(c.sets)) {
      const { notDrawn, currentSvg, ...design } = d;
      assert.deepEqual(M.validateDesign(design, template), [], c.id + ' ' + set);
      assert(currentSvg.startsWith('<svg xmlns='), c.id);
      if (c.logo) assert(fs.existsSync(path.join(LAB, c.logo)), c.logo);
    }
  }
});

test('franchise export matches what the game would export now (run npm run lab:export after changing uniforms)', () => {
  const { loadGame } = require('./harness');
  const { api } = loadGame(path.join(__dirname, '..', 'season-desk.html'), { exportNames: ['clubs', 'kitsOf', 'kitHex'] });
  for (const c of franchise.clubs) {
    const t = api.clubs.find(x => x.id === c.id), kits = api.kitsOf(c.id);
    assert.equal(c.sets.home.colors.body, api.kitHex(t, kits, kits.home.jersey.base), c.id);
    assert.equal(c.sets.away.colors.collar, api.kitHex(t, kits, kits.away.jersey.collarColor), c.id);
  }
});

test('templates carry a version and upgrade through a chain', () => {
  assert.equal(template.version, M.TEMPLATE_VERSION);
  assert.deepEqual(M.upgradeTemplate(template), template);
  assert.throws(() => M.upgradeTemplate({ ...template, version: 0 }), /no upgrade/);
});

test('collar styles: one choice draws, the others are left out, and designs default to the first', () => {
  const g = template.styles.find(x => x.id === 'collar');
  assert.deepEqual(g.choices.map(c => c.id), ['v', 'crew', 'notch']);
  const d = M.designFromTemplate(template);
  assert.equal(d.styles.collar, 'v');
  assert.deepEqual([...M.styleHidden(template, d)].sort(), ['collar-crew', 'collar-notch', 'neck-crew', 'neck-notch']);
  d.styles.collar = 'crew';
  assert.deepEqual([...M.styleHidden(template, d)].sort(), ['collar', 'collar-notch', 'neck-notch', 'neck-v']);
  assert.equal(M.normalizeDesign({ styles: { collar: 'turtleneck' } }, template).styles.collar, 'v');
  assert.equal(M.styleOf(template, 'neck-crew').choice.id, 'crew');
  assert.deepEqual(M.validateDesign({ ...d, styles: { collar: 'turtleneck' } }, template), ['styles: collar has no choice turtleneck']);
});

test('colors can be slots or fixed, strokes and blends validate, fonts slant', () => {
  const t = M.clone(template), e = t.elements.find(x => x.id === 'front-number');
  e.fill = '#ff0000'; t.regions[1].strokes = [{ color: 'collar', width: 3, align: 'inside' }];
  assert.deepEqual(M.validateTemplate(t), []);
  assert.equal(M.slotColor(t, M.designFromTemplate(t), '#ff0000'), '#ff0000');
  t.regions[1].strokes[0].align = 'sideways'; t.regions[1].blend = 'dodge'; e.fill = 'nope';
  const errs = M.validateTemplate(t).join('; ');
  assert.match(errs, /unknown align sideways/); assert.match(errs, /unknown blend dodge/); assert.match(errs, /unknown slot nope/);
  assert.equal(template.fonts.find(f => f.id === 'italic').slant, 12);
  const d = M.normalizeDesign({ fonts: { 'front-number': 'rounded', 'sleeve-stripes': 'rounded' } }, template);
  assert.deepEqual(d.fonts, { 'front-number': 'rounded' });
  assert.equal(M.fontOf(template, d, template.elements.find(x => x.id === 'front-number')), 'rounded');
  // A slanted run is fitted with its lean, so it still fits the box.
  const measure = (font, text) => ({ width: 100 * text.length, actualBoundingBoxAscent: 140, actualBoundingBoxDescent: 0, actualBoundingBoxLeft: 0, actualBoundingBoxRight: 100 });
  const straight = R.numberLayout(template, { ...e, font: 'shoulders', outlines: [] }, '84', measure), lean = R.numberLayout(template, { ...e, font: 'italic', outlines: [] }, '84', measure);
  assert.equal(lean.slant, 12); assert(lean.size < straight.size);
  assert(lean.ink.width + Math.tan(12 * Math.PI / 180) * lean.ink.height <= e.transform.width + 1e-6);
});

test('a team keeps only its changes, and they apply back exactly over a base that has moved on', () => {
  const team = M.clone(template);
  team.elements.push({ id: 'star-1', name: 'Star', type: 'shape', path: M.SHAPES.star.path, slot: '#00ff88', strokes: [], clip: null, mirror: false, transform: { x: 512, y: 800, width: 80, height: 80, rotation: 0, flipX: false } });
  team.regions.find(r => r.id === 'collar').strokes = [];
  team.elements.find(e => e.id === 'collar-logo').transform.y = 400;
  const ch = M.diffTemplate(template, team);
  assert.deepEqual(Object.keys(ch).sort(), ['elements', 'regions']);
  assert.deepEqual(Object.keys(ch.elements.changed).sort(), ['collar-logo', 'star-1']);
  assert.deepEqual(M.applyChanges(template, ch), team);
  assert.deepEqual(M.diffTemplate(template, template), {});
  assert.equal(M.changeCount(ch), 3);
  // The base changes something the team did not touch: the team gets it, and keeps its own.
  const base2 = M.clone(template); base2.elements.find(e => e.id === 'front-number').transform.y = 640; base2.regions = base2.regions.filter(r => r.id !== 'neck-notch');
  base2.styles[0].choices[2].items = ['collar-notch'];
  const t2 = M.applyChanges(base2, ch);
  assert.equal(t2.elements.find(e => e.id === 'front-number').transform.y, 640);
  assert.equal(t2.elements.find(e => e.id === 'collar-logo').transform.y, 400);
  assert(t2.elements.some(e => e.id === 'star-1'));
  assert.deepEqual(M.validateTemplate(t2), []);
  // Reordering and removing are changes too.
  const t3 = M.clone(template); t3.elements.reverse(); t3.slots = t3.slots.filter(x => x.id !== 'stripeMid'); t3.elements.find(e => e.id === 'sleeve-stripes').channels.b = 'stripe';
  assert.deepEqual(M.applyChanges(template, M.diffTemplate(template, t3)), t3);
});

test('every shape in the library is a valid element', () => {
  for (const [k, s] of Object.entries(M.SHAPES)) {
    const t = { ...M.clone(template), elements: [{ id: 'x', type: 'shape', path: s.path, slot: 'body', clip: null, mirror: false, transform: { x: 1, y: 1, width: 1, height: 1 } }] };
    assert.deepEqual(M.validateTemplate(t), [], k);
    const b = M.pathBounds(s.path); assert(b.x >= -1e-9 && b.y >= -1e-9 && b.x + b.width <= 1 + 1e-9 && b.y + b.height <= 1 + 1e-9, k + ' leaves the unit box');
  }
});

test('the export gives each club the collar style and number font the game draws, and names the ones the template lacks', () => {
  const styles = new Set(), fonts = new Set();
  for (const c of franchise.clubs) for (const d of Object.values(c.sets)) {
    styles.add(d.styles.collar); fonts.add(d.fonts['front-number']);
    assert.equal(!d.fonts['front-number'], d.notDrawn.some(x => /^number font /.test(x)), c.id);
    assert.equal(!d.styles.collar, d.notDrawn.some(x => /^collar /.test(x)), c.id);
  }
  assert.deepEqual([...styles].sort(), ['crew', 'notch', 'v']);
  assert.deepEqual([...fonts].filter(Boolean).sort(), ['graduate', 'italic', 'rounded', 'shoulders']);
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log('  ok   uniform lab: ' + name); }
    catch (e) { failed++; console.log('  FAIL uniform lab: ' + name + '\n       ' + String(e.stack || e).split('\n').slice(0, 3).join('\n       ')); }
  }
  console.log(failed ? `\n${failed} of ${tests.length} uniform lab tests failed` : `\nall ${tests.length} uniform lab tests passed`);
  process.exit(failed ? 1 : 0);
})();
