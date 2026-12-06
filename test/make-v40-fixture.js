// One-off: drives the v40 build to produce a realistic v40 save (test/fixtures/v40-save.json), the last format
// without Honolulu, Halifax and Anchorage: Cincinnati partway through the first season, renewals under way.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v40-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'OPEN_MARKETS'] });
const S = api.newSave(4040);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v40-save.json'), JSON.stringify(S));
console.log('v40 save: tick', api.cur(S).tick, 'markets', Object.keys(S.league.markets).length, 'relocation markets', S.world.markets.length);
