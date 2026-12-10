// One-off: drives the v63 build to produce a realistic v63 save (test/fixtures/v63-save.json), the last format before
// events, major event bidding, partner packages and developments. Cincinnati owns the club, bought its building from
// the city with a mortgage in season 2, and has signed what tenant it could; the save is in season 3, so the first
// Leagues' Cup to be bid for is three seasons out.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v63-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'propertyDeal', 'tenantProspects', 'offerLease'] });
const S = api.newSave(6363);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1500;
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 2 && api.cur(S).tick >= 3); guard++) api.advance(S);
console.log('buy', api.propertyDeal(S, 'buy', 'loan'));
for (const p of api.tenantProspects(S).filter(x => !x.block)) for (const preset of ['standard', 'partnership']) { const r = api.offerLease(S, p.org.id, preset); console.log('offer', p.org.name, preset, r.result); if (r.result !== 'declined') break; }
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 3 && api.cur(S).tick >= 3); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v63-save.json'), JSON.stringify(S));
console.log('v63 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'org leases', Object.values(S.world.leases).filter(l => l.org).length);
