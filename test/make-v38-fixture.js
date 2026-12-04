// One-off: drives the v38 build to produce a realistic v38 save (test/fixtures/v38-save.json), the last format before
// the owner set game-day prices: Cincinnati through a full first season and into the offseason.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v38-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'MILESTONES'] });
const S = api.newSave(3838);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v38-save.json'), JSON.stringify(S));
console.log('v38 save: tick', api.cur(S).tick, 'finance keys', Object.keys(S.finance).join(','));
