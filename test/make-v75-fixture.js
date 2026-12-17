// One-off: drives the v75 build to produce a realistic v75 save, the last format before the steep salary curve.
// test/fixtures/v75-save.json is in the second season's offseason, with the owner on Cincinnati (club-06): its cap
// scale is the old, flat curve's, and its contracts were signed on it.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v75-season-desk.html'), { exportNames: ['newSave', 'cur', 'claimClub', 'advance', 'MILESTONES'] });
const S = api.newSave(7576);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
while (api.cur(S).number < 2) api.advance(S);
while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v75-save.json'), JSON.stringify(S));
console.log('v75-save.json', 'season', api.cur(S).number, 'tick', api.cur(S).tick, 'schema', S.schemaVersion, 'scale', S.cap.scale);
