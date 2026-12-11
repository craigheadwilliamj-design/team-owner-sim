// One-off: drives the v68 build to produce a realistic v68 save (test/fixtures/v68-save.json), the last format before
// construction kept a site file. Cincinnati owns the club and, in season 1, started building a new stadium of its own
// with private money on one of the city's sites; the save runs to season 2 with it under construction.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v68-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'announceHomeBuild', 'homeOffersOf'] });
const S = api.newSave(6868);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1500;
for (let guard = 0; guard < 4000 && api.cur(S).tick < 3; guard++) api.advance(S);
const site = api.homeOffersOf(S).find(x => x.status === 'open');
console.log('home build', api.announceHomeBuild(S, { site: site.id, design: 'standard', ballot: false, funding: 'owner' }));
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 2 && api.cur(S).tick >= 3); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v68-save.json'), JSON.stringify(S));
console.log('v68 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'home build', S.stadium.homeBuild?.status, S.stadium.homeBuild?.opens);
