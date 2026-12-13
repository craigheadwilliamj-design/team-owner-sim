// One-off: drives the v71 build to produce a realistic v71 save, the last format before head coaches had careers and
// hidden traits. test/fixtures/v71-save.json stops after Week 6; the owner has fired the head coach and interviewed
// one candidate (the old one-shot interview), so an open search carries over.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v71-season-desk.html'), { exportNames: ['newSave', 'cur', 'claimClub', 'jumpTo', 'fireStaff', 'interview'] });
const S = api.newSave(7172);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
api.jumpTo(S, 6);
api.fireStaff(S, 'hc');
api.interview(S, 'hc', S.staff.market.hc[0].id);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v71-save.json'), JSON.stringify(S));
console.log('v71-save.json', 'season', api.cur(S).number, 'tick', api.cur(S).tick, 'schema', S.schemaVersion);
