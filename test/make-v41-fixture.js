// One-off: drives the v41 build to produce a realistic v41 save (test/fixtures/v41-save.json), the last format before
// Detroit took its new name (Voyageurs): Cincinnati partway through the first season, with a free edit that recolors
// Detroit under its old nickname (Wolves).
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v41-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'customizeClub', 'brandOf'] });
const S = api.newSave(4141);
const a = api.customizeClub(S, 'club-22', { ...api.brandOf('club-22'), primary: '#1d3b2a', secondary: '#d9c27a' });
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v41-save.json'), JSON.stringify(S));
console.log('v41 save: tick', api.cur(S).tick, 'edit', a, 'brands', JSON.stringify(S.brands));
