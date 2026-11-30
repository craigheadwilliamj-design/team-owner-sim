// One-off: drives the v26 build to produce a realistic v26 save (test/fixtures/v26-save.json): Cincinnati in season 2
// with a decided first-refusal meeting on the books, so the upgrade can show league meetings carry over.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v26-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur'] });
const S = api.newSave(2626);
S.club = 'club-06';
while (api.cur(S).number < 2 || api.cur(S).tick < 3) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v26-save.json'), JSON.stringify(S));
console.log('v26 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'meeting', JSON.stringify(S.league.meeting && { kind: S.league.meeting.kind, status: S.league.meeting.status }));
