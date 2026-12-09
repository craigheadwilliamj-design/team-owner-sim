// One-off: drives the v44 build to produce a realistic v44 save (test/fixtures/v44-save.json), the last format before
// the other clubs sign jersey patches: Cincinnati partway through the first season with a patch of its own.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v44-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'startPatch'] });
const S = api.newSave(4444);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const started = api.startPatch(S, { minAnnual: 1, maxYears: 8, exclude: [], authority: 'sign' });
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v44-save.json'), JSON.stringify(S));
console.log('v44 save: tick', api.cur(S).tick, 'talks', started, 'patch', JSON.stringify(S.finance.patch.deal ?? S.finance.patch.status));
