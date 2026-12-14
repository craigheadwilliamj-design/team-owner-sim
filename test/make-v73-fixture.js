// One-off: drives the v73 build to produce a realistic v73 save, the last format before term-sheet talks.
// test/fixtures/v73-save.json stops at the second season's league year, with the owner on Cincinnati (club-06), talks
// under way with one city and a visit planned that asks for more time.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v73-season-desk.html'), { exportNames: ['newSave', 'cur', 'claimClub', 'jumpTo', 'advance', 'offersOf', 'openTalks', 'authorizeVisit'] });
const S = api.newSave(7374);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).number < 2) api.advance(S);
api.jumpTo(S, 31);
const open = api.offersOf(S).filter(x => x.status === 'open');
console.log('talks', api.openTalks(S, open[0].id, { ask: 0.2, give: 'both', approach: 'partner' }));
console.log('visit', api.authorizeVisit(S, open[1].id, { who: 'president', discretion: 'quiet', ask: 'deadline', signal: 'serious' }));
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v73-save.json'), JSON.stringify(S));
console.log('v73-save.json', 'season', api.cur(S).number, 'tick', api.cur(S).tick, 'schema', S.schemaVersion);
