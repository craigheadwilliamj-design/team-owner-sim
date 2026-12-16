// node test/stadium-agreements.cjs
const {loadGame}=require('./harness'),page=require('path').join(__dirname,'..','Gridiron-Empire-13.html');
const exportNames='save newSave claimClub start:()=>menuOpen=false ui cur homeOffersOf offersOf stadiumUi projectPages homeBuildTerms homeBuildBlock openTalks signDeal walkDeal cityBlock askCity retentionOffer acceptCity processCity processTalks processHomeBuild validateSave waitingItems navigate stadiumView ownershipDesk relocationView financesView advance upgrade venueOf'.split(' ');
const load=(embedded=null)=>loadGame(page,{exportNames,embedded});
let checks=0;
function check(ok,msg){if(!ok)throw Error(msg);checks++}
const g=load(),a=g.api,S=a.save;
Object.assign(S,a.newSave(11));a.claimClub(S,'club-28',{name:'William',fortune:'family'});
a.start();S.finance.ownerCash=4000;
const id=a.homeOffersOf(S).find(x=>x.name.includes('Channel')).id;
const away=a.offersOf(S).find(x=>x.marketId==='orlando').id;
S.stadium.homeAware=true;
a.venueOf(S,S.club).condition='Worn';
S.finance.projects=S.finance.projects.filter(x=>x.id!=='renovation');
S.finance.projects.push({id:'renovation',status:'proposed',level:0});
a.retentionOffer(S,()=>0);
check(S.stadium.city.offer?.retention,'retention before signing');
S.stadium.city.offer.amount=70;
const offer=JSON.stringify(S.stadium.city);
a.navigate('newstadium');g.clickButton({psite:id});a.stadiumUi.home.design='showpiece';
check(a.openTalks(S,id)==='ok','open talks');
S.stadium.deals[id].sheet.amount=490;
g.clickButton({brief:'city',location:id});g.clickButton({briefdeal:'sign'});
check(S.stadium.deals[id].status==='signed'&&S.stadium.city.status==='none','signature resolves outstanding counteroffer');
check(a.acceptCity(S)==='unavailable'&&a.askCity(S,{ask:.5,approach:'partner'})==='nothing','no overlapping grant');
delete S.stadium.city.retainedSeason;
a.retentionOffer(S,()=>0);
check(S.stadium.city.status==='none'&&!a.homeBuildBlock(S),'clear path to referendum');
check(a.openTalks(S,id)==='busy','cannot renegotiate signed site');
check(a.openTalks(S,away)==='ok','talks elsewhere allowed');
const old=JSON.parse(JSON.stringify(S));
delete old.stadium.workspace;
old.stadium.city=JSON.parse(offer);
old.world.offers.find(x=>x.id===id).publicOffer=510;
const legacy=load(JSON.stringify(old)).api;
check(legacy.save.club===S.club&&legacy.stadiumUi.homeFocus===id,'older save focuses signed site');
check(legacy.save.stadium.city.status==='none'&&legacy.homeOffersOf(legacy.save).find(x=>x.id===id).publicOffer===490,'repair stale grant and amount');
check(legacy.save.stadium.deals[away].status==='open'&&legacy.save.finance.ownerCash===4000,'other talks and owner funds intact');
check(JSON.stringify(legacy.upgrade(legacy.save).save)===JSON.stringify(legacy.save),'migration is idempotent');
const other=JSON.parse(JSON.stringify(old));
delete other.stadium.deals[id];
check(a.upgrade(other).save.stadium.city.offer.amount===70,'unrelated retention');
old.stadium.city.status='agreed';
check(a.upgrade(old).save.stadium.city.status==='agreed','accepted commitments');
const restored=load(JSON.stringify(S)),b=restored.api,R=b.save;
b.start();b.navigate('newstadium');
check(b.stadiumUi.homeFocus===id&&b.stadiumUi.home.design==='showpiece','remember site and design');
check(b.homeBuildTerms(R,b.stadiumUi.home).costs.publicMoney===490,'signed amount in financing');
check(!b.stadiumView('newstadium').includes('Offer expires after'),'signed deadline replaces initial expiration');
for(const html of [b.stadiumView('overview'),b.stadiumView('newstadium'),b.ownershipDesk(),b.relocationView(),b.financesView()]){
 check(html.includes('Channel District')&&html.includes('$490.0M'),'agreement visible');
}
restored.clickButton({psite:b.homeOffersOf(R)[0].id});
check(b.stadiumView('newstadium').includes('different site'),'explain alternate proposal');
const link=b.waitingItems(R).find(x=>x.projectTarget===id);
restored.clickButton({tab:link.route,projectTarget:link.projectTarget,stage:link.stage});
check(b.stadiumUi.homeFocus===id&&b.projectPages.home==='terms','return to exact site');
const rival=JSON.parse(JSON.stringify(R));
check(b.walkDeal(rival,id)==='ok'&&b.cityBlock(rival)===null,'city support after walking');
const expired=JSON.parse(JSON.stringify(R));
expired.stadium.deals[id].lapseAt=0;b.processTalks(expired,()=>.1);
check(expired.stadium.deals[id].status==='lapsed'&&b.cityBlock(expired)===null,'expiry removes restriction');
restored.clickButton({tab:'newstadium',projectTarget:id,stage:'finance'});
const cash=R.finance.ownerCash;
restored.clickButton({},'homeBuild');restored.clickButton({},'confirmGo');
const H=R.stadium.homeBuild;
check(H?.status==='vote'&&H.costs.publicMoney===490&&H.siteId===id,'proposal hits ballot');
check(b.stadiumView('newstadium').includes('on ballot'),'vote progress');
const lost=JSON.parse(JSON.stringify(R));
lost.stadium.homeMood=0;b.cur(lost).tick=H.voteWeek;b.processHomeBuild(lost,()=>0);
check(!lost.stadium.homeBuild&&lost.finance.ownerCash===cash-H.costs.campaign&&lost.stadium.deals[id].status==='signed','failed vote refunds all but campaign');
R.stadium.homeMood=100;
for(let n=0;n<4;n++)b.advance(R);
check(H.status==='land'&&R.stadium.deals[id].status==='signed'&&H.opens===null,'approved before ground');
check(b.stadiumView('newstadium').includes('Public access agreement')&&b.waitingItems(R).some(x=>x.id==='site-control'),'land on desk');
const funds=R.finance.ownerCash;
for(const choice of ['fast','fast','start']){
 restored.clickButton({sitecheck:'open'});check(b.ui.confirm?.kind==='sitecheck','review');
 if(choice==='start'){
   check(R.finance.ownerCash===funds-6&&H.landPlan.extra===6,'only extras charged');
   restored.clickButton({venuepick:'middle'});restored.clickButton({venuesign:'middle'});
 }else restored.clickButton({siteact:choice});
 if(choice!=='start')b.advance(R);
}
check(H.permit&&!R.finance.venueNotes,'undrawn');
for(const key of ['keep','normal']){
 restored.clickButton({sitecheck:'open'});restored.clickButton({permitact:key});
}
for(let n=0;n<10;n++)b.advance(R);
restored.clickButton({sitecheck:'open'});restored.clickButton({siteact:'start'});
check(R.finance.venueNotes.length===1,'one stadium loan');
check(H.status==='building'&&R.stadium.deals[id].status==='used','approved project consumes agreement');
check(R.world.projects[H.projectId].funding.public===490&&b.stadiumView('newstadium').includes('approved'),'funds follow construction');
check(!b.validateSave(R).length,b.validateSave(R).join(', '));
console.log(checks+' stadium agreement checks passed');
