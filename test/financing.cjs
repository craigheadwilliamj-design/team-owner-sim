const {loadGame}=require('./harness'),file=require('path').join(__dirname,'..','Gridiron-Empire-12.html');
const exportNames='save newSave claimClub start:()=>menuOpen=false navigate advance cur homeOffersOf signDeal openTalks announceHomeBuild validateSave stadiumView financesView siteDecision signVenue stadiumOffers venueReview offerDialog venueYear venueDebtWeek serviceVenue changeVenueLoan venueOptions processHomeBuild syncNewProjects openProject weekLines'.split(' ');
const load=embedded=>loadGame(file,{exportNames,embedded});
function ok(x,msg){if(!x)throw Error(msg)}
function valid(a){const errors=a.validateSave(a.save);ok(!errors.length,errors.join())}
const a=load().api,S=a.save;
Object.assign(S,a.newSave(11));a.claimClub(S,'club-28',{name:'William',fortune:'family'});a.advance(S);
const o=a.homeOffersOf(S).find(o=>o.name.includes('Channel')),id=o.id;
// Set infrastructure to recreate the $1.29B Tampa proposal.
S.world.sites[o.siteId].infraTrue+=25;S.finance.ownerCash=500;S.stadium.homeMood=100;a.openTalks(S,id);S.stadium.deals[id].sheet.amount=490;a.signDeal(S,id);
ok(a.announceHomeBuild(S,{site:id,design:'showpiece',ballot:true,campaign:'modest',funding:'mix'})==='ok','file');
const H=S.stadium.homeBuild,P=S.world.projects[H.projectId];
ok(P.deposit===80&&S.finance.ownerCash===500-H.paid.owner,'deposit');
for(let i=0;i<4;i++)a.advance(S);
ok(H.status==='land'&&!a.signVenue(S,'long'),'no early borrowing');
for(const key of ['fast','fast']){ok(a.siteDecision(S,key),'close');a.advance(S)}
ok(!a.siteDecision(S,'start'),'financing required');
const snap=JSON.stringify(S),q=a.stadiumOffers(S,H);
ok(q.share===800&&q.offers.length===4&&q.share===P.budget-490&&q.offers[3].cash===0,'city cap');
ok(!a.offerDialog(S,H).includes('NaN')&&JSON.stringify(S)===snap,'pure forecasts');
console.log('Tampa',P.budget,P.deposit,q.offers.map(x=>[x.key,x.left,x.annual,x.poor]));
for(const offer of q.offers){
 const b=load(snap).api,R=b.save,F=R.finance,T=R.stadium.homeBuild,proj=R.world.projects[T.projectId];
 if(offer.left<0){ok(!b.signVenue(R,offer.key),'unaffordable');F.ownerCash=offer.cash+10}
 const before=F.ownerCash;
 ok(b.signVenue(R,offer.key)&&!b.signVenue(R,offer.key),'one contract');
 ok(Math.abs(before-F.ownerCash-offer.cash)<.01&&proj.funding.owner+proj.funding.venue===q.share,'cash matches');
 valid(b);ok(!b.stadiumView('newstadium').includes('NaN'),'project view');
 if(!offer.n.principal){ok(!F.venueNotes,'all cash');continue}
 const n=F.venueNotes[0];ok(n.drawn>0&&n.drawn<n.principal&&!b.venueDebtWeek(R),'first draw');
 for(let i=b.cur(R).number;i<T.opens;i++){
  b.venueYear(R);
  if(i+1<T.opens){b.cur(R).number++;b.syncNewProjects(R)}
 }
 b.openProject(R,T,R.world.leases[Object.keys(R.world.leases)[0]].stadiumId);
 ok(n.balance===offer.opening&&n.drawn===n.principal&&n.status==='repaying','matches forecast');
 const trial={...n};for(let i=0;i<offer.n.years*20;i++)b.serviceVenue(trial);
 ok(trial.balance===0&&trial.status==='repaid'&&Math.abs(trial.paid-n.principal-offer.interest)<.011,'amortization');
 F.clubCash=0;ok(!b.changeVenueLoan(R,n.id,'full'),'no overdraft');
 F.clubCash=5000;
 ok(b.changeVenueLoan(R,n.id,'part')&&b.changeVenueLoan(R,n.id,'refi')&&!b.changeVenueLoan(R,n.id,'refi'),'refinance once');
 ok(b.changeVenueLoan(R,n.id,'full')&&!b.venueDebtWeek(R),'paid off');
}
const game=load(snap),c=game.api,Z=c.save;c.start();c.navigate('newstadium');
game.clickButton({sitecheck:'open'});game.clickButton({venuepick:'long'});game.clickButton({venuesign:'long'});
ok(Z.finance.venueNotes?.length===1,'signed via UI');valid(c);
const d=load(JSON.stringify(Z)).api;valid(d);
ok(d.financesView().includes('Undrawn'),'construction portfolio');
console.log('Financing checks passed');
