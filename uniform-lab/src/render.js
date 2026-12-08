// Uniform Lab: the renderer. One Canvas 2D pipeline, used unchanged by the Template Studio and the player designer,
// so what a developer authors is exactly what a player sees.
//
//   const assets = await UniformRender.loadAssets(template, baseUrl);
//   UniformRender.render(ctx, template, design, assets, {scale});   // ctx: any 2D context; draws at (0,0)
//
// The order, all on one offscreen canvas the size of the frame times scale:
//   1. regions, in list order: each fills its mask (a path, mirrored if asked, or an art layer's alpha) with its color,
//      then strokes its edge (trim bands inside, outlines outside, or lines on it)
//   2. elements, in list order: patterns, shapes, numbers, logos and raster art, each clipped to its region if it
//      names one, and drawn again reflected across the axis if it mirrors
//   Regions and elements may blend (multiply, screen ...) and fade; whatever the design's style choices leave out
//   (the crew collar while the V-neck is picked) is skipped.
//   3. art layers that blend: shading (multiply), highlights (screen) ... in the template's art order
//   4. everything so far is cut to the silhouette's alpha, so nothing paints off the garment
//   5. linework on top (it may sit on or just outside the silhouette's edge)
// then the result is drawn onto ctx.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./model.js'));
  else root.UniformRender = factory(root.UniformModel);
})(typeof self !== 'undefined' ? self : this, function (M) {
  'use strict';

  const makeCanvas = (w, h) => {
    if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
    const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
  };
  // Font families are registered under a prefix so they never collide with the page's own web fonts. The font's own
  // family name follows as a fallback: where the bundled file cannot load (a page that ships without it), the same
  // family from Google Fonts (a template font's `google`) draws instead.
  const fontFamily = f => 'UL ' + f.id;
  const ALIGN = a => (a === 'inside' || a === 'outside' ? a : 'center');
  const fontStack = f => '"' + fontFamily(f) + '", "' + f.family + '", sans-serif';

  const loadImage = src => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('could not load image ' + String(src).slice(0, 80)));
    img.src = src;
  });
  const resolveUrl = (src, base) => /^(data:|blob:|https?:)/.test(src) || !base ? src : new URL(src, base).href;

  // Images for the art layers and raster elements, keyed by id, and the template's fonts, loaded and registered.
  // Pass the previous assets to reuse what is already loaded (the studio reloads after every import).
  async function loadAssets(template, base, previous = null, design = null) {
    const images = {}, cache = previous?.cache ?? new Map();
    const get = src => { const url = resolveUrl(src, base); if (!cache.has(url)) cache.set(url, loadImage(url)); return cache.get(url); };
    await Promise.all([
      ...template.art.map(async a => { images['art:' + a.id] = await get(a.src); }),
      ...template.elements.filter(e => e.type === 'image').map(async e => { images['el:' + e.id] = await get(e.src); }),
      // A club logo is optional: one that fails to load leaves the anchor empty.
      ...(design?.logo ? [get(design.logo).then(i => { images.logo = i; }, () => {})] : []),
    ]);
    if (typeof document !== 'undefined' && document.fonts) {
      await Promise.all((template.fonts ?? []).map(async f => {
        const family = fontFamily(f);
        const has = [...document.fonts].some(x => x.family === family || x.family === '"' + family + '"');
        if (has) return;
        try {
          if (!f.src) throw new Error('font ' + f.id + ' has no file');
          const face = new FontFace(family, 'url(' + JSON.stringify(resolveUrl(f.src, base)) + ')', { weight: f.weight ?? 'normal' });
          document.fonts.add(await face.load());
        } catch (e) {
          if (!f.google) { if (f.src) throw e; return; }
          const href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(f.google).replace(/%20/g, '+').replace(/%3A/g, ':').replace(/%40/g, '@').replace(/%3B/g, ';') + '&display=block';
          if (!document.querySelector('link[href="' + href + '"]')) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href }));
          await document.fonts.load((f.weight ?? 'normal') + ' 100px "' + f.family + '"', '0123456789');
        }
      }));
    }
    return { images, cache, base };
  }

  // A Path2D for path data through a matrix (applied to the points, so the geometry itself is exact).
  function toPath2D(path, m, into = new Path2D()) {
    for (const [c, ...v] of M.pathCommands(path, m)) {
      if (c === 'M') into.moveTo(v[0], v[1]); else if (c === 'L') into.lineTo(v[0], v[1]);
      else if (c === 'C') into.bezierCurveTo(...v); else into.closePath();
    }
    return into;
  }
  // A region's vector mask in frame units: its path, plus the reflection when it mirrors.
  function regionPath(template, region) {
    const p = toPath2D(region.mask.path, null);
    if (region.mirror) toPath2D(region.mask.path, M.mirrorMatrix(template.frame.axisX), p);
    return p;
  }

  // The line a stroke follows: like toPath2D, but where an item mirrors, the segments lying on the axis are the seam
  // between its two halves, not an edge, so they are skipped.
  function strokePath(path, m, axis, into = new Path2D()) {
    const on = x => axis !== null && Math.abs(x - axis) < 0.01;
    let px = 0, py = 0, skipped = false;
    for (const [c, ...v] of M.pathCommands(path, m)) {
      if (c === 'M') { into.moveTo(v[0], v[1]); [px, py] = v; continue; }
      if (c === 'Z') { if (!skipped) into.closePath(); continue; }
      const [x, y] = v.slice(-2);
      if (on(px) && on(x) && (c === 'L' || (on(v[0]) && on(v[2])))) { into.moveTo(x, y); skipped = true; }
      else if (c === 'L') into.lineTo(x, y); else into.bezierCurveTo(...v);
      px = x; py = y;
    }
    return into;
  }

  // A pool of scratch canvases, one per nesting depth (an element masked by art can itself be a tinted image).
  class Surface {
    constructor() { this.pool = []; }
    size(w, h) { this.w = w; this.h = h; }
    get(depth) {
      let c = this.pool[depth];
      if (!c || c.width !== this.w || c.height !== this.h) c = this.pool[depth] = makeCanvas(this.w, this.h);
      const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height);
      return [c, x];
    }
  }

  class Renderer {
    constructor() { this.surface = new Surface(); this.depth = 0; }

    render(ctx, template, design, assets, opts = {}) {
      const s = opts.scale ?? 1, F = template.frame, W = Math.max(1, Math.round(F.width * s)), H = Math.max(1, Math.round(F.height * s));
      this.t = template; this.d = M.normalizeDesign(design, template); this.a = assets; this.s = s; this.opts = opts;
      if (design?.logo) this.d.logo = design.logo;
      this.surface.size(W, H); this.depth = 1;
      if (!this.main || this.main.width !== W || this.main.height !== H) this.main = makeCanvas(W, H);
      const g = this.main.getContext('2d');
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, H);
      g.setTransform(s, 0, 0, s, 0, 0);
      const hidden = new Set([...this.d.hidden, ...M.styleHidden(template, this.d)]);
      // 1. Regions
      for (const r of template.regions) {
        if (r.visible === false || hidden.has(r.id)) continue;
        g.save(); g.globalCompositeOperation = r.blend ?? 'source-over'; g.globalAlpha = r.opacity ?? 1;
        const col = this.color(r.slot);
        if (col !== 'none') this.within(g, r.id, x => { x.fillStyle = col; x.fillRect(0, 0, F.width, F.height); });
        if (r.mask.type === 'path') this.strokes(g, r.strokes, regionPath(template, r),
          strokePath(r.mask.path, null, r.mirror ? F.axisX : null, r.mirror ? strokePath(r.mask.path, M.mirrorMatrix(F.axisX), F.axisX) : new Path2D()), r.join);
        g.restore();
      }
      // 2. Elements
      for (const e of template.elements) {
        if (e.visible === false || hidden.has(e.id)) continue;
        g.save(); g.globalCompositeOperation = e.blend ?? 'source-over';
        this.within(g, e.clip, x => { x.save(); x.globalAlpha *= e.opacity ?? 1; this.element(x, e); x.restore(); });
        g.restore();
      }
      // 3. Blended art, then 4. the cut to the silhouette, then 5. linework.
      g.setTransform(1, 0, 0, 1, 0, 0);
      const art = id => assets.images['art:' + id];
      const show = a => !(opts.hideArt ?? []).includes(a.id);
      for (const a of template.art) {
        if (a.role === 'silhouette' || a.role === 'line' || !show(a) || !art(a.id)) continue;
        g.globalCompositeOperation = a.blend ?? 'source-over'; g.globalAlpha = a.opacity ?? 1;
        g.drawImage(art(a.id), 0, 0, W, H);
      }
      const sil = template.art.find(a => a.role === 'silhouette');
      g.globalAlpha = 1;
      if (sil && art(sil.id)) { g.globalCompositeOperation = 'destination-in'; g.drawImage(art(sil.id), 0, 0, W, H); }
      for (const a of template.art) {
        if (a.role !== 'line' || !show(a) || !art(a.id)) continue;
        g.globalCompositeOperation = a.blend ?? 'source-over'; g.globalAlpha = a.opacity ?? 1;
        g.drawImage(art(a.id), 0, 0, W, H);
      }
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
      if (ctx) ctx.drawImage(this.main, 0, 0);
      return this.main;
    }

    // A color reference (a slot or a fixed #rrggbb) in this design; 'none' for nothing.
    color(ref) { return !ref || ref === 'none' ? 'none' : M.slotColor(this.t, this.d, ref) ?? '#ff00ff'; }

    // Strokes along an edge. fill is the area (for inside and outside bands), line the path the stroke follows.
    // Inside bands lie within the area and outside bands around it, each list counted from the edge outward (the
    // first touches the edge), the way a number's outlines stack; centered strokes straddle the line.
    strokes(g, list, fill, line, join) {
      if (!list?.length) return;
      const F = this.t.frame, a0 = g.globalAlpha, groups = { inside: [], center: [], outside: [] };
      for (const k of list) { const c = this.color(k.color); if (c !== 'none' && k.width > 0) groups[ALIGN(k.align)].push({ ...k, c }); }
      g.save(); g.lineJoin = join ?? 'round'; g.lineCap = 'round'; g.miterLimit = 4;
      for (const al of ['outside', 'center', 'inside']) {
        const L = groups[al]; if (!L.length) continue;
        g.save();
        if (al === 'inside' && fill) g.clip(fill);
        if (al === 'outside' && fill) { const o = new Path2D(); o.rect(-F.width, -F.height, 3 * F.width, 3 * F.height); o.addPath(fill); g.clip(o, 'evenodd'); }
        let acc = 0; const cum = L.map(k => (acc += k.width));
        for (let i = L.length - 1; i >= 0; i--) {
          const k = L[i]; g.globalAlpha = a0 * (k.opacity ?? 1); g.strokeStyle = k.c; g.setLineDash(k.dash ?? []);
          g.lineWidth = al === 'center' || !fill ? k.width : 2 * cum[i]; g.stroke(line);
        }
        g.restore();
      }
      g.restore();
    }

    // Draw f(ctx) limited to a region (or not at all limited when regionId is empty).
    within(g, regionId, f) {
      const r = regionId ? this.t.regions.find(x => x.id === regionId) : null;
      if (!r) { f(g); return; }
      if (r.mask.type === 'path') { g.save(); g.clip(regionPath(this.t, r)); f(g); g.restore(); return; }
      const img = this.a.images['art:' + r.mask.art];
      if (!img) { f(g); return; }
      // An art mask: draw into scratch, keep only what lies on the art's alpha, then lay it on.
      this.masked(g, f, x => { x.globalCompositeOperation = 'destination-in'; x.drawImage(img, 0, 0, this.surface.w, this.surface.h); });
    }
    // Draw f on a scratch canvas with g's transform, finish it with post (in pixels), and composite it onto g.
    masked(g, f, post) {
      const [c, x] = this.surface.get(this.depth++);
      try {
        x.setTransform(g.getTransform()); x.globalAlpha = 1;
        f(x);
        x.setTransform(1, 0, 0, 1, 0, 0); post(x);
        g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore();
      } finally { this.depth--; }
    }

    element(g, e) {
      const frames = (base) => M.drawFrames(this.t, e, base);
      if (e.type === 'shape') {
        const F = this.t.frame, fill = new Path2D(), line = new Path2D(), ms = frames(M.unitToFrame(e.transform));
        for (const m of ms) { toPath2D(e.path, m, fill); strokePath(e.path, m, e.mirror ? F.axisX : null, line); }
        const col = this.color(e.slot);
        if (e.path.closed && col !== 'none') { g.fillStyle = col; g.fill(fill, e.rule ?? 'nonzero'); }
        this.strokes(g, e.strokes, e.path.closed ? fill : null, line, e.join);
        return;
      }
      if (e.type === 'pattern') {
        const shapes = e.type === 'shape' ? [{ channel: 'a', path: e.path }] : this.t.patterns[M.patternOf(this.t, this.d, e)]?.shapes ?? [];
        // A preset swapped in by the design may name channels the element never mapped: those take channel a's slot.
        const slotOf = ch => e.type === 'shape' ? e.slot : e.channels?.[ch] ?? e.channels?.a;
        for (const m of frames(M.unitToFrame(e.transform))) for (const sh of shapes) {
          const slot = slotOf(sh.channel), col = slot && slot !== 'none' ? this.color(slot) : 'none';
          if (col === 'none') continue;
          g.fillStyle = col; g.fill(toPath2D(sh.path, m), sh.rule ?? 'nonzero');
        }
        return;
      }
      for (const m of frames(M.elementFrame(e.transform))) {
        g.save(); g.transform(...m);
        if (e.type === 'number') this.number(g, e);
        else if (e.type === 'logo') this.picture(g, e, this.a.images.logo, null);
        else if (e.type === 'image') this.picture(g, e, this.a.images['el:' + e.id], e.tint);
        g.restore();
      }
    }

    // An image contained in the element's box (in the element's frame), tinted to a slot if asked: the image is then a
    // mask, its alpha filled with the slot's color, so imported art recolors like everything else.
    picture(g, e, img, tint) {
      if (!img) return;
      const { width: w, height: h } = e.transform, k = Math.min(w / img.width, h / img.height), iw = img.width * k, ih = img.height * k;
      if (!tint || tint === 'none') { g.drawImage(img, -iw / 2, -ih / 2, iw, ih); return; }
      if (this.color(tint) === 'none') return;
      this.masked(g, x => x.drawImage(img, -iw / 2, -ih / 2, iw, ih), x => { x.globalCompositeOperation = 'source-in'; x.fillStyle = this.color(tint); x.fillRect(0, 0, this.surface.w, this.surface.h); });
    }

    // Numbers: one run of glyphs, laid out once, then stroked for each outline (outermost first, each stroke twice the
    // width of everything inside it, since a stroke straddles the glyph's edge) and filled last. Every pass draws the
    // same glyphs at the same positions, so fills and outlines come from identical glyph geometry and cannot drift.
    // The run is fitted uniformly (never squashed, which would thin the outlines unevenly) inside the box, with the
    // outlines inside the box too.
    number(g, e) {
      // Outlines whose slot the design leaves empty drop out, and the number grows into the room they leave.
      const live = { ...e, font: M.fontOf(this.t, this.d, e), outlines: (e.outlines ?? []).filter(o => o.slot && o.slot !== 'none' && this.color(o.slot) !== 'none') };
      const L = numberLayout(this.t, live, this.d.number, (font, text) => { g.font = font; return g.measureText(text); });
      if (!L || this.color(e.fill) === 'none') return;
      g.font = L.font;
      g.textBaseline = 'alphabetic'; g.textAlign = 'left';
      g.lineJoin = e.join ?? 'miter'; g.miterLimit = e.miterLimit ?? 4; g.lineCap = 'butt';
      const outs = L.outlines;
      if (L.slant) g.transform(1, 0, -Math.tan(L.slant * Math.PI / 180), 1, 0, 0);
      for (let i = outs.length - 1; i >= 0; i--) {
        g.strokeStyle = this.color(outs[i].slot); g.lineWidth = 2 * outs.slice(0, i + 1).reduce((a, o) => a + o.width, 0);
        for (const [ch, x] of L.glyphs) g.strokeText(ch, x, L.baseline);
      }
      g.fillStyle = this.color(e.fill);
      for (const [ch, x] of L.glyphs) g.fillText(ch, x, L.baseline);
    }
  }

  // Where each glyph of a number goes, in the element's frame (origin at the box's center). measure(font, text)
  // returns a TextMetrics. Exposed for the studio (it draws the glyph box) and for tests.
  function numberLayout(template, e, text, measure) {
    const f = (template.fonts ?? []).find(x => x.id === e.font);
    if (!f || !text) return null;
    const outlines = (e.outlines ?? []).filter(o => o.slot && o.slot !== 'none' && o.width > 0);
    const pad = outlines.reduce((a, o) => a + o.width, 0);
    const font = (size) => (f.weight ?? 'normal') + ' ' + size + 'px ' + fontStack(f);
    const R = 200, ref = font(R);
    // Ink height from the digits themselves, so every number sits on the same lines whatever its digits.
    const digits = measure(ref, '0123456789');
    const ascent = digits.actualBoundingBoxAscent, descent = digits.actualBoundingBoxDescent;
    const chars = [...text], track = (e.tracking ?? 0) * R;
    const adv = chars.map(ch => measure(ref, ch).width);
    const first = measure(ref, chars[0]), last = measure(ref, chars[chars.length - 1]);
    const runAdvance = adv.reduce((a, b) => a + b, 0) + track * (chars.length - 1);
    // Ink extents of the run: from the first glyph's left ink edge to the last glyph's right ink edge.
    const inkLeft = -first.actualBoundingBoxLeft, inkRight = runAdvance - adv[adv.length - 1] + last.actualBoundingBoxRight;
    const inkW = inkRight - inkLeft, inkH = ascent + descent;
    const availW = Math.max(1, e.transform.width - 2 * pad), availH = Math.max(1, e.transform.height - 2 * pad);
    // A slant (an italic font, or the element's own) leans the glyphs about the box's middle; the lean widens the run.
    const slant = (f.slant ?? 0) + (e.slant ?? 0), lean = Math.abs(Math.tan(slant * Math.PI / 180)) * inkH;
    const k = Math.min(availW / (inkW + lean), availH / inkH), size = R * k;
    let x = -(inkLeft + inkW / 2) * k;
    const glyphs = chars.map((ch, i) => { const at = x; x += (adv[i] + track) * k; return [ch, at]; });
    return { font: font(+size.toFixed(3)), size, glyphs, baseline: (ascent - inkH / 2) * k, ink: { width: inkW * k, height: inkH * k }, outlines, pad, slant };
  }

  const shared = new Renderer();
  return {
    loadAssets, toPath2D, strokePath, regionPath, numberLayout, fontFamily, Renderer,
    render: (ctx, template, design, assets, opts) => shared.render(ctx, template, design, assets, opts),
  };
});
