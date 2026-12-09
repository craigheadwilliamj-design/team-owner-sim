// One-off: drives the v44 build to produce a realistic v44 save (test/fixtures/v44-save.json), the last format
// before two-club markets (Chicago and San Francisco with no stadium sites): Cincinnati partway through the first season, renewals under way.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'main-v44-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'OPEN_MARKETS'] });
const S = api.newSave(4444);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'main-v44-save.json'), JSON.stringify(S));
console.log('v44 save: tick', api.cur(S).tick, 'markets', Object.keys(S.league.markets).length, 'relocation markets', S.world.markets.length);
