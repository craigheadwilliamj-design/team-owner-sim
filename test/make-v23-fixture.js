// One-off: drives the v23 build to produce a realistic v23 save (test/fixtures/v23-save.json): Cincinnati in season 4,
// playing in a borrowed Toronto stadium while its own is built, so the upgrade can show a move in progress carries over.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v23-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'fileRelocation', 'setBridge', 'jumpTo', 'SEASON_TICKS'] });
const S = api.newSave(2323);
S.club = 'club-06';
while (api.cur(S).number < 3 || api.cur(S).tick < 28) api.advance(S);
const site = S.world.sites.find(x => x.marketId === 'toronto' && x.kind === 'downtown');
if (api.fileRelocation(S, site.id) !== 'ok') throw Error('could not file');
while (S.league.meeting.status === 'scheduled') api.advance(S);
if (S.stadium.application.status !== 'approved') throw Error('the vote failed; pick another seed');
api.setBridge(S, 'temp');
api.jumpTo(S, api.SEASON_TICKS + 1);
for (let i = 0; i < 3; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v23-save.json'), JSON.stringify(S));
console.log('v23 save: season', api.cur(S).number, 'week', api.cur(S).completed, '· builds', JSON.stringify(S.builds.map(b => [b.club, b.opens, b.moved])));
