const {loadGame}=require('./harness'),file=require('path').join(__dirname,'..','Gridiron-Empire-11.html');
const exportNames='save newSave claimClub advance cur SEASON_TICKS homeOffersOf signDeal openTalks homeBuildTerms announceHomeBuild validateSave ballotDate stadiumView'.split(' ');
const load=embedded=>loadGame(file,{exportNames,embedded}).api;
const a=load(),S=a.save;
Object.assign(S,a.newSave(11));a.claimClub(S,'club-28',{name:'William',fortune:'family'});
function ok(v,msg){if(!v)throw Error(msg)}
const site=a.homeOffersOf(S)[2].id;
a.advance(S);a.openTalks(S,site);S.stadium.deals[site].sheet.amount=490;
a.signDeal(S,site);
const opts={site,ballot:true,design:'showpiece',campaign:'modest',funding:'mix'};
function run(t){
 const b=load(JSON.stringify(S)),R=b.save;
 ok(b.cur(R).tick===t,'start');
 R.finance.ownerCash=4000;R.stadium.homeMood=100;
 const T=b.homeBuildTerms(R,opts);
 ok(T.voteWeek===t+4&&T.costs.publicMoney===490,'terms '+t+' '+T);
 ok(b.announceHomeBuild(R,opts)==='ok','announce');
 const year=b.cur(R).number;
 let game=b;
 for(let i=0;i<4;i++){
   game.advance(game.save);
   if(game.cur(game.save).tick===0){
     ok(game.save.stadium.homeBuild.voteWeek===t+4-a.SEASON_TICKS,'carry');
     game=load(JSON.stringify(game.save));
     game.advance(game.save);
   }
   const H=game.save.stadium.homeBuild;
   ok(H?.status===(i===3?'land':'vote'),'result '+t+' '+i);
   ok(!game.validateSave(game.save).length,game.validateSave(game.save).join());
   if(i===3)ok(H.opens===null&&game.cur(game.save).number===year+Number(t+4>a.SEASON_TICKS),'opening');
 }
 console.log('Vote from '+t+' after '+b.ballotDate(T.voteWeek));
}
for(let t=1;t<=a.SEASON_TICKS;t++){
 if([6,48,49,52].includes(t))run(t);
 if(t<a.SEASON_TICKS)a.advance(S);
}
