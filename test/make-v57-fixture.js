// One-off: drives the v57 build to produce a realistic v57 save (test/fixtures/v57-save.json), the last format in
// which a stadium's capacity was a number of its own. Cincinnati owns the club and has finished three improvements
// to its building (boards and concourses, premium levels, plaza) and an upper deck; the league plays on until a club
// has moved and left a building behind.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v57-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'fundProject'] });
const S = api.newSave(5757);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1000;
for (const id of ['upgrade', 'suites', 'plaza', 'seats']) console.log(id, api.fundProject(S, id, 'owner'));
const left = () => S.world.markets.some(m => m.leftBehind);
for (let guard = 0; guard < 4000 && !(left() && api.cur(S).number >= 3); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v57-save.json'), JSON.stringify(S));
console.log('v57 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'left behind', left(),
  'projects', S.finance.projects.filter(p => p.status === 'active').map(p => p.id).join(','), 'capacity', S.world.stadiums[S.world.leases[S.world.homes['club-06']].stadiumId].capacity);
