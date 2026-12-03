// One-off: drives the v32 build to produce a realistic v32 save (test/fixtures/v32-save.json), the last format before
// the league became the National Gridiron Association: Cincinnati through a full first season and into the offseason,
// so the save holds playoff seeds keyed by the old conference names and finishes naming the old Championship Game.
// Two clubs carry free edits from Customize teams: Buffalo recolored under its old nickname (Bulls), and Detroit renamed
// the Tigers, which is the name Chicago takes by default from v33.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v32-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'customizeClub', 'teamName'] });
const S = api.newSave(3232);
api.customizeClub(S, 'club-01', { nickname: 'Bulls', abbr: 'BUF', primary: '#102a43', secondary: '#f0b429' });
api.customizeClub(S, 'club-22', { nickname: 'Tigers', abbr: 'DET', primary: '#0b3d91', secondary: '#c0c0c0' });
S.club = 'club-06';
while (api.cur(S).tick < 24) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v32-save.json'), JSON.stringify(S));
const P = S.seasons[0].postseason;
console.log('v32 save: tick', api.cur(S).tick, 'seeds', Object.keys(P.seeds).join('/'), 'final', P.rounds[3].name, 'champion', api.teamName(P.champion), 'history', JSON.stringify(S.history));
