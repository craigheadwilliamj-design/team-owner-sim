// One-off: drives the v22 build to produce a realistic v22 save (test/fixtures/v22-save.json): Cincinnati in the
// offseason of season 3 with its move to Toronto approved but not yet made, so the upgrade can show the move keeps its date.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v22-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'fileRelocation'] });
const S = api.newSave(2222);
S.club = 'club-06';
while (api.cur(S).number < 3 || api.cur(S).tick < 28) api.advance(S);
const site = S.world.sites.find(x => x.marketId === 'toronto' && x.kind === 'downtown');
if (api.fileRelocation(S, site.id) !== 'ok') throw Error('could not file');
while (S.league.meeting.status === 'scheduled') api.advance(S);
if (S.stadium.application.status !== 'approved') throw Error('the vote failed; pick another seed');
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v22-save.json'), JSON.stringify(S));
console.log('v22 save: season', api.cur(S).number, 'tick', api.cur(S).tick, '· move to', S.stadium.application.destination.name, 'in season', S.stadium.application.moveSeason);
