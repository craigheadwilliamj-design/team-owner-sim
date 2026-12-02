// One-off: drives the v31 build to produce a realistic v31 save (test/fixtures/v31-save.json): Cincinnati partway
// through season 1 with the training facility at tier 1 and tier 2 under construction, equipment and the family
// center at tier 1, and the cafeteria on a chef-run kitchen at break even, so the upgrade can show built facilities
// start their wear clock and nothing else about them changes.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v31-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'fundProject', 'setCafeteria'] });
const S = api.newSave(3131);
S.club = 'club-06';
S.finance.ownerCash = 2000;
api.fundProject(S, 'facility', 'owner');
api.fundProject(S, 'equipment', 'owner');
api.setCafeteria(S, 2, 'even');
while (api.cur(S).tick < 11) api.advance(S);
api.fundProject(S, 'facility', 'owner');
api.fundProject(S, 'family', 'owner');
while (api.cur(S).tick < 15) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v31-save.json'), JSON.stringify(S));
console.log('v31 save: tick', api.cur(S).tick, S.finance.projects.filter(p => p.level || p.status !== 'proposed').map(p => p.id + ':' + p.status + ':' + p.level).join(' '));
