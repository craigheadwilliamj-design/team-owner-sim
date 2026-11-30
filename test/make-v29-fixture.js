// One-off: drives the v29 build to produce a realistic v29 save (test/fixtures/v29-save.json): Cincinnati in Week 3
// of season 1 inside the trade window, with any GM trade idea left on the desk, so the upgrade can show it carries over.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v29-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur'] });
const S = api.newSave(2929);
S.club = 'club-06';
while (api.cur(S).tick < 3) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v29-save.json'), JSON.stringify(S));
console.log('v29 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'proposals', S.staff.proposals.length);
