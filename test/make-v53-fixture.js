// One-off: drives the v53 build to produce a long-run v53 save (test/fixtures/v53-save.json), the last format before
// free agents aged by the same rules as rostered players. Cincinnati's owner sits out eight whole seasons, so the
// league already holds players past 40 who should have retired; partway into the ninth, the league year is still to come.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v53-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'clubs'] });
const S = api.newSave(5353);
S.club = 'club-06';
while (api.cur(S).number < 9) api.advance(S);
for (let i = 0; i < 6; i++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v53-save.json'), JSON.stringify(S));
const old = api.clubs.flatMap(t => S.rosters[t.id]).filter(p => p.age > 40).length;
console.log('v53 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'rostered players past 40', old, 'pool', S.fa.pool.length);
