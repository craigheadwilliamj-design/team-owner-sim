const {loadGame}=require('./harness'),file=require('path').join(__dirname,'..','Gridiron-Empire-13.html');
const exportNames='save newSave claimClub start:()=>menuOpen=false navigate advance cur homeOffersOf offersOf projectPages stadiumUi stadiumView relocationView validateSave finishMoney review:()=>pendingMoney projectWorkspace'.split(' ');
function ok(v,msg){if(!v)throw Error(msg)}
for(const home of [true,false]){
 const g=loadGame(file,{exportNames}),a=g.api,S=a.save;
 Object.assign(S,a.newSave(11));a.claimClub(S,'club-28',{name:'William',fortune:'family'});a.start();a.advance(S);
 const scope=home?'home':'away',screen=()=>a.projectWorkspace(S,scope,'');
 a.navigate(home?'newstadium':'relocation');
 const sites=home?a.homeOffersOf(S):a.offersOf(S);
 const o=sites.find(x=>home?x.name.includes('Channel'):x.marketId==='orlando')||sites[1];
 const id=o.id,order='data-study="'+id+'"';
 ok(screen().split('Compare sites')[0].includes(order),'directory action '+id);
 g.clickButton({study:id});
 ok(a.review()?.quote.title===o.name,'confirm correct site');
 a.finishMoney(false);ok(!S.stadium.studies.length,'cancel');
 g.clickButton({psite:id});
 ok(a.projectPages[scope]==='scout'&&screen().split('Feasibility study</h3>')[1].includes(order),'scout action');
 g.clickButton({study:id});a.finishMoney(true);
 ok(S.stadium.studies[0]?.siteId===id&&!screen().includes(order),'order once');
 ok(screen().includes('Report in 2 weeks'),'countdown');
 g.clickButton({ppage:'sites'});g.clickButton({studiesonly:scope});
 ok(screen().includes('Show all sites')&&!screen().split('Compare sites')[0].includes('data-study='),'filter');
 a.advance(S);
 ok(screen().includes('Report in 1 week'),'one week');
 a.advance(S);
 ok(screen().includes('View report'),'ready');
 g.clickButton({psite:id});
 ok(screen().includes('Verified site work')&&!screen().includes(order),'report');
 ok(!a.validateSave(S).length,'valid save');
 console.log('Studies passed',scope,o.name);
}