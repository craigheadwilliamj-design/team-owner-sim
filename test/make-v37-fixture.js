// One-off: drives the v37 build to produce a realistic v37 save (test/fixtures/v37-save.json), the last format before
// AI clubs could build new stadiums at home: Cincinnati through a full first season and into the offseason.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v37-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'MILESTONES'] });
const S = api.newSave(3737);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v37-save.json'), JSON.stringify(S));
console.log('v37 save: tick', api.cur(S).tick, 'stadium keys', Object.keys(S.stadium).join(','));
