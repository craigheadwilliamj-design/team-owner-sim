// One-off: drives the v27 build to produce a realistic v27 save (test/fixtures/v27-save.json): Cincinnati in Week 2
// of season 1 with this season's TV rights open and one offer in, so the upgrade can show open contests carry over.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v27-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'submitBid'] });
const S = api.newSave(2727);
S.club = 'club-06';
while (api.cur(S).tick < 2) api.advance(S);
const C = S.league.contests.find(c => c.status === 'open' && c.holder !== 'club-06');
console.log('bid on', C.marketId, api.submitBid(S, C.marketId, 5, 5, false));
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v27-save.json'), JSON.stringify(S));
console.log('v27 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'open contests', S.league.contests.filter(c => c.status === 'open').length);
