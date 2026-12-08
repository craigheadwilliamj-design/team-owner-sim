// A static file server for the Uniform Lab pages (the studio fetches templates and paints images onto canvases,
// which browsers refuse from file:// URLs). Serves the repository root, so the lab can also read assets/clubs.
//   npm run lab            then open http://localhost:8137/uniform-lab/studio.html
//   PORT=9000 npm run lab
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const port = +process.env.PORT || 8137;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.css': 'text/css; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(root, path.normalize(url).replace(/^([/\\])+/, ''));
  if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403); res.end(); return; }
  fs.stat(file, (err, st) => {
    const target = !err && st.isDirectory() ? path.join(file, 'index.html') : file;
    fs.readFile(target, (e, data) => {
      if (e) { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('not found'); return; }
      res.writeHead(200, { 'content-type': TYPES[path.extname(target)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(data);
    });
  });
});
if (require.main === module) server.listen(port, () => console.log('Uniform Lab: http://localhost:' + port + '/uniform-lab/studio.html'));
module.exports = { server };
