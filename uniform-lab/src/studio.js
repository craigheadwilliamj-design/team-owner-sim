// Uniform Template Studio: the developer's editor for uniform templates.
//
// The picture on the stage is never drawn by Konva. Every frame comes from UniformRender, the same renderer the
// player designer (and, later, the game) uses, painted into a canvas that Konva shows as one image. Konva supplies
// only the editing layer on top: an invisible proxy box per element for picking, dragging and the transform handles,
// outlines and draggable points for path editing, and snapping guides. Editing the proxies writes the template's
// data, and the data is rendered again; nothing about the result lives in Konva.
(() => {
  'use strict';
  const M = UniformModel, R = UniformRender;
  const BASE = new URL('./', location.href).href;
  const TEMPLATE_URL = 'templates/jersey-front.json';
  const CLUBS_URL = 'data/franchise-jerseys.json';
  // The base template (every team draws from it) and each team's own changes are kept apart in local storage: a
  // team keeps only its difference from the base, so editing the base still reaches every team.
  const STORE = 'uniform-lab:studio:jersey-front:v2';
  const TEAM_STORE = doc => 'uniform-lab:team:jersey-front:' + doc;
  const DOC_STORE = 'uniform-lab:studio:doc';
  const $ = id => document.getElementById(id);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (v === true) el.setAttribute(k, '');
      else if (v !== false && v != null) el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
    return el;
  };
  const ACCENT = '#4aa3ff', MIRROR = '#ffb84a';

  // ---------------------------------------------------------------- state
  const S = {
    t: null, d: null, assets: null,
    sel: null,               // {kind: 'element' | 'region', id}
    editPoints: false,
    pick: null,              // picked point while editing: {k (which editable path), i (node index)}
    pen: null,               // {nodes, drag} while drawing
    snap: true, hideArt: new Set(),
    past: [], future: [], snapshot: null,
    doc: 'base',             // 'base', or a team's jersey: '<club id>:<set>'
    baseT: null,             // the base template while a team is open (its changes are kept relative to this)
    shipped: null, clubs: [],
  };
  const isTeam = () => S.doc !== 'base';
  const clubOf = doc => S.clubs.find(c => c.id === doc.split(':')[0]);
  const teamLabel = doc => { const c = clubOf(doc); return c ? c.name + ' · ' + doc.split(':')[1] : doc; };
  const hasTeamEdits = doc => { try { return !!localStorage.getItem(TEAM_STORE(doc)); } catch { return false; } };
  const T = () => S.t;
  const el = id => S.t.elements.find(e => e.id === id);
  const region = id => S.t.regions.find(r => r.id === id);
  const selected = () => !S.sel ? null : S.sel.kind === 'element' ? el(S.sel.id) : region(S.sel.id);

  const msg = (text, kind = '') => { const m = $('msg'); m.textContent = text; m.className = 'msg ' + kind; };

  // ---------------------------------------------------------------- history and persistence
  const snap = () => JSON.stringify({ template: S.t, design: S.d });
  function commit() {
    const now = snap();
    if (now === S.snapshot) return;
    S.past.push(S.snapshot); if (S.past.length > 300) S.past.shift();
    S.future = []; S.snapshot = now;
    persist(); refreshHistoryButtons();
    const errs = M.validateTemplate(S.t);
    errs.length ? msg('Template has problems: ' + errs.join('; '), 'bad') : msg('Saved locally. ' + S.t.elements.length + ' elements, ' + S.t.regions.length + ' regions.');
  }
  let soon = 0;
  const commitSoon = () => { clearTimeout(soon); soon = setTimeout(commit, 350); };
  function persist() {
    try {
      if (!isTeam()) { localStorage.setItem(STORE, S.snapshot); return; }
      const x = JSON.parse(S.snapshot);
      localStorage.setItem(TEAM_STORE(S.doc), JSON.stringify({ changes: M.diffTemplate(S.baseT, x.template), design: x.design }));
      renderJersey();
    } catch (e) { msg('Could not keep a local copy (storage full? imported images are large). Use Save.', 'bad'); }
  }
  // The base template and its preview design as last kept, or as shipped.
  function readBase() {
    try {
      const kept = JSON.parse(localStorage.getItem(STORE));
      if (kept && !M.validateTemplate(kept.template).length) { const t = M.upgradeTemplate(kept.template); return { template: t, design: M.normalizeDesign(kept.design, t) }; }
    } catch { /* fall through to the shipped template */ }
    return { template: M.clone(S.shipped), design: M.designFromTemplate(S.shipped) };
  }
  // A team's jersey as the game draws it today (from the franchise export), with its logo.
  function teamDefault(doc) {
    const c = clubOf(doc), d = c?.sets?.[doc.split(':')[1]];
    return d ? { ...d, logo: c.logo ?? undefined } : null;
  }
  // Open the base template or a team's jersey. History starts over; each keeps its own local copy.
  async function openDoc(doc) {
    if (doc !== 'base' && !teamDefault(doc)) { msg('No such team jersey: ' + doc, 'bad'); doc = 'base'; }
    if (S.pen) setPen(false);
    if (!isTeam()) S.baseT = M.clone(S.t);
    S.doc = doc;
    if (doc === 'base') { const b = readBase(); S.t = b.template; S.d = b.design; }
    else {
      let kept = null; try { kept = JSON.parse(localStorage.getItem(TEAM_STORE(doc))); } catch { kept = null; }
      S.t = M.applyChanges(S.baseT, kept?.changes);
      if (M.validateTemplate(S.t).length) S.t = M.clone(S.baseT);
      S.d = M.normalizeDesign(kept?.design ?? teamDefault(doc), S.t);
    }
    try { localStorage.setItem(DOC_STORE, doc); } catch { /* not kept */ }
    S.past = []; S.future = []; S.snapshot = snap(); S.sel = null; S.editPoints = false;
    await reloadAssets(); refreshAll(); fit();
    msg(doc === 'base' ? 'Editing the base template: every team draws from it.' : 'Editing ' + teamLabel(doc) + ': changes here are this team\'s only.', 'good');
  }
  async function restore(json) {
    const x = JSON.parse(json);
    S.t = x.template; S.d = M.normalizeDesign(x.design, S.t);
    if (S.sel && !selected()) S.sel = null;
    S.pick = null;
    await reloadAssets();
    refreshAll();
  }
  async function undo() { if (!S.past.length) return; S.future.push(S.snapshot); S.snapshot = S.past.pop(); await restore(S.snapshot); persist(); refreshHistoryButtons(); msg('Undone.'); }
  async function redo() { if (!S.future.length) return; S.past.push(S.snapshot); S.snapshot = S.future.pop(); await restore(S.snapshot); persist(); refreshHistoryButtons(); msg('Redone.'); }
  const refreshHistoryButtons = () => { $('undo').disabled = !S.past.length; $('redo').disabled = !S.future.length; };

  async function reloadAssets() {
    try { S.assets = await R.loadAssets(S.t, BASE, S.assets, S.d); }
    catch (e) { msg(String(e.message || e), 'bad'); }
  }

  // ---------------------------------------------------------------- stage
  const wrap = $('stageWrap');
  // Fingers need bigger targets than a mouse: handles, point markers and hit areas grow on touch screens.
  const TOUCH = matchMedia('(pointer: coarse)').matches, HS = TOUCH ? 2 : 1;
  const narrow = () => matchMedia('(max-width: 860px)').matches;
  Konva.hitOnDragEnabled = true;  // so a second finger is seen while the first is dragging
  const stage = new Konva.Stage({ container: 'stage', width: wrap.clientWidth, height: wrap.clientHeight });
  const layer = new Konva.Layer(); stage.add(layer);
  const view = new Konva.Group(); layer.add(view);
  const checker = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
    x.fillStyle = '#2b2e33'; x.fillRect(0, 0, 32, 32); x.fillStyle = '#34383e'; x.fillRect(0, 0, 16, 16); x.fillRect(16, 16, 16, 16); return c; })();
  const board = new Konva.Rect({ fillPatternImage: checker, fillPatternRepeat: 'repeat', name: 'board' });
  const shown = document.createElement('canvas');
  const picture = new Konva.Image({ image: shown, listening: false });
  const guides = new Konva.Group({ listening: false });
  const proxies = new Konva.Group();
  const overlay = new Konva.Group();
  const snapLines = new Konva.Group({ listening: false });
  view.add(board, picture, guides, proxies, overlay, snapLines);
  const tr = new Konva.Transformer({
    rotationSnaps: [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345], rotationSnapTolerance: 3,
    flipEnabled: false, keepRatio: false, ignoreStroke: true, anchorSize: TOUCH ? 15 : 9, padding: TOUCH ? 8 : 0, rotateAnchorOffset: TOUCH ? 34 : 50, borderStroke: ACCENT, anchorStroke: ACCENT, anchorFill: '#fff', anchorCornerRadius: 2,
    anchorDragBoundFunc: (oldPos, pos, e) => snapAnchor(pos, e),
  });
  layer.add(tr);
  const scaleNow = () => view.scaleX();

  function fit() {
    const F = T().frame, W = stage.width(), H = stage.height(), k = Math.min(W / F.width, H / F.height) * 0.94;
    view.scale({ x: k, y: k }); view.position({ x: (W - F.width * k) / 2, y: (H - F.height * k) / 2 });
    afterZoom();
  }
  function afterZoom() { requestRender(); drawOverlay(); drawGuides(); hud(); }
  stage.on('wheel', e => {
    e.evt.preventDefault();
    const old = scaleNow(), p = stage.getPointerPosition(), at = { x: (p.x - view.x()) / old, y: (p.y - view.y()) / old };
    const k = Math.max(0.15, Math.min(12, old * (e.evt.deltaY > 0 ? 1 / 1.12 : 1.12)));
    view.scale({ x: k, y: k }); view.position({ x: p.x - at.x * k, y: p.y - at.y * k });
    afterZoom();
  });
  new ResizeObserver(() => { stage.size({ width: wrap.clientWidth, height: wrap.clientHeight }); if (S.t) fit(); }).observe(wrap);
  const hud = () => { const p = view.getRelativePointerPosition?.(); $('hud').textContent = 'zoom ' + Math.round(scaleNow() * 100) + '%' +
    (p && stage.getPointerPosition() ? ' · x ' + p.x.toFixed(1) + ' y ' + p.y.toFixed(1) : '') + ' · frame ' + T().frame.width + '×' + T().frame.height + ', axis x=' + T().frame.axisX; };
  stage.on('mousemove touchmove', () => { if (pinch) return; hud(); if (S.pen) penMove(); });

  // Two fingers pinch-zoom and pan. Whatever the first finger began dragging stops where it is.
  let pinch = null;
  const touchPoint = t => { const r = stage.container().getBoundingClientRect(); return { x: t.clientX - r.left, y: t.clientY - r.top }; };
  // Listened for on the container before Konva sees the event, since a touched element keeps its touchstart to itself.
  // The first finger may already have started moving something: no drag starts during a pinch, and anything that
  // moved is put back when the pinch ends.
  const pinchAt = ts => { const a = touchPoint(ts[0]), b = touchPoint(ts[1]); return { c: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, dist: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; };
  function startPinch(ts) {
    pinch = { ...pinchAt(ts), kept: S.snapshot };
    for (const n of [...proxies.getChildren(), ...overlay.getChildren()]) if (n.isDragging()) n.stopDrag();
    if (tr.isTransforming()) tr.stopTransform();
    if (S.pen) { S.pen.drag = null; if (S.pen.nodes.length) S.pen.nodes.pop(); drawOverlay(); }
  }
  function endPinch() {
    const kept = pinch.kept; pinch = null;
    if (S.snapshot !== kept && S.past.includes(kept)) { while (S.snapshot !== kept) S.snapshot = S.past.pop(); persist(); refreshHistoryButtons(); }
    if (snap() !== S.snapshot) restore(S.snapshot);
  }
  const box = stage.container();
  box.addEventListener('touchstart', e => { if (e.touches.length === 2 && !pinch) startPinch(e.touches); }, true);
  box.addEventListener('touchmove', e => {
    if (e.touches.length !== 2) return;
    e.preventDefault();
    if (!pinch) { startPinch(e.touches); return; }
    const { c, dist } = pinchAt(e.touches), old = scaleNow(), at = { x: (pinch.c.x - view.x()) / old, y: (pinch.c.y - view.y()) / old };
    const k = Math.max(0.15, Math.min(12, old * dist / pinch.dist));
    view.scale({ x: k, y: k }); view.position({ x: c.x - at.x * k, y: c.y - at.y * k });
    pinch.c = c; pinch.dist = dist; afterZoom();
  }, { capture: true, passive: false });
  for (const t of ['touchend', 'touchcancel']) box.addEventListener(t, e => { if (pinch && e.touches.length < 2) endPinch(); }, true);
  stage.on('dragstart', e => { if (pinch) e.target.stopDrag(); });
  tr.on('transformstart', () => { if (pinch) tr.stopTransform(); });

  // Pan with Space held: the editing layers stop listening so the stage takes the drag.
  let spaceDown = false;
  const setPan = on => { spaceDown = on; stage.draggable(on); proxies.listening(!on); overlay.listening(!on); tr.listening(!on); stage.container().style.cursor = on ? 'grab' : ''; };
  stage.on('dragend', e => { if (e.target === stage) { view.position({ x: view.x() + stage.x(), y: view.y() + stage.y() }); stage.position({ x: 0, y: 0 }); afterZoom(); } });

  // ---------------------------------------------------------------- rendering
  let pending = 0;
  function requestRender() { if (!pending) pending = requestAnimationFrame(() => { pending = 0; renderNow(); }); }
  function renderNow() {
    if (!S.assets) return;
    const F = T().frame, k = Math.max(0.25, Math.min(2.5, scaleNow() * (devicePixelRatio || 1)));
    const w = Math.round(F.width * k), hh = Math.round(F.height * k);
    if (shown.width !== w || shown.height !== hh) { shown.width = w; shown.height = hh; }
    const c = shown.getContext('2d'); c.clearRect(0, 0, w, hh);
    R.render(c, T(), S.d, S.assets, { scale: k, hideArt: [...S.hideArt] });
    picture.size({ width: F.width, height: F.height }); board.size({ width: F.width, height: F.height });
    layer.batchDraw();
  }

  function drawGuides() {
    guides.destroyChildren();
    const F = T().frame;
    guides.add(new Konva.Rect({ width: F.width, height: F.height, stroke: '#555c66', strokeWidth: 1, strokeScaleEnabled: false }));
    guides.add(new Konva.Line({ points: [F.axisX, 0, F.axisX, F.height], stroke: MIRROR, strokeWidth: 1, dash: [6, 6], opacity: .55, strokeScaleEnabled: false }));
  }

  // ---------------------------------------------------------------- proxies (one per element)
  const proxyOf = new Map();
  function syncProxies() {
    proxies.destroyChildren(); proxyOf.clear();
    const styled = M.styleHidden(T(), S.d);
    for (const e0 of T().elements) {
      // Handlers look the element up when they run: undo, duplicate and presets replace the template's objects.
      const id = e0.id, t = e0.transform, hiddenEl = e0.visible === false || S.d.hidden.includes(id) || styled.has(id), cur = () => el(id);
      const e = { get transform() { return cur().transform; }, id };
      const p = new Konva.Rect({
        x: t.x, y: t.y, width: t.width, height: t.height, offsetX: t.width / 2, offsetY: t.height / 2, rotation: t.rotation || 0,
        fill: 'rgba(0,0,0,0)', stroke: e0.type === 'number' || e0.type === 'logo' ? '#9ad1ff' : 'rgba(255,255,255,.35)',
        strokeWidth: 1, dash: [4, 4], strokeScaleEnabled: false, draggable: !e0.locked && !S.editPoints, listening: !hiddenEl, opacity: hiddenEl ? 0 : 1, id,
      });
      p.on('mousedown touchstart', ev => { if (S.pen) return; ev.cancelBubble = true; if (!isSel('element', e.id)) select('element', e.id); });
      p.on('dragmove', ev => { snapDrag(p, ev.evt); Object.assign(e.transform, { x: M.round(p.x(), 2), y: M.round(p.y(), 2) }); requestRender(); drawOverlay(); refreshTransformFields(); });
      p.on('dragend', () => { clearSnapLines(); commit(); });
      p.on('transform', () => {
        const w = Math.max(1, p.width() * p.scaleX()), hh = Math.max(1, p.height() * p.scaleY());
        p.setAttrs({ width: w, height: hh, offsetX: w / 2, offsetY: hh / 2, scaleX: 1, scaleY: 1 });
        Object.assign(e.transform, { x: M.round(p.x(), 2), y: M.round(p.y(), 2), width: M.round(w, 2), height: M.round(hh, 2), rotation: M.round(p.rotation(), 2) });
        requestRender(); drawOverlay(); refreshTransformFields();
      });
      p.on('transformend', () => { clearSnapLines(); commit(); });
      proxies.add(p); proxyOf.set(e.id, p);
    }
    attachTransformer();
  }
  // Selection and mode changes only change what the proxies allow; they are rebuilt only when elements change, so the
  // box under the pointer survives the click that selects it and the drag can start.
  function proxyStates() {
    for (const e of T().elements) { const p = proxyOf.get(e.id); if (p) p.draggable(!e.locked && !S.editPoints && !S.pen); }
    attachTransformer();
  }
  function attachTransformer() {
    const e = S.sel?.kind === 'element' ? el(S.sel.id) : null, p = e && proxyOf.get(e.id);
    tr.nodes(p && !e.locked && !S.editPoints && !S.pen && p.listening() ? [p] : []);
  }
  const isSel = (kind, id) => S.sel?.kind === kind && S.sel.id === id;

  // ---------------------------------------------------------------- snapping
  function stops(excludeId) {
    const F = T().frame, xs = [0, F.axisX, F.width], ys = [0, F.height / 2, F.height];
    for (const [id, p] of proxyOf) {
      if (id === excludeId || !p.listening()) continue;
      const b = p.getClientRect({ relativeTo: view, skipStroke: true });
      xs.push(b.x, b.x + b.width / 2, b.x + b.width); ys.push(b.y, b.y + b.height / 2, b.y + b.height);
    }
    for (const r of T().regions) {
      if (r.mask.type !== 'path') continue;
      for (const path of r.mirror ? [r.mask.path, M.mirrorPath(r.mask.path, F.axisX)] : [r.mask.path]) {
        const b = M.pathBounds(path); xs.push(b.x, b.x + b.width); ys.push(b.y, b.y + b.height);
      }
    }
    return { xs, ys };
  }
  const nearest = (vals, targets, tol) => {
    let best = null;
    for (const v of vals) for (const t of targets) { const d = t - v; if (Math.abs(d) <= tol && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, at: t }; }
    return best;
  };
  function snapDrag(node, evt) {
    clearSnapLines();
    if (!S.snap || evt?.altKey) return;
    const tol = 7 / scaleNow(), b = node.getClientRect({ relativeTo: view, skipStroke: true }), st = stops(node.id());
    const sx = nearest([b.x, b.x + b.width / 2, b.x + b.width], st.xs, tol), sy = nearest([b.y, b.y + b.height / 2, b.y + b.height], st.ys, tol);
    if (sx) { node.x(node.x() + sx.d); snapLine(true, sx.at); }
    if (sy) { node.y(node.y() + sy.d); snapLine(false, sy.at); }
  }
  // Transformer anchors move in absolute (screen) coordinates.
  function snapAnchor(pos, e) {
    clearSnapLines();
    const p = tr.nodes()[0];
    if (!p || !S.snap || e?.altKey || Math.abs(((p.rotation() % 90) + 90) % 90) > 0.01) return pos;
    const m = view.getAbsoluteTransform(), inv = m.copy().invert(), f = inv.point(pos), st = stops(p.id()), tol = 7 / scaleNow();
    const sx = nearest([f.x], st.xs, tol), sy = nearest([f.y], st.ys, tol);
    if (sx) { f.x = sx.at; snapLine(true, sx.at); }
    if (sy) { f.y = sy.at; snapLine(false, sy.at); }
    return m.point(f);
  }
  const snapLine = (vertical, at) => { const F = T().frame;
    snapLines.add(new Konva.Line({ points: vertical ? [at, -2000, at, F.height + 2000] : [-2000, at, F.width + 2000, at], stroke: '#ff4fd8', strokeWidth: 1, strokeScaleEnabled: false })); };
  const clearSnapLines = () => snapLines.destroyChildren();
  const snapPoint = (x, y, evt) => {
    if (!S.snap || evt?.altKey) return [x, y];
    const tol = 7 / scaleNow(), st = stops(null), sx = nearest([x], st.xs, tol), sy = nearest([y], st.ys, tol);
    clearSnapLines();
    if (sx) { x = sx.at; snapLine(true, x); } if (sy) { y = sy.at; snapLine(false, y); }
    return [x, y];
  };

  // ---------------------------------------------------------------- overlay: outlines, mirrored ghosts, points
  // The paths the selection lets you edit, each with the matrix from its own coordinates to the frame.
  function editables() {
    const x = selected();
    if (!x) return [];
    if (S.sel.kind === 'region') return x.mask.type === 'path' ? [{ path: x.mask.path, m: M.I(), set: p => { x.mask.path = p; }, mirror: x.mirror }] : [];
    if (x.type === 'shape') return [{ path: x.path, m: M.unitToFrame(x.transform), set: p => { x.path = p; }, mirror: x.mirror, shape: x }];
    if (x.type === 'pattern') { const pre = T().patterns[x.pattern]; return pre ? pre.shapes.map(sh => ({ path: sh.path, m: M.unitToFrame(x.transform), set: p => { sh.path = p; }, mirror: x.mirror })) : []; }
    return [];
  }
  let visuals = [];
  function drawOverlay() {
    overlay.destroyChildren(); visuals = [];
    const F = T().frame, k = scaleNow(), x = selected();
    if (S.pen) { drawPen(); layer.batchDraw(); return; }
    if (!x) { layer.batchDraw(); return; }
    // A mirrored element: its reflection's box, dashed, so the other side is visible while you work on this one.
    if (S.sel.kind === 'element' && x.mirror) {
      const mm = M.mul(M.mirrorMatrix(F.axisX), M.unitToFrame(x.transform));
      overlay.add(new Konva.Line({ points: [[0, 0], [1, 0], [1, 1], [0, 1]].flatMap(([u, v]) => M.apply(mm, u, v)), closed: true, stroke: MIRROR, strokeWidth: 1, dash: [5, 4], strokeScaleEnabled: false, listening: false }));
    }
    // A region's mask outline (and its reflection) whenever the region is selected.
    if (S.sel.kind === 'region' && x.mask.type === 'path') {
      overlay.add(new Konva.Path({ data: M.pathToSvg(x.mask.path), fill: 'rgba(74,163,255,.12)', stroke: ACCENT, strokeWidth: 1.5, strokeScaleEnabled: false, listening: false }));
      if (x.mirror) overlay.add(new Konva.Path({ data: M.pathToSvg(M.mirrorPath(x.mask.path, F.axisX)), fill: 'rgba(255,184,74,.08)', stroke: MIRROR, strokeWidth: 1, dash: [5, 4], strokeScaleEnabled: false, listening: false }));
    }
    if (!S.editPoints) { layer.batchDraw(); return; }
    editables().forEach((ed, k2) => visuals.push(drawEditable(ed, k2, k)));
    layer.batchDraw();
  }
  function drawEditable(ed, kIndex, k) {
    const F = T().frame, inv = M.invert(ed.m), r = 5.5 * HS / k, rh = 4 * HS / k;
    const V = { outline: null, ghost: null, nodes: [], handles: [], lines: [] };
    V.outline = new Konva.Path({ data: M.pathToSvg(ed.path, ed.m), stroke: ACCENT, strokeWidth: 1.5, hitStrokeWidth: 14 * HS, strokeScaleEnabled: false });
    V.outline.on('dblclick dbltap', () => {
      const p = view.getRelativePointerPosition(), [lx, ly] = M.apply(inv, p.x, p.y), near = M.nearestOnPath(ed.path, lx, ly);
      ed.set(M.insertNode(ed.path, near.i, near.t)); S.pick = { k: kIndex, i: near.i + 1 }; finishPointEdit();
    });
    overlay.add(V.outline);
    if (ed.mirror) { V.ghost = new Konva.Path({ data: M.pathToSvg(ed.path, M.mul(M.mirrorMatrix(F.axisX), ed.m)), stroke: MIRROR, strokeWidth: 1, dash: [5, 4], strokeScaleEnabled: false, listening: false }); overlay.add(V.ghost); }
    const refresh = () => {
      V.outline.data(M.pathToSvg(ed.path, ed.m)); if (V.ghost) V.ghost.data(M.pathToSvg(ed.path, M.mul(M.mirrorMatrix(F.axisX), ed.m)));
      ed.path.nodes.forEach((n, i) => {
        const [x, y] = M.apply(ed.m, n.x, n.y); V.nodes[i].position({ x, y });
        for (const side of ['i', 'o']) {
          const hnd = V.handles[i][side], ln = V.lines[i][side];
          if (!hnd) continue;
          const [hx, hy] = M.apply(ed.m, n[side + 'x'], n[side + 'y']); hnd.position({ x: hx, y: hy }); ln.points([x, y, hx, hy]);
        }
      });
      requestRender(); layer.batchDraw();
    };
    ed.path.nodes.forEach((n, i) => {
      V.handles[i] = {}; V.lines[i] = {};
      const [x, y] = M.apply(ed.m, n.x, n.y);
      for (const side of ['i', 'o']) {
        if (!M[side === 'i' ? 'hasIn' : 'hasOut'](n)) continue;
        const [hx, hy] = M.apply(ed.m, n[side + 'x'], n[side + 'y']);
        const ln = new Konva.Line({ points: [x, y, hx, hy], stroke: ACCENT, strokeWidth: 1, strokeScaleEnabled: false, listening: false });
        const hnd = new Konva.Circle({ x: hx, y: hy, radius: rh, fill: ACCENT, stroke: '#fff', strokeWidth: 1, strokeScaleEnabled: false, draggable: true });
        hnd.on('dragmove', ev => {
          const [lx, ly] = M.apply(inv, hnd.x(), hnd.y()), node = ed.path.nodes[i], other = side === 'i' ? 'o' : 'i';
          node[side + 'x'] = M.round(lx, 6); node[side + 'y'] = M.round(ly, 6);
          // Keep the pair in line (a smooth curve through the point) unless Alt breaks it.
          if (!ev.evt.altKey && isFinite(node[other + 'x'])) {
            const dx = node.x - lx, dy = node.y - ly, L = Math.hypot(dx, dy) || 1, keep = Math.hypot(node[other + 'x'] - node.x, node[other + 'y'] - node.y);
            node[other + 'x'] = M.round(node.x + dx / L * keep, 6); node[other + 'y'] = M.round(node.y + dy / L * keep, 6);
          }
          refresh();
        });
        hnd.on('dragend', finishPointEdit);
        overlay.add(ln, hnd); V.handles[i][side] = hnd; V.lines[i][side] = ln;
      }
      const picked = S.pick?.k === kIndex && S.pick.i === i;
      const c = new Konva.Rect({ x, y, width: 2 * r, height: 2 * r, offsetX: r, offsetY: r, fill: picked ? ACCENT : '#fff', stroke: ACCENT, strokeWidth: 1.5, strokeScaleEnabled: false, draggable: true,
        cornerRadius: M.hasIn(n) || M.hasOut(n) ? r : 0 });
      c.on('mousedown touchstart', ev => { ev.cancelBubble = true; S.pick = { k: kIndex, i }; c.fill(ACCENT); modeTip(); });
      c.on('dragmove', ev => {
        const [fx, fy] = snapPoint(c.x(), c.y(), ev.evt); c.position({ x: fx, y: fy });
        const [lx, ly] = M.apply(inv, fx, fy), node = ed.path.nodes[i], dx = lx - node.x, dy = ly - node.y;
        node.x = M.round(lx, 6); node.y = M.round(ly, 6);
        if (M.hasIn(node)) { node.ix = M.round(node.ix + dx, 6); node.iy = M.round(node.iy + dy, 6); }
        if (M.hasOut(node)) { node.ox = M.round(node.ox + dx, 6); node.oy = M.round(node.oy + dy, 6); }
        refresh();
      });
      c.on('dragend', () => { clearSnapLines(); finishPointEdit(); });
      c.on('dblclick dbltap', ev => { ev.cancelBubble = true; ed.set(M.toggleCurve(ed.path, i)); finishPointEdit(); });
      overlay.add(c); V.nodes[i] = c;
    });
    return V;
  }
  // After points change: a shape's box is refitted to its points (nothing moves on screen), then everything redraws.
  function finishPointEdit() {
    const x = selected();
    if (S.sel?.kind === 'element' && x.type === 'shape') Object.assign(x, M.refitShape(x));
    syncProxies(); drawOverlay(); requestRender(); renderProps(); commit();
  }
  function deletePickedPoint() {
    const eds = editables(), ed = S.pick && eds[S.pick.k];
    if (!ed) return false;
    const before = ed.path.nodes.length, next = M.removeNode(ed.path, S.pick.i);
    if (next.nodes.length === before) { msg('A closed path needs at least three points.', 'bad'); return true; }
    ed.set(next); S.pick = null; finishPointEdit(); return true;
  }

  // ---------------------------------------------------------------- pen tool
  function setPen(on) {
    S.pen = on ? { nodes: [], drag: null } : null;
    $('pen').setAttribute('aria-pressed', on);
    if (on) { S.editPoints = false; }
    proxyStates(); drawOverlay(); modeTip();
  }
  // The bar above the canvas while drawing or editing points: what to do, and buttons for what keys do on a desktop.
  function modeTip() {
    const tip = $('modeTip'), b = (text, fn) => h('button', { onclick: fn }, text);
    if (S.pen) tip.replaceChildren(h('span', {}, TOUCH ? 'Pen: tap for corners, drag for curves, tap the first point to close.'
      : 'Pen: click for corners, drag for curves. Click the first point or press Enter to close; Esc cancels.'),
      b('Undo point', () => { if (S.pen.nodes.length) { S.pen.nodes.pop(); drawOverlay(); } }), b('Close shape', penFinish), b('Cancel', () => setPen(false)));
    else if (S.editPoints) tip.replaceChildren(h('span', {}, S.pick ? 'Point picked.' : (TOUCH ? 'Drag points; double-tap the outline to add one.' : 'Editing points.')),
      b('Delete point', () => { if (!deletePickedPoint()) msg('Pick a point first.', 'bad'); }), b('Done', () => setEditPoints(false)));
    tip.classList.toggle('on', !!(S.pen || S.editPoints));
  }
  let penHover = null;
  function penDown(evt) {
    const P = S.pen, p = view.getRelativePointerPosition(), [x, y] = snapPoint(p.x, p.y, evt), k = scaleNow();
    if (P.nodes.length >= 3 && Math.hypot(x - P.nodes[0].x, y - P.nodes[0].y) < 9 * HS / k) { penFinish(); return; }
    P.nodes.push({ x: M.round(x, 2), y: M.round(y, 2) }); P.drag = P.nodes.length - 1; drawOverlay();
  }
  function penMove() {
    const P = S.pen, p = view.getRelativePointerPosition(); penHover = p;
    if (P.drag !== null) {
      const n = P.nodes[P.drag];
      if (Math.hypot(p.x - n.x, p.y - n.y) > 3 / scaleNow()) { n.ox = M.round(p.x, 2); n.oy = M.round(p.y, 2); n.ix = M.round(2 * n.x - p.x, 2); n.iy = M.round(2 * n.y - p.y, 2); }
    }
    drawOverlay();
  }
  function drawPen() {
    const P = S.pen, k = scaleNow();
    if (!P.nodes.length) return;
    const path = { closed: false, nodes: P.nodes };
    overlay.add(new Konva.Path({ data: M.pathToSvg(path), stroke: ACCENT, strokeWidth: 1.5, strokeScaleEnabled: false, listening: false, fill: P.nodes.length > 2 ? 'rgba(74,163,255,.15)' : undefined }));
    const last = P.nodes[P.nodes.length - 1];
    if (penHover && P.drag === null) overlay.add(new Konva.Line({ points: [last.x, last.y, penHover.x, penHover.y], stroke: ACCENT, dash: [4, 4], strokeWidth: 1, strokeScaleEnabled: false, listening: false }));
    P.nodes.forEach((n, i) => overlay.add(new Konva.Circle({ x: n.x, y: n.y, radius: (i === 0 ? 6 : 4) * HS / k, fill: i === 0 ? ACCENT : '#fff', stroke: ACCENT, strokeWidth: 1, strokeScaleEnabled: false, listening: false })));
  }
  function penFinish() {
    const P = S.pen;
    if (!P || P.nodes.length < 3) { msg('A shape needs at least three points.', 'bad'); return; }
    const { transform, path } = M.pathToElementBox({ closed: true, nodes: P.nodes });
    const id = M.uid('shape', M.allIds(T())), slot = T().slots.find(s => s.id === 'stripe')?.id ?? T().slots[0].id;
    T().elements.push({ id, name: 'Shape', type: 'shape', path, slot, clip: null, mirror: false, transform });
    setPen(false); select('element', id); commit();
  }

  stage.on('mousedown touchstart', e => {
    if (spaceDown || pinch || e.evt.touches?.length > 1) return;
    if (S.pen) { penDown(e.evt); return; }
    const t = e.target;
    if (t === stage || t === board) { S.pick = null; select(null); }
  });
  stage.on('mouseup touchend', () => { if (S.pen) { S.pen.drag = null; drawOverlay(); } });

  // ---------------------------------------------------------------- selection
  function select(kind, id) {
    S.sel = kind ? { kind, id } : null;
    S.pick = null;
    if (!kind) S.editPoints = false;
    else if (!editables().length) S.editPoints = false;
    proxyStates(); drawOverlay(); renderLists(); renderProps(); renderPresets(); modeTip();
  }
  function setEditPoints(on) {
    if (on && !editables().length) { msg('This selection has no points to edit.', 'bad'); return; }
    S.editPoints = on; S.pick = null; proxyStates(); drawOverlay(); renderProps(); modeTip();
  }

  // ---------------------------------------------------------------- element operations
  function viewCenter() { const inv = view.getAbsoluteTransform().copy().invert(), c = inv.point({ x: stage.width() / 2, y: stage.height() / 2 }); return [M.round(c.x), M.round(c.y)]; }
  const slotOr = (...ids) => ids.find(i => T().slots.some(s => s.id === i)) ?? T().slots[0].id;
  function addElement(e) { T().elements.push(e); select('element', e.id); commit(); requestRender(); }
  function addPattern(presetId) {
    const pre = T().patterns[presetId]; if (!pre) return;
    const [x, y] = viewCenter(), fallbacks = ['stripe', 'stripeMid', 'collar', 'number'];
    addElement({ id: M.uid('pattern', M.allIds(T())), name: pre.name, type: 'pattern', pattern: presetId,
      channels: Object.fromEntries(pre.channels.map((c, i) => [c, slotOr(fallbacks[i] ?? fallbacks[0])])), clip: null, mirror: false,
      transform: { x, y, width: 240, height: 60, rotation: 0, flipX: false } });
  }
  function addNumber() {
    const [x, y] = viewCenter();
    addElement({ id: M.uid('number', M.allIds(T())), name: 'Number anchor', type: 'number', font: T().fonts[0].id, fill: slotOr('number'),
      outlines: [{ slot: slotOr('numberOutline'), width: 6 }], join: 'miter', tracking: 0.02, clip: null, mirror: false,
      transform: { x, y, width: 200, height: 150, rotation: 0, flipX: false } });
  }
  // A shape from the library, sized for the frame, in the middle of the view.
  function addShape(key) {
    const s = M.SHAPES[key]; if (!s) return;
    const [x, y] = viewCenter(), [w, hh] = s.size ?? [160, 160];
    addElement({ id: M.uid('shape', M.allIds(T())), name: s.name, type: 'shape', path: M.clone(s.path),
      slot: s.stroke ? 'none' : slotOr('stripe', 'collar'), strokes: s.stroke ? [{ color: slotOr('stripe', 'collar'), width: 6, align: 'center' }] : [],
      clip: null, mirror: false, transform: { x, y, width: w, height: hh, rotation: 0, flipX: false } });
  }
  function addLogo() {
    const [x, y] = viewCenter();
    addElement({ id: M.uid('logo', M.allIds(T())), name: 'Logo anchor', type: 'logo', clip: null, mirror: false, transform: { x, y, width: 80, height: 80, rotation: 0, flipX: false } });
  }
  const readFile = (file, as) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; as === 'text' ? r.readAsText(file) : r.readAsDataURL(file); });
  const imageSize = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res([i.naturalWidth, i.naturalHeight]); i.onerror = rej; i.src = src; });
  async function importImage(file) {
    const src = await readFile(file), [w, hh] = await imageSize(src), k = Math.min(1, 300 / Math.max(w, hh)), [x, y] = viewCenter();
    const e = { id: M.uid('image', M.allIds(T())), name: file.name.replace(/\.[^.]+$/, '').slice(0, 40), type: 'image', src, tint: null, clip: null, mirror: false,
      transform: { x, y, width: M.round(w * k), height: M.round(hh * k), rotation: 0, flipX: false } };
    T().elements.push(e); await reloadAssets(); select('element', e.id); commit(); requestRender();
  }
  function addRegion() {
    const slotId = M.uid('region', T().slots.map(s => s.id)); const id = M.uid('region', M.allIds(T()));
    T().slots.push({ id: slotId, label: 'Region color', color: '#3a7bd5' });
    S.d.colors[slotId] = '#3a7bd5';
    const [x, y] = viewCenter();
    T().regions.push({ id, name: 'New region', slot: slotId, mirror: false, mask: { type: 'path', path: M.rectPath(x - 80, y - 80, x + 80, y + 80) } });
    select('region', id); setEditPoints(true); commit(); requestRender(); renderSlots();
  }
  function deleteSelected() {
    if (!S.sel) return;
    for (const g of T().styles ?? []) for (const c of g.choices) c.items = (c.items ?? []).filter(i => i !== S.sel.id);
    if (S.sel.kind === 'element') T().elements = T().elements.filter(e => e.id !== S.sel.id);
    else {
      if (T().regions.length <= 1) { msg('A template needs at least one region.', 'bad'); return; }
      const used = T().elements.filter(e => e.clip === S.sel.id);
      for (const e of used) e.clip = null;
      T().regions = T().regions.filter(r => r.id !== S.sel.id);
    }
    select(null); requestRender(); commit();
  }
  function duplicateSelected() {
    if (S.sel?.kind === 'region') {
      const i = T().regions.findIndex(r => r.id === S.sel.id), copy = M.clone(T().regions[i]);
      copy.id = M.uid(copy.id.replace(/-\d+$/, ''), M.allIds(T())); copy.name = (copy.name || copy.id) + ' copy';
      T().regions.splice(i + 1, 0, copy);
      const st = M.styleOf(T(), S.sel.id); if (st) st.choice.items.push(copy.id);
      S.sel = { kind: 'region', id: copy.id }; refreshAll(); commit(); return;
    }
    if (S.sel?.kind !== 'element') return;
    const before = new Set(T().elements.map(e => e.id)), st = M.styleOf(T(), S.sel.id);
    S.t = M.duplicateElement(T(), S.sel.id);
    const id = T().elements.find(e => !before.has(e.id)).id;
    if (st) M.styleOf(T(), S.sel.id).choice.items.push(id);
    S.sel = { kind: 'element', id }; refreshAll(); commit();
  }
  function move(kind, id, delta) {
    if (kind === 'element') T().elements = M.reorder(T().elements, id, delta); else T().regions = M.reorder(T().regions, id, delta);
    syncProxies(); renderLists(); requestRender(); commit();
  }

  // ---------------------------------------------------------------- panels
  function renderLists() {
    const styled = M.styleHidden(T(), S.d);
    const row = (kind, x, label) => {
      const vis = x.visible !== false, st = M.styleOf(T(), x.id), off = styled.has(x.id);
      if (st) label += ' · ' + st.choice.name;
      return h('li', { class: (isSel(kind, x.id) ? 'on' : '') + (off ? ' styled-off' : ''), title: off ? 'Drawn only with ' + st.group.label + ': ' + st.choice.name + ' (click to show it)' : '',
        onclick: ev => {
          // An item another style choice is showing instead: pick its choice, so it is on the canvas to edit.
          if (off) { S.d.styles[st.group.id] = st.choice.id; syncProxies(); renderDesign(); renderStyles(); requestRender(); commit(); }
          select(kind, x.id); if (narrow() && !ev.target.closest('button')) setTab('props');
        } },
        h('button', { title: vis ? 'Hide' : 'Show', class: vis ? '' : 'off', onclick: ev => { ev.stopPropagation(); x.visible = !vis; syncProxies(); renderLists(); requestRender(); commit(); } }, '👁'),
        h('button', { title: x.locked ? 'Unlock' : 'Lock', class: x.locked ? '' : 'off', onclick: ev => { ev.stopPropagation(); x.locked = !x.locked; syncProxies(); renderLists(); commit(); } }, x.locked ? '🔒' : '🔓'),
        h('span', { class: 'nm', title: x.id }, x.name || x.id, h('span', { class: 'ty' }, label)),
        h('span', { class: 'mv' },
          h('button', { title: 'Up (draw later)', onclick: ev => { ev.stopPropagation(); move(kind, x.id, 1); } }, '▲'),
          h('button', { title: 'Down (draw earlier)', onclick: ev => { ev.stopPropagation(); move(kind, x.id, -1); } }, '▼')));
    };
    $('elementList').replaceChildren(...T().elements.slice().reverse().map(e => row('element', e, e.type + (e.mirror ? ' ⇋' : ''))));
    $('regionList').replaceChildren(...T().regions.slice().reverse().map(r => row('region', r, r.mask.type + (r.mirror ? ' ⇋' : ''))));
    $('artList').replaceChildren(...T().art.map(a => h('div', { class: 'art' },
      h('label', { class: 'chk', title: 'Show this layer in the studio (view only, not saved)' }, h('input', { type: 'checkbox', checked: !S.hideArt.has(a.id), onchange: ev => { ev.target.checked ? S.hideArt.delete(a.id) : S.hideArt.add(a.id); requestRender(); } }), a.id),
      a.role === 'silhouette' ? h('span', { class: 'muted' }, 'cuts all') : h('select', { title: 'Blend', onchange: ev => { a.blend = ev.target.value; requestRender(); commit(); } },
        ...M.BLENDS.map(b => h('option', { value: b, selected: (a.blend ?? 'source-over') === b }, b))),
      a.role === 'silhouette' ? h('span') : h('input', { type: 'range', min: 0, max: 1, step: .05, value: a.opacity ?? 1, title: 'Opacity', style: 'width:50px',
        oninput: ev => { a.opacity = +ev.target.value; requestRender(); }, onchange: commit }),
      h('label', { class: 'btn', title: 'Replace with a PNG on the same frame' }, '⇪', h('input', { type: 'file', accept: 'image/png,image/webp', onchange: async ev => {
        const f = ev.target.files[0]; if (!f) return; a.src = await readFile(f); await reloadAssets(); requestRender(); commit(); msg('Replaced ' + a.id + ' with ' + f.name + '.', 'good'); } })))));
  }

  function renderSlots() {
    $('slotList').replaceChildren(...T().slots.map(s => {
      const used = T().regions.some(r => r.slot === s.id) || T().elements.some(e => e.fill === s.id || e.slot === s.id || e.tint === s.id ||
        Object.values(e.channels ?? {}).includes(s.id) || (e.outlines ?? []).some(o => o.slot === s.id)) ||
        [...T().regions, ...T().elements].some(x => (x.strokes ?? []).some(k => k.color === s.id));
      const off = S.d.colors[s.id] === 'none';
      return h('div', { class: 'slot' },
        h('input', { type: 'color', value: off ? s.color : S.d.colors[s.id], disabled: off, title: 'Preview color (the design)', oninput: ev => { S.d.colors[s.id] = ev.target.value; requestRender(); }, onchange: commit }),
        h('div', {}, h('input', { type: 'text', value: s.label, onchange: ev => { s.label = ev.target.value.slice(0, 40); commit(); renderProps(); } }),
          h('code', {}, s.id), ' ',
          h('label', { class: 'chk', style: 'display:inline-flex', title: 'A design may leave this slot empty (whatever uses it is not drawn)' },
            h('input', { type: 'checkbox', checked: !!s.optional, onchange: ev => { s.optional = ev.target.checked || undefined; if (!s.optional && off) S.d.colors[s.id] = s.color; renderSlots(); requestRender(); commit(); } }), 'can be none'),
          s.optional ? h('label', { class: 'chk', style: 'display:inline-flex;margin-left:6px', title: 'Preview with this slot empty' },
            h('input', { type: 'checkbox', checked: off, onchange: ev => { S.d.colors[s.id] = ev.target.checked ? 'none' : s.color; renderSlots(); requestRender(); commit(); } }), 'off') : null),
        h('button', { title: used ? 'In use' : 'Delete slot', disabled: used, onclick: () => { T().slots = T().slots.filter(x => x !== s); delete S.d.colors[s.id]; renderSlots(); commit(); } }, '×'));
    }));
    $('previewNumber').value = S.d.number;
    $('slotsToDefaults').hidden = isTeam();
    $('slotsTitle').textContent = isTeam() ? 'Team colors' : 'Color slots';
  }

  // Style groups: sets of alternatives (collar styles) a design picks one of.
  function renderStyles() {
    const groups = T().styles ?? [];
    $('styleList').replaceChildren(...groups.map(g => h('div', { class: 'style' },
      h('div', { class: 'srow' }, h('input', { type: 'text', value: g.label ?? g.id, title: 'Group name', onchange: ev => { g.label = ev.target.value.slice(0, 40) || g.id; renderDesign(); renderLists(); commit(); } }),
        h('button', { title: 'Add a choice', onclick: () => { const id = M.uid('choice', g.choices.map(c => c.id)); g.choices.push({ id, name: 'New choice', items: [] }); renderStyles(); renderDesign(); commit(); } }, '+ Choice'),
        h('button', { title: 'Delete the group (its items are then always drawn)', onclick: () => { T().styles = groups.filter(x => x !== g); if (!T().styles.length) delete T().styles; delete S.d.styles[g.id]; refreshAll(); commit(); } }, '×')),
      ...g.choices.map(c => {
        const on = M.normalizeDesign(S.d, T()).styles[g.id] === c.id;
        return h('div', { class: 'srow choice' },
          h('button', { class: on ? 'on' : '', title: 'Show this choice', 'aria-pressed': on, onclick: () => { S.d.styles[g.id] = c.id; refreshAll(); commit(); } }, on ? '●' : '○'),
          h('input', { type: 'text', value: c.name ?? c.id, onchange: ev => { c.name = ev.target.value.slice(0, 40) || c.id; renderDesign(); renderLists(); commit(); } }),
          h('span', { class: 'muted', title: (c.items ?? []).join(', ') }, (c.items ?? []).length + ' items'),
          h('button', { title: 'Delete this choice', disabled: g.choices.length < 2, onclick: () => { g.choices = g.choices.filter(x => x !== c); if (S.d.styles[g.id] === c.id) delete S.d.styles[g.id]; refreshAll(); commit(); } }, '×'));
      }))));
  }
  $('addStyle').onclick = () => {
    const id = M.uid('style', (T().styles ?? []).map(g => g.id));
    (T().styles ??= []).push({ id, label: 'New style', choices: [{ id: 'a', name: 'Option A', items: [] }, { id: 'b', name: 'Option B', items: [] }] });
    renderStyles(); renderDesign(); commit(); msg('Added a style group. Put items in a choice from their properties (Style).', 'good');
  };

  // The design: the picks a player makes (style choices, number fonts, pattern presets, what shows). In a team's
  // jersey these are the team's.
  function renderDesign() {
    const d = S.d, kids = [];
    const pick = (label, value, options, set) => h('label', { class: 'f' }, h('span', {}, label),
      h('select', { onchange: ev => { set(ev.target.value); syncProxies(); renderLists(); renderStyles(); renderPresets(); requestRender(); commit(); } },
        ...options.map(([v, l]) => h('option', { value: v, selected: v === value }, l))));
    for (const g of T().styles ?? []) kids.push(pick(g.label ?? g.id, M.normalizeDesign(d, T()).styles[g.id], g.choices.map(c => [c.id, c.name ?? c.id]), v => { d.styles[g.id] = v; }));
    for (const e of T().elements) {
      if (e.type === 'number') kids.push(pick((e.name || e.id) + ' font', d.fonts[e.id] ?? '', [['', 'Template: ' + (T().fonts.find(f => f.id === e.font)?.label ?? e.font)], ...T().fonts.map(f => [f.id, f.label ?? f.family])],
        v => { if (v) d.fonts[e.id] = v; else delete d.fonts[e.id]; reloadAssets().then(requestRender); }));
      if (e.type === 'pattern') kids.push(pick((e.name || e.id) + ' preset', M.patternOf(T(), d, e), Object.entries(T().patterns).map(([id, p]) => [id, p.name]), v => { if (v === e.pattern) delete d.patterns[e.id]; else d.patterns[e.id] = v; }));
    }
    const opt = T().elements.filter(e => e.optional);
    $('designList').replaceChildren(h('div', { class: 'grid2' }, ...kids), ...opt.map(e => h('label', { class: 'chk' },
      h('input', { type: 'checkbox', checked: !d.hidden.includes(e.id), onchange: ev => { d.hidden = ev.target.checked ? d.hidden.filter(i => i !== e.id) : [...d.hidden, e.id]; syncProxies(); requestRender(); commit(); } }), 'Show ' + (e.name || e.id))));
    $('designTitle').textContent = isTeam() ? 'Team design' : 'Preview design';
  }

  // Which jersey is open, and what that means.
  function renderJersey() {
    const sel = $('doc'), edited = d => hasTeamEdits(d) ? ' •' : '';
    sel.replaceChildren(h('option', { value: 'base', selected: !isTeam() }, 'Base template (all teams)'),
      ...S.clubs.map(c => h('optgroup', { label: c.name }, ...Object.keys(c.sets).map(set => { const d = c.id + ':' + set;
        return h('option', { value: d, selected: S.doc === d }, c.abbr + ' ' + set + edited(d)); }))));
    document.body.classList.toggle('team', isTeam());
    $('docTag').textContent = isTeam() ? 'team only' : 'developer only';
    const box = $('jerseyInfo');
    if (!isTeam()) {
      box.replaceChildren(h('p', { class: 'muted' }, 'The base template. Every team\'s jersey draws from it, so a change here reaches every team, except where a team has changed the same thing itself.'),
        h('div', { class: 'btnrow' }, h('button', { onclick: exportTeams }, 'Export edited teams')));
      return;
    }
    const kept = (() => { try { return JSON.parse(localStorage.getItem(TEAM_STORE(S.doc))); } catch { return null; } })();
    const n = M.changeCount(kept?.changes), def = teamDefault(S.doc);
    box.replaceChildren(...[h('p', {}, h('b', {}, teamLabel(S.doc))),
      h('p', { class: 'muted' }, 'Changes here are this team\'s only: ' + (n ? n + ' template change' + (n > 1 ? 's' : '') + ' from the base' : 'no template changes from the base yet') +
        (kept ? ', and its own colors and picks.' : '. Colors and picks start as the game draws this team today.')),
      def?.notDrawn?.length ? h('p', { class: 'muted' }, 'Not in the template yet: ' + def.notDrawn.join(', ') + '.') : null,
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn', href: 'designer.html?club=' + encodeURIComponent(S.doc.split(':')[0]) + '&set=' + encodeURIComponent(S.doc.split(':')[1]) }, 'Preview →'),
        h('button', { onclick: exportTeams }, 'Export edited teams'))].filter(Boolean));
  }
  // Every team with edits, as one file.
  function exportTeams() {
    const teams = [];
    for (const c of S.clubs) for (const set of Object.keys(c.sets)) {
      const doc = c.id + ':' + set; let kept = null; try { kept = JSON.parse(localStorage.getItem(TEAM_STORE(doc))); } catch { kept = null; }
      if (kept) teams.push({ kind: M.CLUB_KIND, version: 1, template: T().id, club: c.id, set, changes: kept.changes, design: kept.design });
    }
    if (!teams.length) { msg('No team has edits yet. Pick a team from the Jersey menu to edit its jersey.', 'bad'); return; }
    UiDialog.json({ title: teams.length + ' edited team jersey' + (teams.length > 1 ? 's' : ''), name: 'team-jerseys.json', data: { kind: M.CLUB_KIND + 's', version: 1, teams } });
  }

  function renderPresets() {
    const cur = selected();
    $('presetList').replaceChildren(...Object.entries(T().patterns).map(([id, p]) => {
      const c = h('canvas', { width: 160, height: 60 }), x = c.getContext('2d');
      x.fillStyle = '#5a5f66'; x.fillRect(0, 0, 160, 60);
      const m = M.compose(M.translate(10, 10), M.scale(140, 40)), colors = ['#f5f5f2', '#111111', '#c9a227', '#3a7bd5'];
      for (const sh of p.shapes) { x.fillStyle = colors[p.channels.indexOf(sh.channel)] ?? '#fff'; x.fill(R.toPath2D(sh.path, m)); }
      return h('div', { class: 'preset', title: id + ' · channels ' + p.channels.join(', '), onclick: () => addPattern(id), style: cur?.pattern === id ? 'border-color:' + ACCENT : '' }, c, h('span', {}, p.name));
    }));
  }

  // Inputs: 'input' updates the picture live, 'change' records the step in history.
  const num = (label, get, set, step = 1) => h('label', { class: 'f' }, h('span', {}, label),
    h('input', { type: 'number', step, value: M.round(get(), 2), 'data-live': label, oninput: ev => { const v = parseFloat(ev.target.value); if (Number.isFinite(v)) { set(v); afterEdit(); } }, onchange: commit }));
  const sel = (label, value, options, set) => h('label', { class: 'f' }, h('span', {}, label),
    h('select', { onchange: ev => { set(ev.target.value); afterEdit(true); commit(); } }, ...options.map(([v, l]) => h('option', { value: v, selected: v === value }, l))));
  const chk = (label, value, set) => h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: !!value, onchange: ev => { set(ev.target.checked); afterEdit(true); commit(); } }), label);
  const txt = (label, value, set) => h('label', { class: 'f' }, h('span', {}, label), h('input', { type: 'text', value, onchange: ev => { set(ev.target.value); afterEdit(true); commit(); } }));
  // A color: a slot (the design colors it) or a fixed color, or none where that is allowed.
  const colorRef = (label, value, allowNone, set) => {
    const fixed = M.isHex(value);
    const pickr = h('input', { type: 'color', value: fixed ? value : '#888888', style: fixed ? '' : 'display:none', title: 'Fixed color',
      oninput: ev => { set(ev.target.value); afterEdit(); }, onchange: commit });
    const s = h('select', { onchange: ev => { const v = ev.target.value; if (v === '#fixed') { set(pickr.value); pickr.style.display = ''; } else { set(v); pickr.style.display = 'none'; } afterEdit(true); renderSlots(); commit(); } },
      ...[...(allowNone ? [['none', '— none —']] : []), ...T().slots.map(s => [s.id, s.label]), ['#fixed', 'Fixed color…']].map(([v, l]) => h('option', { value: v, selected: fixed ? v === '#fixed' : v === (value ?? 'none') }, l)));
    return h('label', { class: 'f' }, h('span', {}, label), h('span', { class: 'cref' }, s, pickr));
  };
  // Outlines and trim along an edge (a path region's or a shape's).
  function strokesEditor(x) {
    const list = x.strokes ?? [];
    return [h('h2', { style: 'margin-top:10px' }, 'Outlines and trim', h('span', { class: 'tools' }, h('button', { onclick: () => {
        (x.strokes ??= []).push({ color: slotOr('stripe', 'collar'), width: 4, align: x.path && !x.path.closed ? 'center' : 'inside' }); afterEdit(true); renderProps(); commit(); } }, '+ Stroke'))),
      ...list.map((k, i) => h('div', { class: 'grid2 strokeRow' },
        colorRef('Color', k.color, false, v => { k.color = v; }),
        sel('Where', k.align ?? 'center', [['inside', 'Inside (trim)'], ['center', 'On the edge'], ['outside', 'Outside']], v => { k.align = v; }),
        num('Width', () => k.width, v => { k.width = Math.max(0, v); }, .5),
        h('label', { class: 'f' }, h('span', {}, 'Opacity'), h('input', { type: 'range', min: 0, max: 1, step: .05, value: k.opacity ?? 1, oninput: ev => { k.opacity = +ev.target.value; requestRender(); }, onchange: commit })),
        chk('Dashed', !!k.dash, v => { if (v) k.dash = [8, 6]; else delete k.dash; }),
        h('button', { onclick: () => { list.splice(i, 1); if (!list.length) delete x.strokes; afterEdit(true); renderProps(); commit(); } }, 'Remove stroke'))),
      list.length ? h('p', { class: 'muted' }, 'Inside bands stack inward from the edge, outside bands outward; the first band is at the edge. A mirrored item\'s seam on the axis is not stroked.') : null];
  }
  const blendSel = x => sel('Blend', x.blend ?? 'source-over', M.BLENDS.map(b => [b, b === 'source-over' ? 'normal' : b]), v => { if (v === 'source-over') delete x.blend; else x.blend = v; });
  const opacityIn = x => h('label', { class: 'f' }, h('span', {}, 'Opacity'), h('input', { type: 'range', min: 0, max: 1, step: .05, value: x.opacity ?? 1, oninput: ev => { x.opacity = +ev.target.value; requestRender(); }, onchange: commit }));
  // Which style choice (if any) an item belongs to: it draws only when the design picks that choice.
  function styleAssign(x) {
    const cur = M.styleOf(T(), x.id), opts = [['', '— always drawn —'], ...(T().styles ?? []).flatMap(g => g.choices.map(c => [g.id + '/' + c.id, (g.label ?? g.id) + ': ' + (c.name ?? c.id)]))];
    return sel('Style', cur ? cur.group.id + '/' + cur.choice.id : '', opts, v => {
      for (const g of T().styles ?? []) for (const c of g.choices) c.items = (c.items ?? []).filter(i => i !== x.id);
      if (v) { const [gid, cid] = v.split('/'); T().styles.find(g => g.id === gid).choices.find(c => c.id === cid).items.push(x.id); S.d.styles[gid] = cid; }
      renderStyles(); renderDesign();
    });
  }
  const slotOptions = (none) => [...(none ? [['none', '— none —']] : []), ...T().slots.map(s => [s.id, s.label + ' (' + s.id + ')'])];
  function afterEdit(structural) {
    const x = selected();
    if (S.sel?.kind === 'element' && x) { const p = proxyOf.get(x.id), t = x.transform; p?.setAttrs({ x: t.x, y: t.y, width: t.width, height: t.height, offsetX: t.width / 2, offsetY: t.height / 2, rotation: t.rotation || 0 }); }
    if (structural) { syncProxies(); renderLists(); renderPresets(); }
    drawOverlay(); requestRender();
  }
  function refreshTransformFields() {
    const x = selected(); if (S.sel?.kind !== 'element' || !x) return;
    const map = { X: x.transform.x, Y: x.transform.y, Width: x.transform.width, Height: x.transform.height, Rotation: x.transform.rotation || 0 };
    for (const inp of $('props').querySelectorAll('input[data-live]')) if (inp !== document.activeElement && inp.dataset.live in map) inp.value = M.round(map[inp.dataset.live], 2);
  }

  function renderProps() {
    const P = $('props'), x = selected();
    if (!x) {
      const errs = M.validateTemplate(T());
      P.replaceChildren(h('h2', {}, 'Template'),
        txt('Name', T().name ?? '', v => { T().name = v.slice(0, 60); }),
        h('div', { class: 'grid3', style: 'margin-top:6px' }, h('div', { class: 'f' }, h('span', {}, 'Id'), h('code', {}, T().id)),
          h('div', { class: 'f' }, h('span', {}, 'Frame'), h('code', {}, T().frame.width + '×' + T().frame.height)), h('div', { class: 'f' }, h('span', {}, 'Axis x'), h('code', {}, T().frame.axisX))),
        h('p', { class: 'muted' }, errs.length ? '⚠ ' + errs.join('; ') : '✓ Valid. Select an element or region to edit it, or add one from the toolbar.'));
      return;
    }
    if (S.sel.kind === 'region') {
      P.replaceChildren(h('h2', {}, 'Region'),
        txt('Name', x.name ?? '', v => { x.name = v.slice(0, 40); }),
        h('div', { class: 'grid2', style: 'margin-top:6px' },
          colorRef('Fill', x.slot, true, v => { x.slot = v; }),
          sel('Mask', x.mask.type === 'art' ? 'art:' + x.mask.art : 'path', [['path', 'Editable path'], ...T().art.map(a => ['art:' + a.id, 'Alpha of ' + a.id])], v => {
            if (v === 'path') x.mask = { type: 'path', path: x.mask.path ?? M.rectPath(400, 400, 600, 600) };
            else x.mask = { type: 'art', art: v.slice(4), path: x.mask.path };
          }),
          opacityIn(x), blendSel(x), styleAssign(x)),
        h('div', { class: 'btnrow' }, chk('Mirror across the axis', x.mirror, v => { x.mirror = v; })),
        x.mask.type === 'path' ? h('div', { class: 'btnrow' },
          h('button', { 'aria-pressed': S.editPoints, onclick: () => setEditPoints(!S.editPoints) }, S.editPoints ? 'Done editing points' : 'Edit points (E)'),
          h('span', { class: 'muted' }, x.mask.path.nodes.length + ' points')) : h('p', { class: 'muted' }, 'This region is the art layer\'s alpha: replace the art to reshape it.'),
        ...(x.mask.type === 'path' ? strokesEditor(x) : []),
        h('div', { class: 'btnrow' }, h('button', { onclick: duplicateSelected }, 'Duplicate'), h('button', { onclick: deleteSelected }, 'Delete')),
        h('p', { class: 'muted' }, 'Regions fill in list order, so later regions cover earlier ones. Everything is cut to the silhouette afterwards, so a mask can spill past the garment\'s edge.'));
      return;
    }
    const t = x.transform, kids = [h('h2', {}, x.type === 'number' ? 'Number anchor' : x.type === 'logo' ? 'Logo anchor' : x.type[0].toUpperCase() + x.type.slice(1)),
      txt('Name', x.name ?? '', v => { x.name = v.slice(0, 40); }),
      h('div', { class: 'grid2', style: 'margin-top:6px' },
        num('X', () => t.x, v => { t.x = v; }), num('Y', () => t.y, v => { t.y = v; }),
        num('Width', () => t.width, v => { t.width = Math.max(1, v); }), num('Height', () => t.height, v => { t.height = Math.max(1, v); }),
        num('Rotation', () => t.rotation || 0, v => { t.rotation = v; }, .5),
        opacityIn(x), blendSel(x), styleAssign(x)),
      h('div', { class: 'btnrow' }, chk('Flip', t.flipX, v => { t.flipX = v; }), chk('Mirror copy across axis', x.mirror, v => { x.mirror = v; })),
      h('div', { class: 'grid2', style: 'margin-top:6px' },
        sel('Clip to region', x.clip ?? '', [['', '— none —'], ...T().regions.map(r => [r.id, r.name || r.id])], v => { x.clip = v || null; }),
        chk('Player can hide it', x.optional, v => { x.optional = v; })),
    ];
    if (x.type === 'pattern') {
      const pre = T().patterns[x.pattern];
      kids.push(h('div', { class: 'grid2', style: 'margin-top:6px' },
        sel('Preset', x.pattern, Object.entries(T().patterns).map(([id, p]) => [id, p.name]), v => {
          x.pattern = v; const np = T().patterns[v];
          x.channels = Object.fromEntries(np.channels.map((c, i) => [c, x.channels?.[c] ?? Object.values(x.channels ?? {})[i] ?? T().slots[0].id]));
        }),
        ...(pre?.channels ?? []).map(c => colorRef('Channel ' + c, x.channels?.[c] ?? 'none', true, v => { x.channels[c] = v; }))),
        h('div', { class: 'btnrow' }, h('button', { 'aria-pressed': S.editPoints, onclick: () => setEditPoints(!S.editPoints) }, S.editPoints ? 'Done editing preset' : 'Edit preset points (E)')));
    }
    if (x.type === 'shape') {
      kids.push(h('div', { class: 'grid2', style: 'margin-top:6px' }, colorRef('Fill', x.slot, true, v => { x.slot = v; }),
          sel('Corners', x.join ?? 'round', M.JOINS.map(j => [j, j]), v => { x.join = v; })),
        h('div', { class: 'btnrow' }, chk('Closed (filled)', x.path.closed, v => { x.path.closed = v; })),
        ...strokesEditor(x),
        h('div', { class: 'btnrow' },
          h('button', { 'aria-pressed': S.editPoints, onclick: () => setEditPoints(!S.editPoints) }, S.editPoints ? 'Done editing points' : 'Edit points (E)'),
          h('button', { title: 'Turn this shape into a reusable, recolorable pattern preset', onclick: async () => {
            const name = await UiDialog.ask({ title: 'Save as preset', text: 'A name for the new pattern preset.', input: x.name || 'Custom', ok: 'Save preset' }); if (!name) return;
            const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'preset';
            const id = T().patterns[base] ? M.uid(base, Object.keys(T().patterns)) : base;
            S.t = M.shapeToPreset(T(), x.id, id, name.slice(0, 40)); S.editPoints = false; refreshAll(); commit(); msg('Saved preset ' + name + '.', 'good');
          } }, 'Save as preset')));
    }
    if (x.type === 'number') {
      kids.push(h('div', { class: 'grid2', style: 'margin-top:6px' },
        sel('Font', x.font, T().fonts.map(f => [f.id, f.label ?? f.family]), v => { x.font = v; reloadAssets().then(requestRender); }),
        colorRef('Fill', x.fill, false, v => { x.fill = v; }),
        sel('Corners', x.join ?? 'miter', M.JOINS.map(j => [j, j]), v => { x.join = v; }),
        num('Tracking (em)', () => x.tracking ?? 0, v => { x.tracking = v; }, .01),
        num('Slant (°)', () => x.slant ?? 0, v => { if (v) x.slant = v; else delete x.slant; }, 1)),
        h('div', { class: 'btnrow' }, h('button', { title: 'Add any Google Fonts family as a number font', onclick: addFont }, '+ Font (Google Fonts)')),
        h('h2', { style: 'margin-top:10px' }, 'Outlines', h('span', { class: 'tools' }, h('button', { onclick: () => { x.outlines.push({ slot: slotOr('numberOutline2', 'numberOutline'), width: 5 }); afterEdit(true); renderProps(); commit(); } }, '+ Outline'))),
        ...x.outlines.map((o, i) => h('div', { class: 'grid3' },
          colorRef(i ? 'Outline ' + (i + 1) : 'Inner outline', o.slot, true, v => { o.slot = v; }),
          num('Width ' + (i + 1), () => o.width, v => { o.width = Math.max(0, v); }, .5),
          h('label', { class: 'f' }, h('span', {}, ' '), h('button', { onclick: () => { x.outlines.splice(i, 1); afterEdit(true); renderProps(); commit(); } }, 'Remove')))),
        h('p', { class: 'muted' }, 'The fill and every outline are drawn from the same glyphs at the same positions; the box holds the number with its outlines.'));
    }
    if (x.type === 'image') kids.push(h('div', { class: 'grid2', style: 'margin-top:6px' }, colorRef('Tint (recolor)', x.tint ?? 'none', true, v => { x.tint = v === 'none' ? null : v; })),
      h('p', { class: 'muted' }, 'With a tint, the image\'s alpha is filled with the slot color, so it recolors like everything else.'));
    if (x.type === 'logo') kids.push(h('p', { class: 'muted' }, 'Where a club logo sits. The player designer fills it with the club\'s logo; the studio shows only the box.'));
    kids.push(h('div', { class: 'btnrow' },
      h('button', { onclick: () => { t.x = T().frame.axisX; afterEdit(); renderProps(); commit(); } }, 'Center on axis'),
      h('button', { onclick: duplicateSelected }, 'Duplicate'), h('button', { onclick: deleteSelected }, 'Delete')));
    P.replaceChildren(...kids);
  }

  // A number font from Google Fonts: a family name, with a weight after it if wanted ("Oswald 700").
  async function addFont() {
    const v = await UiDialog.ask({ title: 'Add a number font', text: 'A Google Fonts family, optionally with a weight: "Oswald 700", "Bebas Neue", "Teko 600". It loads from Google Fonts.', input: 'Oswald 700', ok: 'Add font' });
    if (!v) return;
    const m = /^(.*?)(?:\s+(\d{3}))?$/.exec(v.trim()), family = m[1].replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, 40), weight = m[2];
    if (!family) return;
    const id = M.uid(family.toLowerCase().replace(/[^a-z0-9]+/g, '-'), T().fonts.map(f => f.id));
    T().fonts.push({ id, label: family + (weight ? ' ' + weight : '') + ' (Google Fonts)', family, ...(weight ? { weight } : {}), google: family + (weight ? ':wght@' + weight : '') });
    const x = selected(); if (x?.type === 'number') x.font = id;
    await reloadAssets(); afterEdit(true); renderProps(); renderDesign(); commit(); msg('Added ' + family + '. If it does not load, check the name on fonts.google.com.', 'good');
  }

  function refreshAll() { drawGuides(); syncProxies(); renderLists(); renderSlots(); renderStyles(); renderDesign(); renderJersey(); renderPresets(); renderProps(); drawOverlay(); requestRender(); refreshHistoryButtons(); }

  // ---------------------------------------------------------------- toolbar, files and keys
  $('undo').onclick = undo; $('redo').onclick = redo;
  $('addPattern').onclick = () => addPattern(selected()?.pattern ?? (T().patterns['three-stripe'] ? 'three-stripe' : Object.keys(T().patterns)[0]));
  $('pen').onclick = () => setPen(!S.pen);
  $('addShape').onchange = ev => { const k = ev.target.value; ev.target.value = ''; if (k) addShape(k); };
  $('addShape').append(...Object.entries(M.SHAPES).map(([k, x]) => h('option', { value: k }, x.name)));
  $('doc').onchange = ev => openDoc(ev.target.value);
  $('addNumber').onclick = addNumber; $('addLogo').onclick = addLogo; $('addRegion').onclick = addRegion;
  $('importImage').onchange = ev => { const f = ev.target.files[0]; ev.target.value = ''; if (f) importImage(f); };
  $('snap').onclick = () => { S.snap = !S.snap; $('snap').setAttribute('aria-pressed', S.snap); };
  $('fit').onclick = fit;
  $('dup').onclick = duplicateSelected; $('del').onclick = deleteSelected;
  // Narrow screens show one side panel at a time, as tabs under the canvas.
  function setTab(name) {
    document.body.classList.toggle('tab-props', name === 'props');
    $('tabLayers').setAttribute('aria-selected', name !== 'props'); $('tabProps').setAttribute('aria-selected', name === 'props');
  }
  $('tabLayers').onclick = () => setTab('layers'); $('tabProps').onclick = () => setTab('props');
  // Saving shows the JSON with Copy and Download: the artifact viewer blocks downloads, so Copy always works.
  $('save').onclick = async () => {
    const errs = M.validateTemplate(T());
    if (errs.length && !await UiDialog.ask({ title: 'The template has problems', text: errs.join('\n'), ok: 'Save anyway' })) return;
    if (!isTeam()) { UiDialog.json({ title: 'Template', name: T().id + '.template.json', data: T() }); return; }
    const [club, set] = S.doc.split(':');
    UiDialog.json({ title: teamLabel(S.doc) + ' (this team\'s changes and design)', name: club + '-' + set + '.jersey.json',
      data: { kind: M.CLUB_KIND, version: 1, template: T().id, club, set, changes: M.diffTemplate(S.baseT, T()), design: M.normalizeDesign(S.d, T()) } });
  };
  $('saveDesign').onclick = () => UiDialog.json({ title: 'Design (preview colors and number)', name: T().id + '.design.json', data: M.normalizeDesign(S.d, T()) });
  $('loadBtn').onclick = async () => { const text = await UiDialog.paste({ title: 'Load a template or design', file: $('load') }); if (text) loadText(text, 'the pasted JSON'); };
  $('load').onchange = async ev => {
    const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
    try { await loadText(await readFile(f, 'text'), f.name); } catch (e) { msg('Could not read ' + f.name + ': ' + e.message, 'bad'); }
  };
  async function loadText(text, from) {
    try {
      const data = JSON.parse(text);
      // A team's jersey, or a file of them: kept for those teams, and the (first) one opened.
      if (data.kind === M.CLUB_KIND || data.kind === M.CLUB_KIND + 's') {
        const teams = data.kind === M.CLUB_KIND ? [data] : data.teams ?? [];
        const ok = teams.filter(x => teamDefault(x.club + ':' + x.set));
        if (!ok.length) { msg('No team in ' + from + ' matches a club here.', 'bad'); return; }
        for (const x of ok) localStorage.setItem(TEAM_STORE(x.club + ':' + x.set), JSON.stringify({ changes: x.changes ?? {}, design: x.design }));
        const doc = ok[0].club + ':' + ok[0].set;
        await openDoc(doc); msg('Loaded ' + ok.length + ' team jersey' + (ok.length > 1 ? 's' : '') + ' from ' + from + '.', 'good'); return;
      }
      if (data.kind === M.TEMPLATE_KIND) {
        const t = M.upgradeTemplate(data), errs = M.validateTemplate(t);
        if (errs.length) { msg('Not loaded: ' + errs.join('; '), 'bad'); return; }
        S.t = t; S.d = M.normalizeDesign(S.d, t);
      } else if (data.kind === M.DESIGN_KIND) {
        const errs = M.validateDesign(data, T());
        if (errs.length) { msg('Not loaded: ' + errs.join('; '), 'bad'); return; }
        S.d = M.normalizeDesign(data, T());
      } else { msg('Not a uniform template or design.', 'bad'); return; }
      S.sel = null; await reloadAssets(); refreshAll(); fit(); commit(); msg('Loaded ' + from + '.', 'good');
    } catch (e) { msg('Could not read ' + from + ': ' + e.message, 'bad'); }
  }
  $('reset').onclick = async () => {
    if (isTeam()) {
      if (!await UiDialog.ask({ title: 'Reset ' + teamLabel(S.doc) + '?', text: 'Back to the base template and the colors the game gives this team today. Undo can bring your edits back.', ok: 'Reset team' })) return;
      S.t = M.clone(S.baseT); S.d = M.normalizeDesign(teamDefault(S.doc), S.t); S.sel = null;
      await reloadAssets(); refreshAll(); commit(); msg('Reset ' + teamLabel(S.doc) + '.', 'good'); return;
    }
    if (!await UiDialog.ask({ title: 'Reset the template?', text: 'Discard the local copy and reload the template that ships with the lab. Undo can bring your edits back.', ok: 'Reset' })) return;
    S.t = await (await fetch(TEMPLATE_URL, { cache: 'no-store' })).json(); S.d = M.designFromTemplate(S.t); S.sel = null;
    await reloadAssets(); refreshAll(); fit(); commit(); msg('Reloaded ' + TEMPLATE_URL + '.', 'good');
  };
  $('addSlot').onclick = () => { const id = M.uid('color', T().slots.map(s => s.id)); T().slots.push({ id, label: 'New color', color: '#888888' }); S.d.colors[id] = '#888888'; renderSlots(); renderProps(); commit(); };
  $('slotsToDefaults').onclick = () => { for (const s of T().slots) if (M.isHex(S.d.colors[s.id])) s.color = S.d.colors[s.id]; commit(); msg('The preview colors are now the template\'s defaults.', 'good'); };
  $('previewNumber').oninput = ev => { const v = ev.target.value.replace(/\D/g, '').slice(0, 2); if (v) { S.d.number = v; requestRender(); } };
  $('previewNumber').onchange = commit;

  const typing = () => ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName) && document.activeElement.type !== 'checkbox' && document.activeElement.type !== 'range';
  addEventListener('keydown', ev => {
    const mod = ev.ctrlKey || ev.metaKey;
    if (mod && ev.key.toLowerCase() === 's') { ev.preventDefault(); $('save').click(); return; }
    if (typing()) return;
    if (ev.code === 'Space' && !spaceDown) { ev.preventDefault(); setPan(true); return; }
    if (mod && ev.key.toLowerCase() === 'z') { ev.preventDefault(); ev.shiftKey ? redo() : undo(); return; }
    if (mod && ev.key.toLowerCase() === 'y') { ev.preventDefault(); redo(); return; }
    if (mod && ev.key.toLowerCase() === 'd') { ev.preventDefault(); duplicateSelected(); return; }
    if (S.pen) {
      if (ev.key === 'Enter') penFinish();
      else if (ev.key === 'Escape') setPen(false);
      else if (ev.key === 'Backspace' && S.pen.nodes.length) { S.pen.nodes.pop(); drawOverlay(); }
      return;
    }
    if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); if (S.editPoints && S.pick) deletePickedPoint(); else deleteSelected(); return; }
    if (ev.key === 'Escape') { if (S.editPoints) setEditPoints(false); else select(null); return; }
    if (ev.key.toLowerCase() === 'e' && S.sel) { setEditPoints(!S.editPoints); return; }
    if (ev.key.toLowerCase() === 'p') { setPen(true); return; }
    if (ev.key === '0') { fit(); return; }
    const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (arrows[ev.key] && S.sel?.kind === 'element') {
      ev.preventDefault();
      const x = selected(), k = ev.shiftKey ? 10 : 1; if (x.locked) return;
      x.transform.x = M.round(x.transform.x + arrows[ev.key][0] * k, 2); x.transform.y = M.round(x.transform.y + arrows[ev.key][1] * k, 2);
      afterEdit(); refreshTransformFields(); commitSoon();
    }
  });
  addEventListener('keyup', ev => { if (ev.code === 'Space') setPan(false); });

  // ---------------------------------------------------------------- start
  (async () => {
    S.shipped = await (await fetch(TEMPLATE_URL, { cache: 'no-store' })).json();
    S.clubs = (await (await fetch(CLUBS_URL)).json().catch(() => null))?.clubs ?? [];
    const b = readBase(); S.t = b.template; S.d = b.design; S.baseT = M.clone(S.t); S.snapshot = snap();
    // ?team=club-06:home opens a team's jersey; otherwise whatever was open last.
    const want = new URLSearchParams(location.search).get('team') ?? (() => { try { return localStorage.getItem(DOC_STORE); } catch { return null; } })();
    window.studio = { S, commit, select, undo, redo, setEditPoints, setPen, fit, stage, view, renderNow, openDoc, addShape };  // for tests and the console
    if (want && want !== 'base' && teamDefault(want)) { await openDoc(want); return; }
    await reloadAssets();
    refreshAll(); fit();
    msg('Ready. ' + (localStorage.getItem(STORE) ? 'Restored your local copy (Reset reloads the repository template).' : 'Loaded ' + TEMPLATE_URL + '.'));
  })().catch(e => msg('Could not start: ' + (e.message || e), 'bad'));
})();
