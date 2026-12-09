// One-off: drives the v50 build to produce a realistic v50 save (test/fixtures/v50-save.json), the last format before
// the final is still the NGA Championship: a whole first season played through its final.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v50-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'startPatch', 'startNaming', 'MILESTONES'] });
const S = api.newSave(5050);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const started = api.startPatch(S, { minAnnual: 1, maxYears: 8, exclude: [], authority: 'sign' }) + ' ' + api.startNaming(S, { minAnnual: 1, maxYears: 25, exclude: [], authority: 'sign' });
while (api.cur(S).tick <= api.MILESTONES.review) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v50-save.json'), JSON.stringify(S));
console.log('v50 save: tick', api.cur(S).tick, 'talks', started, 'final', S.seasons[0].postseason?.rounds?.[3]?.name, 'history', S.history.length, S.league.news.filter(n => /NGA Championship/.test(n.text)).length + ' news');
