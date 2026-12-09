// One-off: drives the v56 build to produce a realistic v56 save (test/fixtures/v56-save.json), the last format in
// which a site offer was also the land. Cincinnati owns the club; the league plays on until a club has moved into a
// stadium it built on an offer's site and another club's build is under way.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v56-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub'] });
const S = api.newSave(5656);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
const built = () => Object.values(S.world.stadiums).some(st => st.history.some(h => h.kind === 'opened') && S.relocations.some(e => e.destination.id === st.marketId));
const building = () => S.builds.length > 0;
for (let guard = 0; guard < 4000 && !(built() && building()); guard++) api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v56-save.json'), JSON.stringify(S));
console.log('v56 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'built', built(), 'building', building(),
  'offers', S.world.sites.length, 'relocations', S.relocations.map(e => e.club + '->' + e.destination.id + ' ' + e.siteId).join(', '),
  'builds', S.builds.map(b => b.club + '->' + b.siteId).join(', '));
