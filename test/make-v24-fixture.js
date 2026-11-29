// One-off: drives the v24 build to produce a realistic v24 save (test/fixtures/v24-save.json): Cincinnati in season 1
// holding half the land at a site, so the upgrade can show land and site offers carry over.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v24-season-desk.html'), { exportNames: ['newSave', 'advance', 'buyLand'] });
const S = api.newSave(2424);
S.club = 'club-06';
for (let i = 0; i < 3; i++) api.advance(S);
const site = S.world.sites.find(x => x.status === 'open' && x.landTerms === 'purchase');
for (let q = 0; q < 2; q++) { if (api.buyLand(S, site.id) !== 'ok') throw Error('could not buy'); api.advance(S); }
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v24-save.json'), JSON.stringify(S));
console.log('v24 save: land', JSON.stringify(S.stadium.land));
