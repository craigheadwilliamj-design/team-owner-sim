// One-off: drives the v25 build to produce a realistic v25 save (test/fixtures/v25-save.json): Cincinnati in the
// offseason of season 3 with its move to Toronto approved and the stadium under construction, so the upgrade can show
// a build from before stadium designs gets the standard design.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v25-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'fileRelocation'] });
const S = api.newSave(2525);
S.club = 'club-06';
while (api.cur(S).number < 3 || api.cur(S).tick < 28) api.advance(S);
const site = S.world.sites.find(x => x.marketId === 'toronto' && x.kind === 'downtown');
if (api.fileRelocation(S, site.id) !== 'ok') throw Error('could not file');
for (const id of Object.keys(S.league.owners)) S.league.meeting.lobby[id] = 3;
while (S.league.meeting.status === 'scheduled') api.advance(S);
if (S.stadium.application.status !== 'approved') throw Error('the vote failed');
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v25-save.json'), JSON.stringify(S));
console.log('v25 save: builds', JSON.stringify(S.builds.map(b => [b.club, b.opens, b.seats])));
