// Builds index.html, the standalone page GitHub Pages serves, from season-desk.html, and kit-lab.html, the Kit Lab.
// season-desk.html is written for the Claude artifact viewer, which supplies the
// document skeleton itself; this adds the doctype, <head> and <body>.
//   node scripts/build.js          write index.html
//   node scripts/build.js --check  fail if either is out of date
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'season-desk.html'), 'utf8');
const split = source.indexOf('<main>');
if (split < 0) throw new Error('season-desk.html has no <main> element to split on');

const page = [
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  '<!-- Generated from season-desk.html by scripts/build.js. Edit that file, then run: npm run build -->',
  source.slice(0, split).trim(),
  '</head>',
  '<body>',
  source.slice(split).trim(),
  '</body>',
  '</html>',
  '',
].join('\n');

// The Kit Lab (tools/kit-lab.html) draws with the game's own uniform code and clubs, copied in here.
const kitCode = source.match(/\/\/ KIT-RENDER:BEGIN[^\n]*\n([\s\S]*?)\/\/ KIT-RENDER:END/);
if (!kitCode) throw new Error('season-desk.html has no KIT-RENDER block for the Kit Lab');
const seed = JSON.parse(source.match(/<script id="seed"[^>]*>([\s\S]*?)<\/script>/)[1]);
const clubs = seed.teams.map(({ id, market, nickname, abbr, primary, secondary, accent }) => ({ id, market, nickname, abbr, primary, secondary, accent }));
const labSource = fs.readFileSync(path.join(root, 'tools', 'kit-lab.html'), 'utf8');
for (const mark of ['/*@KIT-RENDER@*/', '/*@KIT-CLUBS@*/[]']) if (!labSource.includes(mark)) throw new Error('tools/kit-lab.html lost its ' + mark + ' marker');
const lab = labSource
  .replace('<!-- Source of kit-lab.html.', '<!-- Generated from tools/kit-lab.html and season-desk.html by scripts/build.js. Edit those, then run: npm run build.\n     Source note:')
  .replace('/*@KIT-RENDER@*/', () => kitCode[1])
  .replace('/*@KIT-CLUBS@*/[]', () => JSON.stringify(clubs).replace(/</g, '\\u003c'));

const outputs = [['index.html', page], ['kit-lab.html', lab]];
if (process.argv.includes('--check')) {
  let stale = false;
  for (const [name, text] of outputs) {
    const target = path.join(root, name);
    const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
    if (current !== text) { console.error(name + ' is out of date. Run: npm run build'); stale = true; }
  }
  if (stale) process.exit(1);
  console.log('index.html and kit-lab.html are up to date.');
} else {
  for (const [name, text] of outputs) {
    fs.writeFileSync(path.join(root, name), text);
    console.log('Wrote ' + name + ' (' + Math.round(text.length / 1024) + ' KB).');
  }
}
