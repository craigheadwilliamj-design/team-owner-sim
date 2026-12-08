// Renders the jersey-front template in headless Chromium with the shared renderer and checks the pixels that the
// proof of concept promises: the stripes mirror exactly across the axis, the number's outlines ring its fill, and
// recoloring a slot changes only that slot's pixels. Writes PNGs of what it drew to OUT (default: the system temp dir).
//   node uniform-lab/tools/check-render.js
'use strict';
const path = require('path');
const os = require('os');
const fs = require('fs');
const { chromium } = require('playwright');
const { server } = require('./serve.js');

const OUT = process.env.OUT || fs.mkdtempSync(path.join(os.tmpdir(), 'uniform-lab-'));

(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await chromium.launch();
  let failed = 0;
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto('http://localhost:' + port + '/uniform-lab/tools/check-render.html');
    const result = await page.evaluate(() => window.runChecks());
    for (const [name, ok, note] of result.checks) { console.log((ok ? '  ok   ' : '  FAIL ') + name + (note ? ' (' + note + ')' : '')); if (!ok) failed++; }
    for (const [name, url] of result.images) fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(url.split(',')[1], 'base64'));
    if (errors.length) { console.log('page errors:\n  ' + errors.join('\n  ')); failed++; }
    console.log('images in ' + OUT);
  } finally { await browser.close(); server.close(); }
  console.log(failed ? failed + ' failed' : 'all render checks passed');
  process.exit(failed ? 1 : 0);
})();
