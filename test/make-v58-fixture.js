// One-off: drives the v58 build to produce a realistic v58 save (test/fixtures/v58-save.json), the last format before
// designs were specs with quality tiers and the owner could keep designs of their own. Cincinnati owns the club with
// improvements in its building; the league plays on until another club has a new stadium under way (by preset key).
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v58-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'fundProject'] });
const S = api.newSave(5858);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1000;
for (const id of ['upgrade', 'suites']) console.log(id, api.fundProject(S, id, 'owner'));
const building = () => (S.builds ?? []).length + (S.homeBuilds ?? []).length > 0;
for (let guard = 0; guard < 4000 && !(building() && api.cur(S).number >= 3); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v58-save.json'), JSON.stringify(S));
console.log('v58 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'builds', (S.builds ?? []).map(b => b.club + ':' + b.design).join(','),
  'home builds', (S.homeBuilds ?? []).map(b => b.club + ':' + b.design + ':' + b.status).join(','));
