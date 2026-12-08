// Draws the placeholder equipment art for the front-facing jersey and writes it as layered PNGs:
//   silhouette.png  the garment's shape (alpha is the master clip for everything painted on it)
//   shading.png     grayscale, multiplied over the colors (folds, pad roundness, under-arm shadow)
//   highlights.png  white with alpha, screened over the colors
//   linework.png    seams, stitching and the outer edge, drawn last
// Everything is drawn on the template's fixed 1024x1024 frame (axis x=512) at 2x; the silhouette and linework ship
// at 2048 square, the soft shading and highlights at 1024.
// These are stand-ins for artist-made PNGs: replace any of them with a file of the same name on the same frame and
// the template, the studio and the renderer keep working unchanged.
//   node uniform-lab/tools/make-jersey-art.js
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const OUT = path.join(__dirname, '..', 'art', 'jersey-front');

// The left half of the outline, from the top of the back collar at the centerline round to the hem at the
// centerline, in frame units. ['M',x,y] / ['L',x,y] / ['C',x1,y1,x2,y2,x,y]. Mirrored for the right half.
const HALF = [
  ['M', 512, 150], ['L', 428, 146],
  ['C', 376, 150, 318, 160, 262, 178],
  ['C', 202, 198, 160, 228, 138, 270],
  ['C', 118, 312, 102, 372, 88, 436],
  ['C', 87, 444, 88, 450, 96, 454],
  ['C', 146, 478, 200, 498, 248, 508],
  ['C', 256, 509, 262, 506, 266, 498],
  ['C', 276, 478, 288, 462, 302, 450],
  ['C', 306, 600, 310, 790, 318, 944],
  ['C', 380, 960, 450, 968, 512, 970],
];

const drawing = ({ HALF }) => {
  const S = 2, W = 1024 * S, AX = 512;
  const canvas = () => { const c = document.createElement('canvas'); c.width = c.height = W; const x = c.getContext('2d'); x.scale(S, S); return [c, x]; };
  const mx = x => 2 * AX - x;
  // The whole outline: the left half, then the same segments mirrored and run backwards.
  const outline = () => {
    const p = new Path2D();
    const pts = HALF.map(s => s.slice(-2));
    for (const s of HALF) s[0] === 'M' ? p.moveTo(s[1], s[2]) : s[0] === 'L' ? p.lineTo(s[1], s[2]) : p.bezierCurveTo(...s.slice(1));
    for (let i = HALF.length - 1; i > 0; i--) {
      const s = HALF[i], [px, py] = pts[i - 1];
      if (s[0] === 'C') p.bezierCurveTo(mx(s[3]), s[4], mx(s[1]), s[2], mx(px), py); else p.lineTo(mx(px), py);
    }
    p.closePath();
    return p;
  };
  const both = f => { const p = new Path2D(); f(p, x => x); f(p, mx); return p; };
  const body = outline();
  // Seam from the shoulder to the armpit (set-in sleeve), each side.
  const sleeveSeam = both((p, m) => { p.moveTo(m(282), 172); p.bezierCurveTo(m(276), 250, m(282), 360, m(302), 450); });
  const cuffStitch = both((p, m) => { p.moveTo(m(100), 436); p.bezierCurveTo(m(150), 460, m(204), 480, m(254), 490); });
  // The V collar: outer and inner edges and the back-neck band seen through the opening.
  const vOuter = both((p, m) => { p.moveTo(m(428), 146); p.bezierCurveTo(m(452), 200, m(482), 266, AX, 326); });
  const vInner = both((p, m) => { p.moveTo(m(458), 162); p.bezierCurveTo(m(476), 204, m(496), 250, AX, 286); });
  const neckHole = (() => { const p = new Path2D(); p.moveTo(458, 162); p.bezierCurveTo(476, 204, 496, 250, AX, 286); p.bezierCurveTo(528, 250, 548, 204, mx(458), 162);
    p.bezierCurveTo(560, 172, 464, 172, 458, 162); p.closePath(); return p; })();
  const sideSeam = both((p, m) => { p.moveTo(m(302), 452); p.bezierCurveTo(m(306), 600, m(311), 790, m(318), 944); });

  const blur = (x, px, f) => { x.save(); x.filter = 'blur(' + px * S + 'px)'; f(); x.restore(); };

  // Silhouette
  const [sil, sx] = canvas(); sx.fillStyle = '#fff'; sx.fill(body);

  // Shading: white is no change; multiplied over the colors.
  const [sh, hx] = canvas();
  hx.fillStyle = '#fff'; hx.fill(body);
  hx.save(); hx.clip(body);
  // The sleeves read as cylinders over the pads: dark along the outer edge and the seam, light down the middle,
  // darker toward the cuff where they turn away.
  const sleeveArea = both((p, m) => { p.moveTo(m(284), 140); p.lineTo(m(282), 172); p.bezierCurveTo(m(276), 250, m(282), 360, m(302), 450);
    p.lineTo(m(300), 560); p.lineTo(m(40), 540); p.lineTo(m(40), 160); p.closePath(); });
  hx.save(); hx.clip(sleeveArea);
  for (const m of [x => x, mx]) {
    const g = hx.createLinearGradient(m(92), 360, m(300), 330);
    g.addColorStop(0, 'rgba(40,40,40,.55)'); g.addColorStop(.3, 'rgba(150,150,150,.12)'); g.addColorStop(.55, 'rgba(255,255,255,0)');
    g.addColorStop(.85, 'rgba(110,110,110,.22)'); g.addColorStop(1, 'rgba(50,50,50,.5)');
    hx.fillStyle = g; hx.fillRect(m === mx ? AX : 0, 0, 512, 1024);
    const down = hx.createLinearGradient(m(240), 200, m(180), 500);
    down.addColorStop(0, 'rgba(255,255,255,0)'); down.addColorStop(.7, 'rgba(255,255,255,0)'); down.addColorStop(1, 'rgba(60,60,60,.3)');
    hx.fillStyle = down; hx.fillRect(m === mx ? AX : 0, 0, 512, 1024);
  }
  hx.restore();
  // The torso falls away toward its sides and darkens toward the hem.
  const side = hx.createLinearGradient(290, 0, 734, 0);
  side.addColorStop(0, 'rgba(60,60,60,.45)'); side.addColorStop(.16, 'rgba(160,160,160,.1)'); side.addColorStop(.5, 'rgba(255,255,255,0)');
  side.addColorStop(.84, 'rgba(160,160,160,.1)'); side.addColorStop(1, 'rgba(60,60,60,.45)');
  const torsoOnly = new Path2D(); torsoOnly.rect(0, 0, 1024, 1024); torsoOnly.addPath(sleeveArea);
  hx.save(); hx.clip(torsoOnly, 'evenodd'); hx.fillStyle = side; hx.fillRect(0, 0, 1024, 1024); hx.restore();
  const hem = hx.createLinearGradient(0, 760, 0, 975); hem.addColorStop(0, 'rgba(0,0,0,0)'); hem.addColorStop(1, 'rgba(40,40,40,.3)');
  hx.fillStyle = hem; hx.fillRect(0, 0, 1024, 1024);
  // Where the pads end: a soft shadow across the chest under them.
  blur(hx, 26, () => { hx.fillStyle = 'rgba(70,70,70,.28)'; hx.beginPath(); hx.ellipse(AX, 520, 210, 34, 0, 0, Math.PI * 2); hx.fill(); });
  // Under the arms, and the sleeve's own shadow on the torso.
  for (const m of [x => x, mx]) blur(hx, 18, () => {
    hx.fillStyle = 'rgba(30,30,30,.55)'; hx.beginPath(); hx.ellipse(m(300), 470, 26, 60, m === mx ? .3 : -.3, 0, Math.PI * 2); hx.fill();
    hx.fillStyle = 'rgba(60,60,60,.35)'; hx.beginPath(); hx.ellipse(m(178), 482, 92, 16, m === mx ? -.4 : .4, 0, Math.PI * 2); hx.fill();
  });
  // Fabric folds: soft dark creases with a light edge beside them.
  const folds = [[350, 600, 400, 760, 22], [372, 820, 432, 900, 16], [676, 590, 620, 750, 22], [650, 830, 596, 905, 16], [470, 760, 494, 930, 10], [560, 700, 540, 880, 10],
    [150, 330, 212, 420, 12], [874, 330, 812, 420, 12]];
  for (const [x1, y1, x2, y2, w] of folds) {
    blur(hx, w * .7, () => { hx.strokeStyle = 'rgba(40,40,40,.32)'; hx.lineWidth = w; hx.lineCap = 'round'; hx.beginPath(); hx.moveTo(x1, y1);
      hx.quadraticCurveTo((x1 + x2) / 2 + (x2 > x1 ? -20 : 20), (y1 + y2) / 2, x2, y2); hx.stroke(); });
  }
  // Inside of the back of the jersey, seen through the neck opening.
  hx.fillStyle = 'rgba(25,25,25,.72)'; hx.fill(neckHole);
  blur(hx, 8, () => { hx.strokeStyle = 'rgba(40,40,40,.4)'; hx.lineWidth = 10; hx.stroke(vOuter); });
  // An inner shadow along the edge of the garment.
  blur(hx, 14, () => { hx.strokeStyle = 'rgba(30,30,30,.5)'; hx.lineWidth = 26; hx.stroke(body); });
  hx.restore();

  // Highlights: white light on the tops of the pads and the chest, and along the folds.
  const [hl, lx] = canvas();
  lx.save(); lx.clip(body);
  for (const m of [x => x, mx]) blur(lx, 30, () => {
    lx.fillStyle = 'rgba(255,255,255,.55)'; lx.beginPath(); lx.ellipse(m(250), 222, 90, 36, m === mx ? .45 : -.45, 0, Math.PI * 2); lx.fill();
    lx.fillStyle = 'rgba(255,255,255,.14)'; lx.beginPath(); lx.ellipse(m(400), 380, 80, 120, 0, 0, Math.PI * 2); lx.fill();
  });
  for (const [x1, y1, x2, y2, w] of folds) blur(lx, w * .6, () => {
    const d = x2 > x1 ? 14 : -14; lx.strokeStyle = 'rgba(255,255,255,.22)'; lx.lineWidth = w * .7; lx.lineCap = 'round';
    lx.beginPath(); lx.moveTo(x1 + d, y1); lx.quadraticCurveTo((x1 + x2) / 2 + d - (x2 > x1 ? 20 : -20), (y1 + y2) / 2, x2 + d, y2); lx.stroke(); });
  lx.restore();

  // Linework
  const [ln, nx] = canvas();
  nx.lineJoin = 'round'; nx.lineCap = 'round';
  nx.strokeStyle = 'rgba(18,18,20,.55)'; nx.lineWidth = 2.2; nx.stroke(sleeveSeam); nx.stroke(sideSeam);
  nx.setLineDash([5, 4]); nx.strokeStyle = 'rgba(18,18,20,.4)'; nx.lineWidth = 1.4; nx.stroke(cuffStitch);
  const stitchV = both((p, m) => { p.moveTo(m(418), 150); p.bezierCurveTo(m(444), 206, m(476), 276, AX, 338); });
  nx.stroke(stitchV); nx.setLineDash([]);
  nx.strokeStyle = 'rgba(18,18,20,.6)'; nx.lineWidth = 2; nx.stroke(vOuter); nx.stroke(vInner);
  nx.strokeStyle = 'rgba(18,18,20,.9)'; nx.lineWidth = 4; nx.stroke(body);

  // Shading and highlights are soft, so they ship at 1x (1024): the renderer stretches every layer onto the frame.
  const half = c => { const h = document.createElement('canvas'); h.width = h.height = 1024; const x = h.getContext('2d');
    x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, 1024, 1024); return h; };
  return [['silhouette', sil], ['shading', half(sh)], ['highlights', half(hl)], ['linework', ln]].map(([n, c]) => [n, c.toDataURL('image/png')]);
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const layers = await page.evaluate(drawing, { HALF });
  await browser.close();
  fs.mkdirSync(OUT, { recursive: true });
  for (const [name, url] of layers) {
    const file = path.join(OUT, name + '.png');
    fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
    console.log('wrote ' + path.relative(process.cwd(), file) + ' (' + Math.round(fs.statSync(file).size / 1024) + ' KB)');
  }
})();
