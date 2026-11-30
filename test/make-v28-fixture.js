// One-off: drives the v28 build to produce a realistic v28 save (test/fixtures/v28-save.json): Cincinnati in Week 2
// of season 1 with an interim head coach after a firing and this season's TV offers locked in, so the upgrade can show
// both carry over.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v28-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'fireStaff', 'lockRights'] });
const S = api.newSave(2828);
S.club = 'club-06';
while (api.cur(S).tick < 2) api.advance(S);
console.log('fire hc', api.fireStaff(S, 'hc'));
api.lockRights(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v28-save.json'), JSON.stringify(S));
console.log('v28 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'interim', S.staff.clubs['club-06'].hc.interim);
