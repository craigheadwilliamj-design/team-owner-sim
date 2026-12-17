// Run with node test/stadium-studio.js after building the page.
'use strict';
const assert=require('node:assert/strict');
const {loadGame}=require('./harness');
const {api:g}=loadGame(require('node:path').join(__dirname,'..','index.html'),{exportNames:[
 'newSave','clubs','claimClub','FORTUNES','focusSite','designerPanel','openTalks','dealOf','signDeal','studioQuote','studioSpec','saveDesign','designChoice','homeBuildCosts','relocationCosts','validateSave','readSaveFile','costEstimate'
]});
const S=g.newSave(711);
assert.equal(g.claimClub(S,g.clubs.find(t=>t.nickname==='Tridents').id,{name:'Test Owner',fortune:Object.keys(g.FORTUNES)[0]}),'ok');
const site=g.focusSite(S,'home');
assert.match(g.designerPanel(S,site),/Open Stadium Studio/);
assert.equal(g.openTalks(S,site.id),'ok');
g.dealOf(S,site.id).sheet.amount=490;
assert.equal(g.signDeal(S,site.id),'ok');
const plan={roof:'dome',surface:'hybrid',seats:50123,suites:40,concessions:'expanded',plaza:false,quality:{structure:'enhanced',seating:'standard',technology:'premium',hospitality:'standard'},extras:85};
assert.equal(g.studioQuote(S,site,plan,490).error,'');
assert.ok(g.studioQuote(S,site,{...plan,seats:site.maxSeats+1},490).error);
const spec=g.studioSpec(plan,'Channel',{roof:9,board:2});
const id=g.saveDesign(S,spec);
const filed=g.designChoice(S,id);
const cost=g.homeBuildCosts(S,{site:site.id,design:id,ballot:true},true);
assert.equal(cost.seats,50123);
assert.equal(cost.build,g.costEstimate(spec,site).total);
assert.equal(cost.publicMoney,490);
assert.equal(g.dealOf(S,site.id).status,'signed');
const away=g.focusSite(S,'away');
assert.equal(g.relocationCosts(S,away,true,S.club,filed).build,g.costEstimate(spec,away).total);
const restored=g.readSaveFile(JSON.stringify(S));
assert.deepEqual(g.validateSave(restored),[]);
assert.deepEqual(g.designChoice(restored,id).studio,spec.studio);
spec.studio.model.board=6;
assert.equal(g.saveDesign(S,spec),id);
assert.equal(filed.studio.model.board,2);
console.log('Stadium Studio pricing, pledge, snapshots and save round trip passed.');
