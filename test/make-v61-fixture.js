// One-off: drives the v61 build to produce a realistic v61 save (test/fixtures/v61-save.json), the last format before
// buildings wore and game-day money followed the seats, suites, stands and lots built. Cincinnati owns the club and,
// in season 2, has bought its building from the city with a mortgage.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v61-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'propertyDeal'] });
const S = api.newSave(6161);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1500;
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 2 && api.cur(S).tick >= 3); guard++) api.advance(S);
console.log('buy', api.propertyDeal(S, 'buy', 'loan'));
api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v61-save.json'), JSON.stringify(S));
console.log('v61 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'loans', Object.keys(S.world.loans).length);
