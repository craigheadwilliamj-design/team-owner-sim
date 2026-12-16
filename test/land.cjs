const {loadGame}=require('./harness'),file=require('path').join(__dirname,'..','Gridiron-Empire-13.html');
const exportNames='save submitPermit signVenue newSave claimClub start:()=>menuOpen=false navigate advance cur homeOffersOf offersOf signDeal openTalks announceHomeBuild validateSave stadiumView relocationView buyLand sellLand siteDecision landRecord stadiumFunding breakGround landActions workWeek syncNewProjects relocationTerms fileRelocation resolveRelocationVote processBuilds hostReady hostTick'.split(' ');
const load=embedded=>loadGame(file,{exportNames,embedded});
function ok(x,msg){if(!x)throw Error(msg)}
function valid(a){const errors=a.validateSave(a.save);ok(!errors.length,errors.join())}
function setup(){
 const g=load(),a=g.api,S=a.save;Object.assign(S,a.newSave(11));a.claimClub(S,'club-28',{name:'William',fortune:'family'});a.start();
 S.finance.ownerCash=4000;a.advance(S);return g;
}
{
 const a=setup().api,S=a.save,o=a.homeOffersOf(S)[0];o.landTerms='purchase';S.world.sites[o.siteId].issue={text:'landowners',cost:55};
 const opts={site:o.id,ballot:false,design:'standard',funding:'loan'};
 ok(a.buyLand(S,o.id)!=='ok'&&a.announceHomeBuild(S,opts)==='unsigned','approval gate');
 a.openTalks(S,o.id);a.signDeal(S,o.id);
 ok(a.announceHomeBuild(S,opts)==='ok','private agreement');
 const H=a.landRecord(S),L=H.landPlan,P=S.world.projects[H.projectId],cash=S.finance.ownerCash;
 ok(L.lots.length===4&&L.lots.reduce((n,x)=>n+x.base,0)===H.costs.land,'budget');
 ok(a.breakGround(S,H)===false&&!a.siteDecision(S,'start'),'early start');L.due=a.workWeek(S)-1;
 ok(!a.siteDecision(S,'fast')&&a.siteDecision(S,'extend'),'expired');
 for(const k of ['wait','wait','help','city']){
  ok(a.siteDecision(S,k)&&!a.siteDecision(S,k),'close once '+k);
  for(let n=0;n<12&&!a.landActions(S,H).options.length;n++)a.advance(S);
 }
 a.syncNewProjects(S);ok(P.spent===0&&P.stage==='approval'&&L.extra===4,'unspent');valid(a);
 const snap=JSON.stringify(S),f=a.stadiumFunding(S,H);
 ok(f.allIn===P.budget+4&&f.city===0&&f.reservedCash===H.paid.deposit+H.paid.fees&&JSON.stringify(S)===snap,'finance snapshot');
 const b=load(snap).api;
 ok(b.signVenue(b.save,'short')&&!b.signVenue(b.save,'short'),'start once');valid(b);
}
{
 const g=setup(),a=g.api,S=a.save;
 a.cur(S).number=2;
 const o=a.offersOf(S).find(o=>o.marketId==='orlando');
 a.openTalks(S,o.id);a.signDeal(S,o.id);
 const opts={design:'standard'};
 ok(a.fileRelocation(S,o.id,opts)==='unavailable','no city vote');
 g.clickButton({hostvote:o.id});
 const d=S.stadium.deals[o.id];ok(d.host?.due,'scheduled');
 for(let n=0;n<4;n++)a.advance(S);
 ok(d.host.passed!==undefined,'vote resolved');
 d.host.passed=true;
 const r=a.fileRelocation(S,o.id,opts);ok(r==='ok','file '+r);
 for(const p of Object.values(S.league.owners))p.relation=100;
 a.resolveRelocationVote(S);
 const B=a.landRecord(S);ok(B?.destination&&a.relocationView().includes('LAND ACQUISITION'),'league approval');
 a.processBuilds(S,()=>0);a.syncNewProjects(S);ok(!B.moved&&B.opens===null&&S.world.projects[B.projectId].spent===0,'move on hold');
 valid(a);
 for(let tries=0;tries<75&&B.status==='land';tries++){
  const q=a.landActions(S,B);
  if(q.key==='design')ok(a.submitPermit(S,'keep'),'design');else if(q.key==='file')ok(a.submitPermit(S,'study'),'file');else if(q.options[0]?.[0]==='finance')ok(a.signVenue(S,'long'),'sign');else if(q.options.length)ok(a.siteDecision(S,q.options[0][0]),'site');else a.advance(S);
 }
 ok(B.opens>a.cur(S).number&&B.status==='building','move cleared');valid(a);
}
console.log('Private purchase, extension, reload and relocation passed');
