// One-off: drives the v51 build to produce a realistic v51 save (test/fixtures/v51-save.json), the last format before
// Edmonton, Ottawa, Memphis and the two-club markets: Cincinnati partway through the first season, renewals under way.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v51-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'startPatch', 'startNaming', 'MILESTONES'] });
const S = api.newSave(5151);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const started = api.startPatch(S, { minAnnual: 1, maxYears: 8, exclude: [], authority: 'sign' }) + ' ' + api.startNaming(S, { minAnnual: 1, maxYears: 25, exclude: [], authority: 'sign' });
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v51-save.json'), JSON.stringify(S));
console.log('v51 save: tick', api.cur(S).tick, 'talks', started, 'markets', Object.keys(S.league.markets).length, 'relocation markets', S.world.markets.length);
