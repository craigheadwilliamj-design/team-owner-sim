// Uniform Lab: the data model. Pure functions with no DOM, shared by the renderer, the Template Studio, the player
// designer and the Node tests.
//
// Three kinds of data, kept apart:
//   equipment art  PNGs on disk, listed in a template's `art` (silhouette, shading, highlights, linework)
//   template       what a developer authors in the studio: the fixed frame, color slots, regions (recolorable areas
//                  and their masks), design elements (patterns, shapes, numbers, logo anchors, raster art) and the
//                  reusable pattern presets. Kind 'gridiron.uniform-template'.
//   design         what a player picks: a color for each slot, a number, which optional elements show.
//                  Kind 'gridiron.uniform-design'.
//
// Coordinates. Every template has a fixed frame (e.g. 1024x1024) with x right, y down and a vertical mirror axis at
// frame.axisX. Everything is placed in frame units, never in screen pixels or art pixels; art of any resolution is
// stretched onto the frame.
//
// Paths are {closed, nodes:[{x,y, ix,iy, ox,oy}]}: a node with an out-handle (ox,oy) or the next node's in-handle
// (ix,iy) makes a cubic Bézier segment, otherwise a straight one, so a polygon is just a path with no handles. Region
// paths are in frame units. Shape and pattern paths are in the unit box (0..1 each way) of the element that draws
// them, so resizing, rotating and flipping the element carries the shape with it.
//
// An element's transform is {x, y, width, height, rotation (degrees), flipX}: (x,y) is the center of its box. With
// mirror: true the renderer draws it a second time reflected across the axis, rather than storing the other side.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.UniformModel = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const TEMPLATE_KIND = 'gridiron.uniform-template';
  const DESIGN_KIND = 'gridiron.uniform-design';
  const TEMPLATE_VERSION = 1;
  const DESIGN_VERSION = 1;
  const ELEMENT_TYPES = ['pattern', 'shape', 'number', 'logo', 'image'];
  const BLENDS = ['source-over', 'multiply', 'screen', 'overlay', 'soft-light'];
  const ART_ROLES = ['silhouette', 'shading', 'highlight', 'line', 'overlay'];
  const JOINS = ['miter', 'round', 'bevel'];

  const isHex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
  const isNum = v => typeof v === 'number' && Number.isFinite(v);
  const isId = v => typeof v === 'string' && /^[a-z0-9][a-z0-9_-]{0,47}$/i.test(v);
  const clone = x => JSON.parse(JSON.stringify(x));
  const round = (v, p = 2) => { const k = 10 ** p; return Math.round(v * k) / k; };

  // ---- Affine matrices: [a, b, c, d, e, f], the same order as DOMMatrix / canvas setTransform. ----
  const I = () => [1, 0, 0, 1, 0, 0];
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const translate = (x, y) => [1, 0, 0, 1, x, y];
  const scale = (x, y = x) => [x, 0, 0, y, 0, 0];
  const rotate = deg => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [c, s, -s, c, 0, 0]; };
  const apply = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const invert = m => {
    const det = m[0] * m[3] - m[1] * m[2];
    if (!det) throw new Error('matrix is not invertible');
    return [m[3] / det, -m[1] / det, -m[2] / det, m[0] / det, (m[2] * m[5] - m[3] * m[4]) / det, (m[1] * m[4] - m[0] * m[5]) / det];
  };
  const compose = (...ms) => ms.reduce(mul, I());
  // Reflection across the vertical line x = axis.
  const mirrorMatrix = axis => [-1, 0, 0, 1, 2 * axis, 0];
  // An element's own frame: origin at its center, x along its (possibly flipped) width, in frame units.
  const elementFrame = t => compose(translate(t.x, t.y), rotate(t.rotation || 0), scale(t.flipX ? -1 : 1, 1));
  // The element's unit box (0..1 each way) onto the frame.
  const unitToFrame = t => compose(elementFrame(t), translate(-t.width / 2, -t.height / 2), scale(t.width, t.height));
  // The frames an element is drawn in: its own, and its reflection when it mirrors.
  const drawFrames = (template, el, base) => el.mirror ? [base, mul(mirrorMatrix(template.frame.axisX), base)] : [base];

  // ---- Paths ----
  const hasIn = n => isNum(n.ix) && isNum(n.iy);
  const hasOut = n => isNum(n.ox) && isNum(n.oy);
  // Segments as ['M',x,y] / ['L',x,y] / ['C',x1,y1,x2,y2,x,y] / ['Z'], optionally through a matrix.
  function pathCommands(path, m = null) {
    const P = (x, y) => (m ? apply(m, x, y) : [x, y]);
    const nodes = path?.nodes ?? [];
    if (!nodes.length) return [];
    const out = [['M', ...P(nodes[0].x, nodes[0].y)]];
    const seg = (a, b) => {
      if (hasOut(a) || hasIn(b)) {
        const c1 = hasOut(a) ? P(a.ox, a.oy) : P(a.x, a.y), c2 = hasIn(b) ? P(b.ix, b.iy) : P(b.x, b.y);
        out.push(['C', ...c1, ...c2, ...P(b.x, b.y)]);
      } else out.push(['L', ...P(b.x, b.y)]);
    };
    for (let i = 1; i < nodes.length; i++) seg(nodes[i - 1], nodes[i]);
    if (path.closed) { if (nodes.length > 1) seg(nodes[nodes.length - 1], nodes[0]); out.push(['Z']); }
    return out;
  }
  const pathToSvg = (path, m = null, p = 2) => pathCommands(path, m).map(([c, ...v]) => c + v.map(x => round(x, p)).join(',')).join('');
  // Every node and handle through a matrix (affine maps keep Béziers exact). Six decimals: unit-box coordinates are
  // fractions of a box that may be hundreds of frame units across.
  function transformPath(path, m, p = 6) {
    return { closed: !!path.closed, nodes: path.nodes.map(n => {
      const [x, y] = apply(m, n.x, n.y), o = { x: round(x, p), y: round(y, p) };
      if (hasIn(n)) { const [a, b] = apply(m, n.ix, n.iy); o.ix = round(a, p); o.iy = round(b, p); }
      if (hasOut(n)) { const [a, b] = apply(m, n.ox, n.oy); o.ox = round(a, p); o.oy = round(b, p); }
      return o;
    }) };
  }
  const mirrorPath = (path, axis) => transformPath(path, mirrorMatrix(axis), 3);
  // Bounds of nodes and handles (the curve lies inside its control points, so this contains it).
  function pathBounds(path) {
    const xs = [], ys = [];
    for (const n of path.nodes) { xs.push(n.x); ys.push(n.y); if (hasIn(n)) { xs.push(n.ix); ys.push(n.iy); } if (hasOut(n)) { xs.push(n.ox); ys.push(n.oy); } }
    if (!xs.length) return { x: 0, y: 0, width: 0, height: 0 };
    const x = Math.min(...xs), y = Math.min(...ys);
    return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
  }
  // A path in frame units as {transform, path in the unit box}: how a drawn shape becomes a resizable element.
  function pathToElementBox(path) {
    const b = pathBounds(path), w = Math.max(b.width, 1), h = Math.max(b.height, 1);
    const unit = transformPath(path, compose(scale(1 / w, 1 / h), translate(-b.x, -b.y)));
    return { transform: { x: round(b.x + w / 2, 3), y: round(b.y + h / 2, 3), width: round(w, 3), height: round(h, 3), rotation: 0, flipX: false }, path: unit };
  }
  const rectPath = (x0, y0, x1, y1) => ({ closed: true, nodes: [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }] });

  // ---- Validation ----
  function validPath(path, where, errs) {
    if (!path || typeof path !== 'object' || !Array.isArray(path.nodes)) { errs.push(where + ': path has no nodes'); return; }
    if (path.nodes.length < 2) errs.push(where + ': path needs at least 2 nodes');
    path.nodes.forEach((n, i) => {
      if (!isNum(n?.x) || !isNum(n?.y)) errs.push(where + ': node ' + i + ' has no position');
      if ((n.ix !== undefined || n.iy !== undefined) && !hasIn(n)) errs.push(where + ': node ' + i + ' has a broken in-handle');
      if ((n.ox !== undefined || n.oy !== undefined) && !hasOut(n)) errs.push(where + ': node ' + i + ' has a broken out-handle');
    });
  }
  function validTransform(t, where, errs) {
    if (!t || !['x', 'y', 'width', 'height'].every(k => isNum(t[k]))) { errs.push(where + ': transform needs x, y, width, height'); return; }
    if (t.width <= 0 || t.height <= 0) errs.push(where + ': width and height must be positive');
    if (t.rotation !== undefined && !isNum(t.rotation)) errs.push(where + ': rotation must be a number');
  }
  // A list of problems; empty means the template can be rendered and saved.
  function validateTemplate(t) {
    const errs = [];
    if (!t || typeof t !== 'object') return ['not an object'];
    if (t.kind !== TEMPLATE_KIND) errs.push('kind must be ' + TEMPLATE_KIND);
    if (t.version !== TEMPLATE_VERSION) errs.push('unsupported version ' + t.version);
    if (!isId(t.id)) errs.push('id is missing or malformed');
    const f = t.frame;
    if (!f || !isNum(f.width) || !isNum(f.height) || !isNum(f.axisX) || f.width <= 0 || f.height <= 0) errs.push('frame needs width, height and axisX');
    // Ids are unique within their kind; regions and elements share one list (both are layers, and clips name regions).
    const spaces = { art: new Set(), font: new Set(), slot: new Set(), layer: new Set() };
    const unique = (id, where, space = where.split(' ')[0]) => { const ids = spaces[space === 'region' || space === 'element' ? 'layer' : space];
      if (!isId(id)) errs.push(where + ': bad id'); else if (ids.has(id)) errs.push(where + ': duplicate id ' + id); else ids.add(id); };
    const art = new Set();
    for (const a of t.art ?? []) {
      unique(a.id, 'art ' + a.id); art.add(a.id);
      if (typeof a.src !== 'string' || !a.src) errs.push('art ' + a.id + ': no src');
      if (!ART_ROLES.includes(a.role)) errs.push('art ' + a.id + ': unknown role ' + a.role);
      if (a.blend !== undefined && !BLENDS.includes(a.blend)) errs.push('art ' + a.id + ': unknown blend ' + a.blend);
    }
    if ((t.art ?? []).filter(a => a.role === 'silhouette').length !== 1) errs.push('art needs exactly one silhouette');
    const fonts = new Set((t.fonts ?? []).map(x => x.id));
    for (const x of t.fonts ?? []) { unique(x.id, 'font ' + x.id); if (typeof x.family !== 'string' || !x.family) errs.push('font ' + x.id + ': no family'); }
    const slots = new Set();
    for (const s of t.slots ?? []) { unique(s.id, 'slot ' + s.id); slots.add(s.id); if (!isHex(s.color)) errs.push('slot ' + s.id + ': color must be #rrggbb'); }
    const slotOk = (v, where, optional) => { if (optional && (v === null || v === undefined || v === 'none')) return; if (!slots.has(v)) errs.push(where + ': unknown slot ' + v); };
    const regions = new Set();
    for (const r of t.regions ?? []) {
      unique(r.id, 'region ' + r.id); regions.add(r.id);
      slotOk(r.slot, 'region ' + r.id);
      if (r.mask?.type === 'path') validPath(r.mask.path, 'region ' + r.id, errs);
      else if (r.mask?.type === 'art') { if (!art.has(r.mask.art)) errs.push('region ' + r.id + ': unknown art ' + r.mask.art); }
      else errs.push('region ' + r.id + ': mask must be a path or art');
    }
    const patterns = t.patterns ?? {};
    for (const [pid, p] of Object.entries(patterns)) {
      if (!isId(pid)) errs.push('pattern ' + pid + ': bad id');
      if (!Array.isArray(p.channels) || !p.channels.length) errs.push('pattern ' + pid + ': no channels');
      if (!Array.isArray(p.shapes) || !p.shapes.length) errs.push('pattern ' + pid + ': no shapes');
      for (const [i, s] of (p.shapes ?? []).entries()) {
        if (!p.channels?.includes(s.channel)) errs.push('pattern ' + pid + ' shape ' + i + ': unknown channel ' + s.channel);
        validPath(s.path, 'pattern ' + pid + ' shape ' + i, errs);
      }
    }
    for (const e of t.elements ?? []) {
      const w = 'element ' + e.id;
      unique(e.id, w);
      if (!ELEMENT_TYPES.includes(e.type)) { errs.push(w + ': unknown type ' + e.type); continue; }
      validTransform(e.transform, w, errs);
      if (e.clip !== null && e.clip !== undefined && !regions.has(e.clip)) errs.push(w + ': clips to unknown region ' + e.clip);
      if (e.type === 'pattern') {
        const p = patterns[e.pattern];
        if (!p) errs.push(w + ': unknown pattern ' + e.pattern);
        else for (const c of p.channels) slotOk(e.channels?.[c], w + ' channel ' + c);
      }
      if (e.type === 'shape') { validPath(e.path, w, errs); slotOk(e.slot, w); }
      if (e.type === 'number') {
        if (!fonts.has(e.font)) errs.push(w + ': unknown font ' + e.font);
        slotOk(e.fill, w + ' fill');
        if (!Array.isArray(e.outlines)) errs.push(w + ': outlines must be a list');
        for (const [i, o] of (e.outlines ?? []).entries()) { slotOk(o.slot, w + ' outline ' + i, true); if (!isNum(o.width) || o.width < 0) errs.push(w + ' outline ' + i + ': bad width'); }
        if (e.join !== undefined && !JOINS.includes(e.join)) errs.push(w + ': unknown join ' + e.join);
      }
      if (e.type === 'image') { if (typeof e.src !== 'string' || !e.src) errs.push(w + ': no src'); if (e.tint !== null && e.tint !== undefined) slotOk(e.tint, w + ' tint'); }
    }
    return errs;
  }

  // ---- Designs ----
  function validateDesign(d, template) {
    const errs = [];
    if (!d || typeof d !== 'object') return ['not an object'];
    if (d.kind !== DESIGN_KIND) errs.push('kind must be ' + DESIGN_KIND);
    if (d.version !== DESIGN_VERSION) errs.push('unsupported version ' + d.version);
    if (template && d.template !== template.id) errs.push('design is for template ' + d.template + ', not ' + template.id);
    for (const [k, v] of Object.entries(d.colors ?? {})) {
      const slot = template?.slots.find(s => s.id === k);
      if (!isHex(v) && !(v === 'none' && (!template || slot?.optional))) errs.push('color ' + k + ' must be #rrggbb' + (slot?.optional ? ' or none' : ''));
      if (template && !slot) errs.push('unknown slot ' + k);
    }
    for (const [k, v] of Object.entries(d.patterns ?? {})) {
      if (template && template.elements.find(e => e.id === k)?.type !== 'pattern') errs.push('patterns: ' + k + ' is not a pattern element');
      if (template && !template.patterns[v]) errs.push('patterns: unknown preset ' + v);
    }
    if (d.number !== undefined && !/^\d{1,2}$/.test(d.number)) errs.push('number must be one or two digits');
    return errs;
  }
  // A design for the template with every slot filled in (from the template's defaults where the design says nothing)
  // and nothing the template does not know about. A slot the template marks optional may be 'none': whatever uses it
  // is left out (a number with no second outline). patterns swaps the preset a pattern element draws.
  function normalizeDesign(d, template) {
    const colors = {};
    for (const s of template.slots) {
      const v = d?.colors?.[s.id];
      colors[s.id] = isHex(v) ? v.toLowerCase() : v === 'none' && s.optional ? 'none' : s.color.toLowerCase();
    }
    const ids = new Set(template.elements.map(e => e.id)), patterns = {};
    for (const [k, v] of Object.entries(d?.patterns ?? {})) if (template.elements.find(e => e.id === k)?.type === 'pattern' && template.patterns[v]) patterns[k] = v;
    return {
      kind: DESIGN_KIND, version: DESIGN_VERSION, template: template.id, colors, patterns,
      number: /^\d{1,2}$/.test(d?.number ?? '') ? d.number : '27',
      hidden: [...new Set((d?.hidden ?? []).filter(id => ids.has(id)))],
    };
  }
  // A slot's color in a design: #rrggbb, or 'none' for an optional slot left empty.
  const slotColor = (template, design, slot) => design?.colors?.[slot] ?? template.slots.find(s => s.id === slot)?.color ?? null;
  // The preset a pattern element draws in a design.
  const patternOf = (template, design, e) => (design?.patterns?.[e.id] && template.patterns[design.patterns[e.id]] ? design.patterns[e.id] : e.pattern);
  const designFromTemplate = template => normalizeDesign(null, template);

  // ---- Editing helpers (the studio uses these; they never mutate their input) ----
  function uid(prefix, taken) {
    const used = new Set(taken);
    for (let i = 1; ; i++) { const id = prefix + '-' + i; if (!used.has(id)) return id; }
  }
  // Ids in the layer space (regions and elements), where new layers get theirs.
  const allIds = t => [...(t.regions ?? []), ...(t.elements ?? [])].map(x => x.id);
  function duplicateElement(t, id, offset = 24) {
    const out = clone(t), i = out.elements.findIndex(e => e.id === id);
    if (i < 0) return out;
    const copy = clone(out.elements[i]);
    copy.id = uid(copy.id.replace(/-\d+$/, ''), allIds(out));
    copy.name = (copy.name || copy.type) + ' copy';
    copy.transform.x += offset; copy.transform.y += offset;
    out.elements.splice(i + 1, 0, copy);
    return out;
  }
  // Move an item in a list by delta places (clamped); the renderer draws lists in order, so later is on top.
  function reorder(list, id, delta) {
    const out = list.slice(), i = out.findIndex(x => x.id === id);
    if (i < 0) return out;
    const j = Math.max(0, Math.min(out.length - 1, i + delta));
    const [x] = out.splice(i, 1); out.splice(j, 0, x);
    return out;
  }
  // Turn a shape element into a reusable pattern preset (its path in the unit box, its slot as channel 'a') and the
  // element into an instance of it.
  function shapeToPreset(t, id, presetId, name) {
    const out = clone(t), e = out.elements.find(x => x.id === id);
    if (!e || e.type !== 'shape') return out;
    out.patterns[presetId] = { name, channels: ['a'], shapes: [{ channel: 'a', path: e.path }] };
    delete e.path; const slot = e.slot; delete e.slot;
    Object.assign(e, { type: 'pattern', pattern: presetId, channels: { a: slot } });
    return out;
  }

  // ---- Path editing ----
  // Split segment i (from node i to node i+1, or the closing one) at t, keeping the curve's shape exactly
  // (de Casteljau). Returns a new path with the new node at index i+1.
  function insertNode(path, i, t = 0.5) {
    const out = clone(path), n = out.nodes, a = n[i], b = n[(i + 1) % n.length];
    const lerp = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
    const P0 = [a.x, a.y], P3 = [b.x, b.y];
    let node;
    if (hasOut(a) || hasIn(b)) {
      const P1 = hasOut(a) ? [a.ox, a.oy] : P0, P2 = hasIn(b) ? [b.ix, b.iy] : P3;
      const A = lerp(P0, P1, t), B = lerp(P1, P2, t), C = lerp(P2, P3, t), D = lerp(A, B, t), E = lerp(B, C, t), F = lerp(D, E, t);
      a.ox = A[0]; a.oy = A[1]; b.ix = C[0]; b.iy = C[1];
      node = { x: F[0], y: F[1], ix: D[0], iy: D[1], ox: E[0], oy: E[1] };
    } else { const F = lerp(P0, P3, t); node = { x: F[0], y: F[1] }; }
    n.splice(i + 1, 0, node);
    return out;
  }
  // The segment and t nearest a point, by sampling (good to a fraction of a unit at studio zoom).
  function nearestOnPath(path, px, py, steps = 48) {
    const n = path.nodes, segs = path.closed ? n.length : n.length - 1;
    let best = { d: Infinity, i: 0, t: 0.5 };
    for (let i = 0; i < segs; i++) {
      const a = n[i], b = n[(i + 1) % n.length];
      const P1 = hasOut(a) ? [a.ox, a.oy] : [a.x, a.y], P2 = hasIn(b) ? [b.ix, b.iy] : [b.x, b.y];
      for (let k = 1; k < steps; k++) {
        const t = k / steps, u = 1 - t;
        const x = u * u * u * a.x + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t * t * t * b.x;
        const y = u * u * u * a.y + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t * t * t * b.y;
        const d = Math.hypot(x - px, y - py);
        if (d < best.d) best = { d, i, t };
      }
    }
    return best;
  }
  function removeNode(path, i) {
    const out = clone(path);
    if (out.nodes.length > (out.closed ? 3 : 2)) out.nodes.splice(i, 1);
    return out;
  }
  // A corner becomes a smooth curve point (handles along the line between its neighbors, a third of the way to
  // each), and a curve point becomes a corner.
  function toggleCurve(path, i) {
    const out = clone(path), n = out.nodes, c = n[i];
    if (hasIn(c) || hasOut(c)) { delete c.ix; delete c.iy; delete c.ox; delete c.oy; return out; }
    const prev = n[(i - 1 + n.length) % n.length], next = n[(i + 1) % n.length];
    const dx = next.x - prev.x, dy = next.y - prev.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const li = Math.hypot(c.x - prev.x, c.y - prev.y) / 3, lo = Math.hypot(next.x - c.x, next.y - c.y) / 3;
    if (path.closed || i > 0) { c.ix = c.x - ux * li; c.iy = c.y - uy * li; }
    if (path.closed || i < n.length - 1) { c.ox = c.x + ux * lo; c.oy = c.y + uy * lo; }
    return out;
  }
  // After a shape's points move, fit its box to them again without moving anything on screen: the unit path is
  // rescaled to fill 0..1 and the transform grows, shrinks and shifts to match, keeping rotation and flip.
  function refitShape(el) {
    const out = clone(el), b = pathBounds(out.path);
    if (b.width <= 1e-6 || b.height <= 1e-6) return out;
    const t = out.transform, [cx, cy] = apply(unitToFrame(t), b.x + b.width / 2, b.y + b.height / 2);
    out.path = transformPath(out.path, compose(scale(1 / b.width, 1 / b.height), translate(-b.x, -b.y)));
    out.transform = { ...t, x: round(cx, 3), y: round(cy, 3), width: round(t.width * b.width, 3), height: round(t.height * b.height, 3) };
    return out;
  }

  // ---- Upgrades ----
  // Templates carry a version; a future version 2 adds migrate1to2 here and upgradeTemplate runs the chain.
  const MIGRATIONS = {};
  function upgradeTemplate(t) {
    let out = clone(t);
    while (out.version < TEMPLATE_VERSION) { const step = MIGRATIONS[out.version]; if (!step) throw new Error('no upgrade from version ' + out.version); out = step(out); }
    return out;
  }

  return {
    TEMPLATE_KIND, DESIGN_KIND, TEMPLATE_VERSION, DESIGN_VERSION, ELEMENT_TYPES, BLENDS, ART_ROLES, JOINS,
    isHex, isId, clone, round,
    I, mul, compose, translate, scale, rotate, apply, invert, mirrorMatrix, elementFrame, unitToFrame, drawFrames,
    pathCommands, pathToSvg, transformPath, mirrorPath, pathBounds, pathToElementBox, rectPath, hasIn, hasOut,
    validateTemplate, validateDesign, normalizeDesign, designFromTemplate, slotColor, patternOf,
    uid, allIds, duplicateElement, reorder, shapeToPreset, upgradeTemplate,
    insertNode, nearestOnPath, removeNode, toggleCurve, refitShape,
  };
});
