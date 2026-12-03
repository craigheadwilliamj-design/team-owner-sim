// One-off: drives the v34 build to produce a realistic v34 save (test/fixtures/v34-save.json), the last format before
// the AGC's new palettes: Cincinnati through a full first season and into the offseason, with free edits that keep
// Buffalo's default colors (a new name) and give Miami colors of the player's own, and a rename for Cincinnati that
// keeps its colors, so the save holds brand records that carry the old default colors and ones that do not.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v34-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'customizeClub', 'rebrandClub', 'brandOf', 'MILESTONES'] });
const S = api.newSave(3434);
const a = api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), nickname: 'Bison' });
const b = api.customizeClub(S, 'club-02', { ...api.brandOf('club-02'), primary: '#0b3d91', secondary: '#ff6f61' });
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
const c = api.rebrandClub(S, { ...api.brandOf('club-06'), nickname: 'Legion', abbr: 'CIN' });
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v34-save.json'), JSON.stringify(S));
console.log('v34 save: tick', api.cur(S).tick, 'edits', a, b, 'rebrand', c, 'brands', S.brands.map(x => x.kind + ':' + x.club + ':' + x.to.nickname + ':' + x.to.primary).join(', '));
