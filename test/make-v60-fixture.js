// One-off: drives the v60 build to produce a realistic v60 save (test/fixtures/v60-save.json), the last format before
// buildings kept books and borrowing for a new stadium was drawn as it was built. Cincinnati owns the club, its
// building worn, and has asked the voters to help pay for a new one at home; its share is set aside, part of it
// borrowed at once as v60 did.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadGame } = require('./harness');
const { api } = loadGame(path.join(__dirname, 'fixtures', 'v60-season-desk.html'), { exportNames: ['newSave', 'advance', 'cur', 'claimClub', 'announceHomeBuild', 'venueOf'] });
const S = api.newSave(6060);
api.claimClub(S, 'club-06', { name: 'Fixture Owner', fortune: 'family' });
S.finance.ownerCash += 1500;
for (let guard = 0; guard < 4000 && !(api.cur(S).number >= 3 && api.cur(S).tick >= 2); guard++) api.advance(S);
const L = api.venueOf(S, 'club-06'); L.condition = 'Worn';
const debt = S.finance.debt;
console.log('announce', api.announceHomeBuild(S, { location: 'downtown', design: 'standard', share: .25, campaign: 'modest', funding: 'mix' }), 'borrowed', +(S.finance.debt - debt).toFixed(2));
api.advance(S);
S.revision = 100;
fs.writeFileSync(path.join(__dirname, 'fixtures', 'v60-save.json'), JSON.stringify(S));
console.log('v60 save: season', api.cur(S).number, 'tick', api.cur(S).tick, 'home build', S.stadium.homeBuild?.status, 'paid', JSON.stringify(S.stadium.homeBuild?.paid));
