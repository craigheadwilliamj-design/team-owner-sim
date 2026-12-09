// One-off: drives the v55 build to produce a realistic v55 save (test/fixtures/v55-save.json), the last format in
// which each club's lease record was also its stadium. Cincinnati owns the club; the league plays on until a club
// has moved and left its old building behind in an open city, and, if it comes, a club plays in a borrowed home.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v55-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub'] });
const S = api.newSave(5555);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const left = () => S.world.markets.some(m => m.leftBehind), borrowed = () => Object.values(S.world.leases).some(l => l.temporary);
for (let guard = 0; guard < 4000 && !(left() && borrowed()); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v55-save.json'), JSON.stringify(S));
console.log('v55 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'left behind', left(), 'borrowed', borrowed(),
  'owned', Object.values(S.world.leases).filter(l => l.owned).length);
