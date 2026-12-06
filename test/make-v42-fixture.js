// One-off: drives the v42 build to produce a realistic v42 save (test/fixtures/v42-save.json), the last format before
// the NGC's new palettes: Cincinnati partway through the first season, with free edits that keep Chicago's old default
// colors (a new name) and give Green Bay colors of the player's own, so the save holds brand records that carry the old
// default colors and ones that do not.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v42-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'customizeClub', 'brandOf'] });
const S = api.newSave(4242);
const a = api.customizeClub(S, 'club-21', { ...api.brandOf('club-21'), nickname: 'Cougars' });
const b = api.customizeClub(S, 'club-23', { ...api.brandOf('club-23'), primary: '#0b3d91', secondary: '#ff6f61' });
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v42-save.json'), JSON.stringify(S));
console.log('v42 save: tick', api.cur(S).tick, 'edits', a, b, 'brands', JSON.stringify(S.brands));
