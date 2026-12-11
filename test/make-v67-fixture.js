// One-off: drives the v67 build to produce a realistic v67 save (test/fixtures/v67-save.json), the last format before
// building at home on the city's own sites. Cincinnati owns the club and, in season 1, announced a new stadium of its
// own downtown on the old generic plan (no ballot); the save runs to season 2 with it under construction.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v67-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'announceHomeBuild'] });
const S = api.newSave(6767);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1500;
for (let guard = 0; guard < 4000 && api.cur(S).tick < 3; guard++) api.advance(S);
console.log('home build', api.announceHomeBuild(S, { location: 'downtown', design: 'standard', share: 0, campaign: 'none', funding: 'mix' }));
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 2 && api.cur(S).tick >= 3); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v67-save.json'), JSON.stringify(S));
console.log('v67 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'home build', S.stadium.homeBuild?.status, S.stadium.homeBuild?.opens);
