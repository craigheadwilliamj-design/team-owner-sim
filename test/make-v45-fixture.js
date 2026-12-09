// One-off: drives the v45 build to produce a realistic v45 save (test/fixtures/v45-save.json), the last format before
// the other clubs sell their stadiums' names: Cincinnati partway through the first season, a few rivals with patches.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v45-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'startPatch'] });
const S = api.newSave(4545);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const started = api.startPatch(S, { minAnnual: 1, maxYears: 8, exclude: [], authority: 'sign' });
for (let i = 0; i < 10; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v45-save.json'), JSON.stringify(S));
console.log('v45 save: tick', api.cur(S).tick, 'talks', started, 'patch', JSON.stringify(S.finance.patch.deal ?? S.finance.patch.status));
