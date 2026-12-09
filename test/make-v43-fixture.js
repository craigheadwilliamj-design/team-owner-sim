// One-off: drives the v43 build to produce a realistic v43 save (test/fixtures/v43-save.json), the last format before
// jersey patches: Cincinnati partway through the first season, with a stadium naming deal signed under the old
// eighteen-name sponsor list, so the save holds a naming deal the new sponsor pool must leave alone.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v43-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'startNaming'] });
const S = api.newSave(4343);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const started = api.startNaming(S, { minAnnual: 4, maxYears: 25, exclude: [], authority: 'sign' });
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v43-save.json'), JSON.stringify(S));
console.log('v43 save: tick', api.cur(S).tick, 'talks', started, 'naming', JSON.stringify(S.finance.naming.deal ?? S.finance.naming.status));
