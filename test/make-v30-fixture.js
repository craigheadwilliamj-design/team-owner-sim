// One-off: drives the v30 build to produce a realistic v30 save (test/fixtures/v30-save.json): Cincinnati partway through
// season 1 with the training facility built, the plane under construction and the development center declined,
// so the upgrade can show built facilities become tier 1 and the rest keep their status.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v30-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'fundProject', 'declineProject'] });
const S = api.newSave(3030);
S.club = 'club-06';
S.finance.ownerCash = 1000;
api.fundProject(S, 'facility', 'owner');
api.fundProject(S, 'rehab', 'owner');
api.declineProject(S, 'devcenter');
while (api.cur(S).tick < 12) api.advance(S);
api.fundProject(S, 'plane', 'owner');
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v30-save.json'), JSON.stringify(S));
console.log('v30 save: tick', api.cur(S).tick, S.finance.projects.map(p => p.id + ':' + p.status).join(' '));
