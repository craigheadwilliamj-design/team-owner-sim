// One-off: drives the v69 build to produce a realistic v69 save (test/fixtures/v69-save.json), the last format before
// a new hire's promises counted only his own games. Cincinnati owns the club, plays season 1, fires the head coach
// after the regular season and hires a new one at the February review.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v69-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'fireStaff', 'interview', 'hire', 'jumpTo'] });
const S = api.newSave(6969);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
api.jumpTo(S, 24);
console.log('fire', api.fireStaff(S, 'hc'));
const c = S.staff.market.hc[0];
api.interview(S, 'hc', c.id);
console.log('hire', api.hire(S, 'hc', c.id), c.name, c.commitments.map(x => x.type).join(','));
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v69-save.json'), JSON.stringify(S));
console.log('v69 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'track games', S.staff.track.games);
