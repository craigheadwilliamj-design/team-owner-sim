// One-off: drives the v70 build to produce two realistic v70 saves, the last format with a 17-game season over 18
// weeks and a 50-tick clock. test/fixtures/v70-save.json stops at the new league year (tick 28), with a draft and
// deadlines ahead; test/fixtures/v70-midseason-save.json stops after Week 9 of the regular season.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v70-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'jumpTo'] });
const make = (seed, tick, file) => {
  const S = api.newSave(seed);
  api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
  api.jumpTo(S, tick);
  S.revision = 100;
  fs.writeFileSync(path.join(__dirname, 'fixtures', file), JSON.stringify(S));
  console.log(file, 'season', api.cur(S).number, 'tick', api.cur(S).tick, 'completed', api.cur(S).completed);
};
make(7070, 28, 'v70-save.json');
make(7071, 9, 'v70-midseason-save.json');
