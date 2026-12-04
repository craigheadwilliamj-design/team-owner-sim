// One-off: drives the v35 build to produce a realistic v35 save (test/fixtures/v35-save.json), the last format before
// four NGC East clubs took new names: Cincinnati through a full first season and into the offseason, with free edits
// that recolor Dallas under its old nickname (Bulls) and rename Miami to Hornets, which is Philadelphia's new name.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v35-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'customizeClub', 'rebrandClub', 'brandOf', 'MILESTONES'] });
const S = api.newSave(3535);
const a = api.customizeClub(S, 'club-17', { ...api.brandOf('club-17'), primary: '#7a1f1f', secondary: '#f2e6c9' });
const b = api.customizeClub(S, 'club-02', { ...api.brandOf('club-02'), nickname: 'Hornets' });
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v35-save.json'), JSON.stringify(S));
console.log('v35 save: tick', api.cur(S).tick, 'edits', a, b, 'brands', S.brands.map(x => x.kind + ':' + x.club + ':' + x.to.nickname + ':' + x.to.primary).join(', '));
