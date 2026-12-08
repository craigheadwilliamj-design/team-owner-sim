// Drives the Template Studio in headless Chromium with real mouse and keyboard input and checks the proof of
// concept end to end: the base art loads, regions recolor independently, a sleeve mask's points can be dragged and
// added, the three-stripe pattern moves, resizes, rotates, flips and mirrors, the pen draws a Bézier shape that
// becomes a preset, numbers take new outlines and fonts, and a template saved to a file loads back identically.
//   node uniform-lab/tools/check-studio.js
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require('playwright');
const { server } = require('./serve.js');

const OUT = process.env.OUT || fs.mkdtempSync(path.join(os.tmpdir(), 'uniform-studio-'));
let failed = 0;
const check = (name, ok, note = '') => { console.log((ok ? '  ok   ' : '  FAIL ') + name + (note ? ' (' + note + ')' : '')); if (!ok) failed++; };

(async () => {
  await new Promise(r => server.listen(0, r));
  const url = 'http://localhost:' + server.address().port + '/uniform-lab/studio.html';
  const browser = await chromium.launch();
  const errors = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: 1500, height: 920 }, acceptDownloads: true });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    // The lab never uses native dialogs (the artifact viewer refuses them): any that opens is a failure.
    page.on('dialog', d => { errors.push('native ' + d.type() + ' dialog: ' + d.message()); d.dismiss(); });
    await page.goto(url);
    await page.waitForFunction(() => window.studio);
    await page.evaluate(() => localStorage.clear());
    await page.reload(); await page.waitForFunction(() => window.studio); await page.waitForTimeout(200);
    const E = (f, ...a) => page.evaluate(f, ...a);
    // Frame coordinates to page coordinates.
    const at = (x, y) => E(([x, y]) => { const p = studio.view.getAbsoluteTransform().point({ x, y }), c = studio.stage.container().getBoundingClientRect(); return { x: c.x + p.x, y: c.y + p.y }; }, [x, y]);
    const proxyCenter = id => E(id => { const r = studio.stage.findOne('#' + id).getClientRect(), c = studio.stage.container().getBoundingClientRect(); return { x: c.x + r.x + r.width / 2, y: c.y + r.y + r.height / 2 }; }, id);
    const drag = async (a, b) => { await page.mouse.move(a.x, a.y); await page.mouse.down(); await page.mouse.move(b.x, b.y, { steps: 10 }); await page.mouse.up(); await page.waitForTimeout(60); };
    // The color the shared renderer gives a frame point, with shading off (so the slot color reads exactly).
    const sample = (x, y) => E(([x, y]) => {
      const c = document.createElement('canvas'); c.width = c.height = 1024;
      UniformRender.render(c.getContext('2d'), studio.S.t, studio.S.d, studio.S.assets, { scale: 1, hideArt: ['shading', 'highlights', 'linework'] });
      const d = c.getContext('2d').getImageData(Math.round(x), Math.round(y), 1, 1).data;
      return '#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join('');
    }, [x, y]);
    const tf = id => E(id => ({ ...studio.S.t.elements.find(e => e.id === id).transform }), id);

    // 1. Base equipment image
    check('base equipment art loads on the fixed frame', await E(() => studio.S.assets.images['art:silhouette'].naturalWidth === 2048 && studio.S.t.frame.width === 1024));

    // 2. Independently recolorable torso, sleeves and collar
    const slotInput = slot => page.locator('#slotList .slot').filter({ hasText: slot }).locator('input[type=color]');
    await slotInput('body').fill('#123456'); await slotInput('sleeves').fill('#aa2200'); await slotInput('collar').fill('#00cc44');
    const [torso, sleeve, collar] = [await sample(512, 860), await sample(150, 330), await sample(466, 215)];
    check('torso, sleeves and collar each take their own color', torso === '#123456' && sleeve === '#aa2200' && collar === '#00cc44', [torso, sleeve, collar].join(' '));
    check('the right sleeve matches the left (mirrored mask)', await sample(1024 - 150, 330) === '#aa2200');

    // 3. Editable sleeve clipping mask: drag the armpit point outward, then add a point on the outline.
    await E(() => { studio.select('region', 'sleeves'); studio.setEditPoints(true); });
    const before = await sample(316, 500);
    await page.keyboard.down('Alt'); await drag(await at(302, 450), await at(345, 520)); await page.keyboard.up('Alt');
    const node = await E(() => studio.S.t.regions.find(r => r.id === 'sleeves').mask.path.nodes[2]);
    check('dragging a mask point moves it', Math.abs(node.x - 345) < 2 && Math.abs(node.y - 520) < 2, node.x + ',' + node.y);
    check('the sleeve color follows the new mask', before !== '#aa2200' && await sample(316, 500) === '#aa2200', before);
    const mirrored = await sample(1024 - 316, 500);
    check('the mirrored side follows too', mirrored === '#aa2200', mirrored);
    const n0 = await E(() => studio.S.t.regions.find(r => r.id === 'sleeves').mask.path.nodes.length);
    await page.mouse.dblclick(...Object.values(await at(42, 350)));
    await page.waitForTimeout(80);
    check('double-clicking the outline adds a point', await E(() => studio.S.t.regions.find(r => r.id === 'sleeves').mask.path.nodes.length) === n0 + 1);
    await page.keyboard.press('Control+z'); await page.waitForTimeout(80);
    check('undo removes it again', await E(() => studio.S.t.regions.find(r => r.id === 'sleeves').mask.path.nodes.length) === n0);
    await page.keyboard.press('Escape'); await page.keyboard.press('Escape');

    // 4. The three-stripe pattern: move, resize with a handle, rotate, flip, mirror.
    const c0 = await proxyCenter('sleeve-stripes');
    await page.mouse.click(c0.x, c0.y);
    check('clicking the stripes selects them', await E(() => studio.S.sel?.id === 'sleeve-stripes'));
    const t0 = await tf('sleeve-stripes');
    await page.keyboard.down('Alt'); await drag(c0, { x: c0.x + 20, y: c0.y - 30 }); await page.keyboard.up('Alt');
    const t1 = await tf('sleeve-stripes');
    check('dragging moves the pattern', Math.abs(t1.x - t0.x) > 10 && Math.abs(t1.y - t0.y) > 10);
    const anchor = await E(() => { const a = studio.stage.findOne('Transformer').findOne('.middle-right'), r = a.getClientRect(), c = studio.stage.container().getBoundingClientRect(); return { x: c.x + r.x + r.width / 2, y: c.y + r.y + r.height / 2 }; });
    await page.keyboard.down('Alt'); await drag(anchor, { x: anchor.x + 40, y: anchor.y + 14 }); await page.keyboard.up('Alt');
    const t2 = await tf('sleeve-stripes');
    check('the transform handle resizes it', t2.width > t1.width + 20 && Math.abs(t2.height - t1.height) < .5 && Math.abs(t2.rotation - t1.rotation) < .5, t1.width + ' → ' + t2.width);
    const rot = page.locator('#props input[data-live=Rotation]');
    await rot.fill('-30'); await rot.press('Tab');
    check('the numeric field rotates it', (await tf('sleeve-stripes')).rotation === -30);
    const wid = page.locator('#props input[data-live=Width]');
    await wid.fill('260'); await wid.press('Tab');
    check('the numeric field resizes it', (await tf('sleeve-stripes')).width === 260);
    await page.locator('#props label.chk', { hasText: 'Flip' }).locator('input').check();
    check('flip is stored on the transform', (await tf('sleeve-stripes')).flipX === true);
    const stripeAt = await E(() => { const e = studio.S.t.elements.find(x => x.id === 'sleeve-stripes'), m = UniformModel.unitToFrame(e.transform); return UniformModel.apply(m, .5, .11); });
    const onLeft = await sample(...stripeAt), onRight = await sample(1024 - stripeAt[0], stripeAt[1]);
    check('the mirrored copy matches the original', onLeft === onRight && onLeft !== '#aa2200', onLeft + ' / ' + onRight);
    await page.locator('#props label.chk', { hasText: 'Mirror copy' }).locator('input').uncheck();
    check('turning mirror off leaves the right sleeve plain', await sample(1024 - stripeAt[0], stripeAt[1]) === '#aa2200');
    await page.locator('#props label.chk', { hasText: 'Mirror copy' }).locator('input').check();
    await page.locator('#props select').filter({ has: page.locator('option[value=chevron]') }).selectOption('chevron');
    check('the preset can be swapped', await E(() => studio.S.t.elements.find(e => e.id === 'sleeve-stripes').pattern) === 'chevron');
    await page.keyboard.press('Control+z'); await page.waitForTimeout(80);
    check('undo brings the three stripes back', await E(() => studio.S.t.elements.find(e => e.id === 'sleeve-stripes').pattern) === 'three-stripe');
    await page.keyboard.press('Control+d'); await page.waitForTimeout(80);
    const dupId = await E(() => studio.S.sel.id);
    check('duplicate makes an independent copy', dupId !== 'sleeve-stripes' && await E(() => studio.S.t.elements.length) === 4);
    await page.keyboard.press('Delete'); await page.waitForTimeout(80);
    check('delete removes it', await E(() => studio.S.t.elements.length) === 3);

    // 5. Numbers with configurable outlines.
    const nc = await proxyCenter('front-number');
    await page.mouse.click(nc.x, nc.y);
    await page.locator('#props input[data-live="Width 1"]').fill('10'); await page.locator('#props input[data-live="Width 1"]').press('Tab');
    await page.locator('#props select').filter({ has: page.locator('option[value=shoulders]') }).selectOption('shoulders');
    await page.locator('#previewNumber').fill('84'); await page.locator('#previewNumber').press('Tab');
    const num = await E(() => studio.S.t.elements.find(e => e.id === 'front-number'));
    check('number outline width and font are edited', num.outlines[0].width === 10 && num.font === 'shoulders' && await E(() => studio.S.d.number) === '84');
    await page.screenshot({ path: path.join(OUT, 'studio-edited.png') });

    // Pen: three corners and a dragged curve point, closed with Enter, saved as a preset.
    await E(() => document.activeElement?.blur());
    await page.keyboard.press('Escape');
    await page.keyboard.press('p');
    for (const [x, y] of [[380, 840], [460, 790], [560, 820]]) { const p = await at(x, y); await page.mouse.click(p.x, p.y); }
    await drag(await at(520, 900), await at(470, 920));
    await page.keyboard.press('Enter'); await page.waitForTimeout(80);
    const shape = await E(() => studio.S.t.elements.find(e => e.type === 'shape'));
    check('the pen draws a closed Bézier shape', !!shape && shape.path.closed && shape.path.nodes.length === 4 && shape.path.nodes.some(n => 'ox' in n), JSON.stringify(shape?.transform));
    await page.locator('#props button', { hasText: 'Save as preset' }).click();
    await page.locator('dialog.uld input').fill('Wedge'); await page.locator('dialog.uld button.ok').click(); await page.waitForTimeout(80);
    check('a shape becomes a reusable pattern preset', await E(() => !!studio.S.t.patterns.wedge && studio.S.t.elements.some(e => e.pattern === 'wedge')));

    // Layers: hide and lock.
    await page.locator('#elementList li', { hasText: 'Front number' }).locator('button[title=Hide]').click();
    check('hiding a layer hides it from the render', await sample(512, 620) === '#123456');
    await page.locator('#elementList li', { hasText: 'Front number' }).locator('button[title=Show]').click();

    // 6. Save the template to a file, reset to the repository's, load the file back: the same data and pixels.
    const saved = await E(() => JSON.stringify(studio.S.t));
    const shot = async () => E(() => { const c = document.createElement('canvas'); c.width = c.height = 512; UniformRender.render(c.getContext('2d'), studio.S.t, studio.S.d, studio.S.assets, { scale: .5 }); return c.toDataURL(); });
    const pixels = await shot();
    await page.click('#save');
    check('Save template shows the JSON to copy', JSON.stringify(JSON.parse(await page.locator('dialog.uld textarea').inputValue())) === saved);
    const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('dialog.uld button', { hasText: 'Download' }).click()]);
    await page.locator('dialog.uld button', { hasText: 'Close' }).click();
    const file = path.join(OUT, await dl.suggestedFilename()); await dl.saveAs(file);
    check('Save template downloads the JSON', JSON.stringify(JSON.parse(fs.readFileSync(file, 'utf8'))) === saved);
    await page.click('#saveDesign');
    const [dl2] = await Promise.all([page.waitForEvent('download'), page.locator('dialog.uld button', { hasText: 'Download' }).click()]);
    await page.locator('dialog.uld button', { hasText: 'Close' }).click();
    const designFile = path.join(OUT, await dl2.suggestedFilename()); await dl2.saveAs(designFile);
    check('Save design downloads the colors and number', JSON.parse(fs.readFileSync(designFile, 'utf8')).colors.body === '#123456');
    await page.click('#reset'); await page.locator('dialog.uld button.ok').click(); await page.waitForTimeout(300);
    check('Reset goes back to the repository template', await E(() => studio.S.t.elements.length) === 3 && !await E(() => !!studio.S.t.patterns.wedge));
    await page.setInputFiles('#load', file); await page.waitForTimeout(400);
    check('loading the saved file restores the template', await E(() => JSON.stringify(studio.S.t)) === saved);
    // The design comes back by pasting, the way it works in the artifact viewer.
    await page.click('#loadBtn'); await page.locator('dialog.uld textarea').fill(fs.readFileSync(designFile, 'utf8')); await page.locator('dialog.uld button.ok').click(); await page.waitForTimeout(300);
    check('with the saved design it renders the same pixels', await shot() === pixels);
    await page.reload(); await page.waitForFunction(() => window.studio); await page.waitForTimeout(300);
    check('the local copy survives a page reload', await E(() => JSON.stringify(studio.S.t)) === saved);
    await page.screenshot({ path: path.join(OUT, 'studio-reloaded.png') });

    // The player preview: the same renderer, a club's current uniforms mapped onto the template.
    await page.goto(url.replace('studio.html', 'designer.html?club=club-06'));
    await page.waitForFunction(() => window.designer); await page.waitForTimeout(500);
    const body = await E(() => { const c = document.getElementById('jersey'), d = c.getContext('2d').getImageData(512, 900, 1, 1).data; return [...d]; });
    check('the player preview draws a club in its colors', body[3] === 255 && body[0] > body[2], body.join(','));
    check('and shows what the game draws today beside it', await E(() => !document.getElementById('currentFig').hidden && document.getElementById('current').naturalWidth > 0));
    await page.locator('#useStudio').check(); await page.waitForTimeout(300);
    check('the preview can render the studio\'s working copy, keeping the club logo', await E(() => document.getElementById('useStudio').checked && !!designer.design.logo));
    await page.screenshot({ path: path.join(OUT, 'designer.png') });

    // 7. Every team's jersey: open one from the Jersey menu, change it there, and only that team changes.
    await page.goto(url); await page.waitForFunction(() => window.studio); await page.waitForTimeout(300);
    await page.locator('#doc').selectOption('club-06:home'); await page.waitForTimeout(400);
    check('the Jersey menu opens a team in its own colors', await E(() => studio.S.doc === 'club-06:home' && studio.S.d.colors.body === '#a6192e' && document.body.classList.contains('team')));
    check('with the collar style and number font the game gives it', await E(() => studio.S.d.styles.collar === 'crew' && studio.S.d.fonts['front-number'] === 'shoulders'));
    await page.locator('#addShape').selectOption('star'); await page.waitForTimeout(150);
    const star = await E(() => studio.S.t.elements.find(e => e.name === 'Star'));
    check('the shape menu adds a star', !!star && star.type === 'shape' && star.path.nodes.length === 10);
    // Its fill becomes a fixed color, and it gets an outline.
    await page.locator('#props label', { hasText: 'Fill' }).locator('select').selectOption('#fixed');
    await page.locator('#props label', { hasText: 'Fill' }).locator('input[type=color]').fill('#00ff88');
    await page.locator('#props button', { hasText: '+ Stroke' }).click();
    await page.locator('#props .strokeRow select').nth(1).selectOption('outside');
    const st2 = await E(() => studio.S.t.elements.find(e => e.name === 'Star'));
    check('shapes take a fixed color and an outline', st2.slot === '#00ff88' && st2.strokes.length === 1 && st2.strokes[0].align === 'outside');
    check('the star draws in its fixed color', await sample(st2.transform.x, st2.transform.y) === '#00ff88');
    // The collar style is the team's pick.
    const neckBefore = await sample(512, 260);
    await page.locator('#designList label', { hasText: 'Collar style' }).locator('select').selectOption('v'); await page.waitForTimeout(150);
    check('a team can pick another collar style', await E(() => studio.S.d.styles.collar === 'v') && await sample(512, 260) !== neckBefore, neckBefore + ' → ' + await sample(512, 260));
    const kept = await E(() => JSON.parse(localStorage.getItem('uniform-lab:team:jersey-front:club-06:home')));
    check('the team keeps only its changes from the base', !!kept.changes.elements?.changed?.[star.id] && !kept.changes.regions && kept.design.styles.collar === 'v');
    // Back to the base: no star there. A base change then reaches the team, which keeps its star.
    await page.locator('#doc').selectOption('base'); await page.waitForTimeout(400);
    check('the base template does not have the team\'s star', await E(() => !studio.S.t.elements.some(e => e.name === 'Star')));
    await E(() => { studio.S.t.elements.find(e => e.id === 'front-number').transform.y = 640; studio.commit(); });
    await page.locator('#doc').selectOption('club-06:home'); await page.waitForTimeout(400);
    check('a base change reaches the team, which keeps its own changes', await E(() => studio.S.t.elements.find(e => e.id === 'front-number').transform.y === 640 && studio.S.t.elements.some(e => e.name === 'Star')));
    // A style-hidden item in the list shows its choice when picked.
    await page.locator('#regionList li', { hasText: 'Collar (notch)' }).click(); await page.waitForTimeout(100);
    check('picking an item of another collar style shows that style', await E(() => studio.S.d.styles.collar === 'notch' && studio.S.sel?.id === 'collar-notch'));
    // Export all edited teams, and the preview draws the team with its studio edits.
    await page.locator('#jerseyInfo button', { hasText: 'Export edited teams' }).click();
    const exported = JSON.parse(await page.locator('dialog.uld textarea').inputValue());
    await page.locator('dialog.uld button', { hasText: 'Close' }).click();
    check('Export edited teams lists the team', exported.teams.length === 1 && exported.teams[0].club === 'club-06' && exported.teams[0].set === 'home');
    await page.goto(url.replace('studio.html', 'designer.html?club=club-06&set=home')); await page.waitForFunction(() => window.designer); await page.waitForTimeout(600);
    const px = await E(([x, y]) => { const c = document.getElementById('jersey'), k = c.width / 1024, d = c.getContext('2d').getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data;
      return '#' + [...d].slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join(''); }, [st2.transform.x, st2.transform.y]);
    check('the player preview draws the team with its studio edits', await E(() => designer.design.styles.collar === 'notch') && px !== '#a6192e', px);
    await page.screenshot({ path: path.join(OUT, 'designer-team.png') });
  } finally { await browser.close(); server.close(); }
  if (errors.length) { console.log('page errors:\n  ' + errors.join('\n  ')); failed++; }
  console.log('screenshots and the saved template in ' + OUT);
  console.log(failed ? failed + ' failed' : 'all studio checks passed');
  process.exit(failed ? 1 : 0);
})();
