// One-off: drives the v74 build to produce a realistic v74 save, the last format before the Uniform Lab's designer.
// test/fixtures/v74-save.json is in the second season's offseason, with the owner on Cincinnati (club-06). Its brand
// records carry designed uniforms in the old shape: the owner's club in new uniforms with two named alternates (a
// pattern, a yoke, a chevron, logos at the chest and the hip, a flame leg, stirrup socks), and Buffalo dressed on
// Customize teams (custom colors, a decal, letters on the helmet).
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v74-season-desk.html'), { exportNames: ['newSave', 'cur', 'claimClub', 'advance', 'MILESTONES', 'brandDraftOf', 'altFrom', 'byId', 'rebrandClub', 'customizeClub', 'setLogo', 'kitsOk'] });
const S = api.newSave(7475);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).number < 2) api.advance(S);
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
console.log('logo', api.setLogo(S, 'club-06', PNG, 'sub1'));
const d = api.brandDraftOf('club-06'), k = d.kits, t = api.byId.get('club-06');
Object.assign(k.home.helmet, { decal: 'sub1', stripe: 'triple', stripeC: 'w', stripeC2: 'a', finish: 'chrome', maskStyle: 'cage', decalSize: 'large' });
Object.assign(k.home.jersey, { sleeve: 'chevron', yoke: 's', pattern: 'camo', patternC: 'k', strength: 'bold', chestLogo: 'sub1', numFont: 'italic', numOut: 'k', numOut2: 'w', collarStyle: 'notch' });
Object.assign(k.home.pants, { legs: 'flame', legsC: 'a', hipLogo: 'logo', sockStyle: 'stirrup', socksC2: 'w' });
k.alt1 = api.altFrom(t, k, 'alt1'); k.alt1.name = 'Black Out'; Object.assign(k.alt1.jersey, { sleeve: 'stripe3', pattern: 'pinstripe' }); Object.assign(k.alt1.pants, { legs: 'triple', legsC2: '#2d6cdf', sockStyle: 'hoops' });
k.alt2 = api.altFrom(t, k, 'alt2'); k.alt2.name = 'Throwback'; Object.assign(k.alt2.jersey, { sleeve: 'checker', arms: 'w', pattern: 'hex' }); Object.assign(k.alt2.helmet, { decal: 'stars', stripe: 'wide' });
d.kitsTouched = true;
console.log('ok', api.kitsOk(k), 'rebrand', api.rebrandClub(S, d));
const b = api.brandDraftOf('club-01');
Object.assign(b.kits.home.helmet, { shell: '#2d6cdf', decal: 'abbr', decalC: 'w', decalC2: 'k', stripe: 'double' });
Object.assign(b.kits.away.jersey, { sleeve: 'tiger', arms: 'k', pattern: 'fade' });
Object.assign(b.kits.away.pants, { legs: 'bolt', sockStyle: 'bands' });
b.kitsTouched = true;
console.log('custom', api.customizeClub(S, 'club-01', b));
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v74-save.json'), JSON.stringify(S));
console.log('v74-save.json', 'season', api.cur(S).number, 'tick', api.cur(S).tick, 'schema', S.schemaVersion, 'brands', S.brands.length);
