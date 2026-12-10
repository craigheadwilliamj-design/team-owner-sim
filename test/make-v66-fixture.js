// One-off: drives the v66 build to produce a realistic v66 save (test/fixtures/v66-save.json), the last format before
// AI owners' property accounts and moves into standing stadiums. Cincinnati owns the club and bought its building from the city
// with a mortgage in season 2; the save runs to season 3 with the balanced event strategy set.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v66-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'propertyDeal', 'tenantProspects', 'offerLease', 'setVenueStrategy'] });
const S = api.newSave(6666);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1500;
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 2 && api.cur(S).tick >= 3); guard++) api.advance(S);
console.log('buy', api.propertyDeal(S, 'buy', 'loan'));
for (const p of api.tenantProspects(S).filter(x => !x.block)) for (const preset of ['standard', 'partnership']) { const r = api.offerLease(S, p.org.id, preset); console.log('offer', p.org.name, preset, r.result); if (r.result !== 'declined') break; }
console.log('events', api.setVenueStrategy(S, 'balanced'));
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 3 && api.cur(S).tick >= 3); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v66-save.json'), JSON.stringify(S));
console.log('v66 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'org leases', Object.values(S.world.leases).filter(l => l.org).length);
