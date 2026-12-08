// Checks the lab on a phone: an emulated iPhone (touch, 390×844) drives the Template Studio and the player preview
// with real touch events. The page must fit the screen, the panels must switch as tabs, one finger must move an
// element, two fingers must pinch-zoom, the pen and point editing must work without a keyboard, and the preview must
// keep the jersey in view while its controls scroll.
//   node uniform-lab/tools/check-mobile.js
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium, devices } = require('playwright');
const { server } = require('./serve.js');

const OUT = process.env.OUT || fs.mkdtempSync(path.join(os.tmpdir(), 'uniform-mobile-'));
let failed = 0;
const check = (name, ok, note = '') => { console.log((ok ? '  ok   ' : '  FAIL ') + name + (note ? ' (' + note + ')' : '')); if (!ok) failed++; };

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://localhost:' + server.address().port + '/uniform-lab/';
  const browser = await chromium.launch();
  const errors = [];
  try {
    const ctx = await browser.newContext({ ...devices['iPhone 13'] });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('dialog', d => { errors.push('native ' + d.type() + ' dialog'); d.dismiss(); });
    const cdp = await ctx.newCDPSession(page);
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, id) => ({ x: p.x, y: p.y, id })) });
    const wait = ms => page.waitForTimeout(ms);
    // One finger from a to b, in steps, the way a person drags.
    const swipe = async (a, b, steps = 10) => {
      await touch('touchStart', [a]);
      for (let i = 1; i <= steps; i++) await touch('touchMove', [{ x: a.x + (b.x - a.x) * i / steps, y: a.y + (b.y - a.y) * i / steps }]);
      await touch('touchEnd', []); await wait(60);
    };
    const tap = async p => { await touch('touchStart', [p]); await touch('touchEnd', []); await wait(80); };

    await page.goto(base + 'studio.html');
    await page.waitForFunction(() => window.studio);
    await page.evaluate(() => localStorage.clear());
    await page.reload(); await page.waitForFunction(() => window.studio); await wait(300);
    const E = (f, ...a) => page.evaluate(f, ...a);
    const at = (x, y) => E(([x, y]) => { const p = studio.view.getAbsoluteTransform().point({ x, y }), c = studio.stage.container().getBoundingClientRect(); return { x: c.x + p.x, y: c.y + p.y }; }, [x, y]);
    const proxyCenter = id => E(id => { const r = studio.stage.findOne('#' + id).getClientRect(), c = studio.stage.container().getBoundingClientRect(); return { x: c.x + r.x + r.width / 2, y: c.y + r.y + r.height / 2 }; }, id);

    // Layout.
    const lay = await E(() => {
      const r = id => document.getElementById(id).getBoundingClientRect();
      return { sw: document.documentElement.scrollWidth, vw: innerWidth, vh: innerHeight, stage: r('stageWrap'), tabs: getComputedStyle(document.getElementById('tabs')).display,
        left: getComputedStyle(document.querySelector('aside.left')).display, right: getComputedStyle(document.querySelector('aside.right')).display,
        touchHelp: getComputedStyle(document.querySelector('.touch-only')).display, keys: getComputedStyle(document.querySelector('.kbd-only')).display };
    });
    check('studio: nothing wider than the screen', lay.sw <= lay.vw, lay.sw + ' vs ' + lay.vw);
    check('studio: the canvas takes the top of the screen', lay.stage.top < 80 && lay.stage.height > 0.35 * lay.vh, JSON.stringify(lay.stage));
    check('studio: panels become tabs (Layers showing)', lay.tabs === 'flex' && lay.left !== 'none' && lay.right === 'none');
    check('studio: touch help replaces the keyboard shortcuts', lay.touchHelp !== 'none' && lay.keys === 'none');
    await page.screenshot({ path: path.join(OUT, 'studio-phone.png') });

    // Tapping a layer selects it and shows its properties.
    await page.locator('#elementList li', { hasText: 'Sleeve stripes' }).first().tap(); await wait(120);
    const st = await E(() => ({ sel: studio.S.sel, right: getComputedStyle(document.querySelector('aside.right')).display, left: getComputedStyle(document.querySelector('aside.left')).display }));
    check('studio: tapping a layer selects it and opens Properties', st.sel?.id === 'sleeve-stripes' && st.right !== 'none' && st.left === 'none', JSON.stringify(st));
    await page.screenshot({ path: path.join(OUT, 'studio-phone-props.png') });
    await page.tap('#tabLayers'); await wait(80);

    // Handles are finger-sized.
    check('studio: transform handles are finger-sized', await E(() => studio.stage.findOne('Transformer').anchorSize() >= 14));

    // One finger moves the selected number.
    await E(() => studio.select('element', 'front-number')); await wait(80);
    const n0 = await E(() => ({ ...studio.S.t.elements.find(e => e.id === 'front-number').transform }));
    const c0 = await proxyCenter('front-number');
    await swipe(c0, { x: c0.x + 30, y: c0.y + 20 });
    const n1 = await E(() => ({ ...studio.S.t.elements.find(e => e.id === 'front-number').transform }));
    check('studio: one finger drags an element', n1.x > n0.x + 20 && n1.y > n0.y + 10, n0.x + ',' + n0.y + ' -> ' + n1.x + ',' + n1.y);
    await E(() => studio.undo());

    // Two fingers pinch to zoom in around their midpoint, without moving the element under the first finger.
    const k0 = await E(() => studio.view.scaleX());
    const mid = await at(512, 520), before = await E(() => ({ ...studio.S.t.elements.find(e => e.id === 'front-number').transform }));
    const pinch = async (d0, d1, steps = 8) => {
      await touch('touchStart', [{ x: mid.x - d0, y: mid.y }]);
      await touch('touchStart', [{ x: mid.x - d0, y: mid.y }, { x: mid.x + d0, y: mid.y }]);
      for (let i = 1; i <= steps; i++) { const d = d0 + (d1 - d0) * i / steps; await touch('touchMove', [{ x: mid.x - d, y: mid.y }, { x: mid.x + d, y: mid.y }]); }
      await touch('touchEnd', []); await wait(80);
    };
    await pinch(30, 90);
    const k1 = await E(() => studio.view.scaleX()), midAfter = await at(512, 520);
    const after = await E(() => ({ ...studio.S.t.elements.find(e => e.id === 'front-number').transform }));
    check('studio: pinching out zooms in', k1 > k0 * 2.7, (k0 * 100).toFixed(0) + '% -> ' + (k1 * 100).toFixed(0) + '%');
    check('studio: the pinch keeps its midpoint in place', Math.hypot(midAfter.x - mid.x, midAfter.y - mid.y) < 4);
    check('studio: a pinch that starts on an element leaves it where it was', Math.abs(after.x - before.x) < 2 && Math.abs(after.y - before.y) < 2, JSON.stringify([before.x, before.y, after.x, after.y]));
    await E(() => studio.fit()); await wait(80);

    // Pen by touch: tap three corners, close with the bar's button.
    await page.tap('#pen'); await wait(80);
    check('studio: the pen shows its bar with buttons', await E(() => document.getElementById('modeTip').classList.contains('on') && document.querySelectorAll('#modeTip button').length === 3));
    const count0 = await E(() => studio.S.t.elements.length);
    for (const [x, y] of [[420, 760], [600, 760], [510, 880]]) await tap(await at(x, y));
    await page.locator('#modeTip button', { hasText: 'Close shape' }).tap(); await wait(120);
    const shape = await E(() => studio.S.t.elements.at(-1));
    check('studio: the pen draws a shape by touch', (await E(() => studio.S.t.elements.length)) === count0 + 1 && shape.type === 'shape' && shape.path.nodes.length === 3, shape.type);

    // Point editing without a keyboard: pick a point, delete it from the bar (a triangle refuses), then add one by double-tap.
    await E(() => studio.setEditPoints(true)); await wait(80);
    const pts = () => E(() => studio.S.t.elements.at(-1).path.nodes.length);
    const outlineMid = await at(510, 760);
    await tap(outlineMid); await tap(outlineMid); await wait(100);
    check('studio: double-tapping the outline adds a point', (await pts()) === 4, String(await pts()));
    await tap(await at(420, 760));
    await page.locator('#modeTip button', { hasText: 'Delete point' }).tap(); await wait(100);
    check('studio: Delete point in the bar removes the picked point', (await pts()) === 3, String(await pts()));
    await page.locator('#modeTip button', { hasText: 'Done' }).tap(); await wait(80);
    check('studio: Done leaves point editing', await E(() => !studio.S.editPoints && !document.getElementById('modeTip').classList.contains('on')));
    await page.screenshot({ path: path.join(OUT, 'studio-phone-shape.png') });

    // The player preview.
    await page.goto(base + 'designer.html?club=club-06'); await wait(800);
    const d = await E(() => {
      const st = document.querySelector('.stage').getBoundingClientRect(), j = document.getElementById('jersey').getBoundingClientRect();
      return { sw: document.documentElement.scrollWidth, vw: innerWidth, vh: innerHeight, stage: st.height, jersey: j.width, cols: getComputedStyle(document.querySelector('main')).gridTemplateColumns };
    });
    check('preview: nothing wider than the screen', d.sw <= d.vw, d.sw + ' vs ' + d.vw);
    check('preview: one column, the jersey large enough to read', !d.cols.includes(' ') && d.jersey > 200 && d.stage < 0.55 * d.vh, JSON.stringify(d));
    await page.screenshot({ path: path.join(OUT, 'preview-phone.png') });
    await E(() => document.querySelector('aside').scrollIntoView({ block: 'end' })); await E(() => scrollTo(0, document.body.scrollHeight)); await wait(150);
    const pinned = await E(() => document.querySelector('.stage').getBoundingClientRect().top);
    check('preview: the jersey stays pinned while the controls scroll', Math.abs(pinned) < 2, String(pinned));
    await page.screenshot({ path: path.join(OUT, 'preview-phone-scrolled.png') });

    check('no page errors or native dialogs', !errors.length, errors.join(' | '));
  } finally {
    await browser.close(); server.close();
  }
  console.log('screenshots in ' + OUT);
  console.log(failed ? failed + ' mobile check(s) FAILED' : 'all mobile checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
