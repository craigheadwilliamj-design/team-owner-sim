// One-off: drives the v33 build to produce a realistic v33 save (test/fixtures/v33-save.json), the last format before
// uniforms: Cincinnati through a full first season and into the offseason, with a free edit to Buffalo and a new look
// for Cincinnati, so the save holds brand records of every kind v33 knew.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v33-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'customizeClub', 'rebrandClub', 'brandOf', 'MILESTONES'] });
const S = api.newSave(3333);
api.customizeClub(S, 'club-01', { nickname: 'Bison', abbr: 'BUF', primary: '#102a43', secondary: '#f0b429' });
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
const res = api.rebrandClub(S, { ...api.brandOf('club-06'), primary: '#7a1f2b', secondary: '#d9b25f' });
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v33-save.json'), JSON.stringify(S));
console.log('v33 save: tick', api.cur(S).tick, 'rebrand', res, 'brands', S.brands.map(b => b.kind).join(','));
