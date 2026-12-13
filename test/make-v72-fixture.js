// One-off: drives the v72 build to produce a realistic v72 save, the last format before leases recorded their term.
// test/fixtures/v72-save.json stops after Week 6 of the second season, with the owner on Cincinnati (club-06).
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v72-season-desk.html'), { exportNames: ['newSave', 'cur', 'claimClub', 'jumpTo', 'advance'] });
const S = api.newSave(7273);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).number < 2) api.advance(S);
api.jumpTo(S, 6);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v72-save.json'), JSON.stringify(S));
console.log('v72-save.json', 'season', api.cur(S).number, 'tick', api.cur(S).tick, 'schema', S.schemaVersion);
