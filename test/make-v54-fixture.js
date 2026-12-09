// One-off: drives the v54 build to produce a realistic v54 save (test/fixtures/v54-save.json), the last format in
// which the salary cap grew 4% a year: Cincinnati two seasons in, so the cap, salaries and dead money have grown.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v54-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub'] });
const S = api.newSave(5454);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
for (let guard = 0; guard < 200 && api.cur(S).number < 3; guard++) api.advance(S);
for (let i = 0; i < 4; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v54-save.json'), JSON.stringify(S));
console.log('v54 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'cap', S.cap.limit, 'pool', S.fa.pool.length,
  'offers', Object.keys(S.fa.offers).length, 'proposals', S.staff?.proposals?.length);
