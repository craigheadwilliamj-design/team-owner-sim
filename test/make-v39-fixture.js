// One-off: drives the v39 build to produce a realistic v39 save (test/fixtures/v39-save.json), the last format with a
// single alternate uniform and no secondary logos: Cincinnati in designed uniforms with an alternate, Buffalo dressed
// under Customize teams with one too, through a full first season and into the offseason.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v39-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'MILESTONES', 'customizeClub', 'brandDraftOf', 'altFrom', 'byId', 'setLogo'] });
const S = api.newSave(3939);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const dress = (id, f) => { const d = api.brandDraftOf(id); f(d.kits, api.byId.get(id)); d.kitsTouched = true; return api.customizeClub(S, id, d); };
console.log('owner', dress('club-06', (k, t) => { k.home.helmet.decal = 'flames'; k.home.jersey.sleeve = 'chevron'; k.alt = api.altFrom(t, k); k.alt.helmet.shell = '#2d6cdf'; }));
console.log('buffalo', dress('club-01', (k, t) => { k.alt = api.altFrom(t, k); k.away.pants.legs = 'bolt'; }));
api.setLogo(S, 'club-01', 'data:image/png;base64,iVBORw0KGgo=');
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v39-save.json'), JSON.stringify(S));
console.log('v39 save: tick', api.cur(S).tick, 'brands', S.brands.length, 'alt on', S.brands.filter(b => b.to.kits?.alt).map(b => b.club).join(','));
