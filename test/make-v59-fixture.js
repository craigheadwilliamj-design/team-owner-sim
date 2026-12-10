// One-off: drives the v59 build to produce a realistic v59 save (test/fixtures/v59-save.json), the last format before
// construction became development projects. Cincinnati owns the club; another club has a new stadium under way, and
// the owner has two stadium improvements under construction (video boards and the upper deck), a couple of weeks in.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v59-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'fundProject', 'playWeek'] });
const S = api.newSave(5959);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1000;
const building = () => (S.builds ?? []).length + (S.homeBuilds ?? []).filter(b => b.status !== 'failed').length > 0;
for (let guard = 0; guard < 4000 && !(building() && api.cur(S).number >= 3 && api.cur(S).tick >= 2 && api.cur(S).tick < 12); guard++) api.advance(S);
for (const id of ['upgrade', 'seats']) console.log(id, api.fundProject(S, id, id === 'seats' ? 'debt' : 'owner'));
for (let i = 0; i < 2; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v59-save.json'), JSON.stringify(S));
console.log('v59 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'builds', (S.builds ?? []).map(b => b.club).join(','),
  'home builds', (S.homeBuilds ?? []).map(b => b.club + ':' + b.status).join(','), 'projects', S.finance.projects.filter(p => p.status === 'building').map(p => p.id + ':' + p.weeksLeft).join(','));
