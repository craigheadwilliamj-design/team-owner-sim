// Writes the sponsor logo contact sheet: every company in the pool, in all three variants, by size and line of
// business. Run: node scripts/sponsor-sheet.js [out.html]
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('../test/harness');
const { api } = loadGame(path.join(__dirname, '..', 'season-desk.html'), { exportNames: ['SPONSOR_POOL', 'CATEGORY_LABEL', 'SPONSOR_ART', 'sponsorLogo', 'esc'] });
const { SPONSOR_POOL, CATEGORY_LABEL, SPONSOR_ART, sponsorLogo, esc } = api;
const out = process.argv[2] || path.join(__dirname, '..', 'docs', 'sponsor-logos', 'contact-sheet.html');
const SIZES = [['major', 'Major'], ['mid', 'Mid'], ['local', 'Local']];
let body = '';
for (const [size, label] of SIZES) {
  const inSize = SPONSOR_POOL.filter(x => x.size === size);
  body += '<h2>' + label + ' <small>' + inSize.length + '</small></h2>';
  for (const cat of Object.keys(CATEGORY_LABEL)) {
    const list = inSize.filter(x => x.category === cat);
    if (!list.length) continue;
    body += '<h3>' + esc(CATEGORY_LABEL[cat]) + ' <small>' + list.length + '</small></h3><div class="grid">' + list.map(x =>
      '<figure' + (SPONSOR_ART[x.company] ? ' class="drawn"' : '') + '><div class="full">' + sponsorLogo(x.company, 'full') + '</div><div class="row">' +
      sponsorLogo(x.company, 'mark') + sponsorLogo(x.company, 'patch') + '</div><figcaption>' + esc(x.company) +
      '<span>' + x.reputation + (x.markets.length ? ' · ' + esc(x.markets.join(', ')) : '') + '</span></figcaption></figure>').join('') + '</div>';
  }
}
const html = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sponsor logos</title><style>' +
  'body{font:14px/1.4 system-ui,sans-serif;margin:24px;background:#eceae4;color:#222}h1{margin:0 0 4px}h2{margin:32px 0 4px;border-bottom:2px solid #222}h3{margin:18px 0 8px;font-size:15px}small{color:#777;font-weight:400}' +
  '.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}figure{margin:0;background:#fff;border-radius:8px;padding:10px;box-shadow:0 1px 2px #0002}' +
  'figure.drawn{outline:2px solid #2a7}.full svg{width:100%;height:auto;display:block}.row{display:flex;gap:10px;align-items:center;margin-top:8px}.row svg{height:44px;width:auto}' +
  'figcaption{margin-top:6px;font-weight:600;font-size:13px}figcaption span{display:block;font-weight:400;color:#888;font-size:12px}' +
  '</style></head><body><h1>Sponsor logos</h1><p>All ' + SPONSOR_POOL.length + ' companies in the sponsor pool: full lockup, mark and jersey patch. Drawn by <code>sponsorLogo</code> in season-desk.html; green outlines are hand-drawn art from <code>SPONSOR_ART</code>.</p>' +
  body + '</body></html>';
fs.writeFileSync(out, html);
console.log('wrote ' + out);
