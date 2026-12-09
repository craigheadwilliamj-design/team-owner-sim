// One-off: drives the v46 build to produce a realistic v46 save (test/fixtures/v46-save.json), the last format before
// the record's stadium names come in: Cincinnati partway through the first season with its own stadium named, a few rivals named.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v46-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'startPatch', 'startNaming'] });
const S = api.newSave(4646);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const started = api.startPatch(S, { minAnnual: 1, maxYears: 8, exclude: [], authority: 'sign' }) + ' ' + api.startNaming(S, { minAnnual: 1, maxYears: 25, exclude: [], authority: 'sign' });
for (let i = 0; i < 14; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v46-save.json'), JSON.stringify(S));
console.log('v46 save: tick', api.cur(S).tick, 'talks', started, 'naming', JSON.stringify(S.finance.naming.deal ?? S.finance.naming.status), 'rivals named', Object.keys(S.league.naming).length);
