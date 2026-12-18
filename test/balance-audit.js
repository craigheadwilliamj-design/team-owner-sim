'use strict';
// Optional 25-season all-AI balance diagnostic, not part of the routine test suite.
// Run: node test/balance-audit.js 724 25 > balance-724.log
// YEAR rows are opening-day snapshots; FINAL includes regular-season cap checks,
// game injury rates (per active-player game exposure, including playoffs), and camp injuries separately.
const {loadGame}=require('./harness');
const seed=Number(process.argv[2]||724), years=Number(process.argv[3]||25);
const ages={},pos={},tiers={},camp={n:0,exposure:0};
const ageGroup=p=>p.age<=26?'21–26':p.age<=29?'27–29':p.age<=32?'30–32':'33+';
function bucket(obj,key){return obj[key]??=( {n:0,exposure:0,weeks:0} );}
function injuryHook(S,id,p){const t=api.cur(S).tick;if(t>=api.MILESTONES.camp){camp.n++;return;} for(const b of [bucket(ages,ageGroup(p)),bucket(pos,p.pos)]){b.n++;b.weeks+=p.out;} tiers[p.injury.tier]=(tiers[p.injury.tier]??0)+1;}
function exposureHook(S,units,games){for(const id of new Set(games.flatMap(g=>[g.home,g.away]))){for(const p of Object.values(units[id].chart).flat().filter(p=>!p.out)){bucket(ages,ageGroup(p)).exposure++;bucket(pos,p.pos).exposure++;}}}
function campHook(S){camp.exposure+=Object.values(S.rosters).flat().filter(p=>!p.out&&!p.ir&&!p.holdout).length;}
const {api}=loadGame(__dirname+'/../season-desk.html',{exportNames:['newSave','cur','advance','clubs','positions','capHit','capRoom','committed','limitFor','MILESTONES','validateSave','CLUB_ART','rosterCount','marketValue','standings','careerWeeksMissed','clubUnits','injuryHook:fn=>{const old=injure;injure=(S,id,p,r)=>{const result=old(S,id,p,r);fn(S,id,p);return result;}}','exposureHook:fn=>{const old=finishMedicalWeek;finishMedicalWeek=(S,u,r,g)=>{fn(S,u,g);return old(S,u,r,g);}}','campHook:fn=>{const old=campInjuries;campInjuries=(S,r)=>{fn(S);return old(S,r);}}']});
for(const k of Object.keys(api.CLUB_ART))delete api.CLUB_ART[k];
const S=api.newSave(seed);api.injuryHook(injuryHook);api.exposureHook(exposureHook);api.campHook(campHook);
const avg=arr=>arr.reduce((a,x)=>a+x,0)/arr.length, round=x=>Math.round(x*100)/100;
function snapshot(){
 const p=Object.values(S.rosters).flat(), ids=api.clubs.map(c=>c.id), rooms=ids.map(id=>api.capRoom(S,id)), spend=ids.map(id=>api.committed(S,id)/api.limitFor(S,id)*100);
 const starter=ids.flatMap(id=>api.positions.flatMap(([pos,_,n])=>S.rosters[id].filter(p=>p.pos===pos).sort((a,b)=>b.rating-a.rating).slice(0,n)));
 const qb=ids.map(id=>Math.max(...S.rosters[id].filter(p=>p.pos==='QB').map(p=>p.rating),40));
 const roomsNeg=ids.filter(id=>api.capRoom(S,id)<-.01).map(id=>[id,api.capRoom(S,id)]);
 const top=ids.map(id=>avg(S.rosters[id].map(p=>p.rating)));
 const bypos=Object.fromEntries(api.positions.map(([pos])=>[pos,round(avg(starter.filter(p=>p.pos===pos).map(p=>p.rating)))]));
 const roster=ids.map(id=>api.rosterCount(S,id));
 return {year:api.cur(S).number,cap:S.cap.limit,n:p.length,age:round(avg(p.map(p=>p.age))),rating:round(avg(p.map(p=>p.rating))),starter:round(avg(starter.map(p=>p.rating))),elite:p.filter(p=>p.rating>=90).length,good:p.filter(p=>p.rating>=80).length,starterQB:round(avg(qb)),qb80:qb.filter(x=>x>=80).length,teamRange:[round(Math.min(...top)),round(Math.max(...top))],spend:round(avg(spend)),minRoom:Math.min(...rooms),over:roomsNeg,belowFloor:ids.filter(id=>api.committed(S,id)<.89*S.cap.limit).length,rosterRange:[Math.min(...roster),Math.max(...roster)],fa:S.fa.pool.length,injured:p.filter(p=>p.out).length,holdouts:p.filter(p=>p.holdout).length,bypos,eliteQBHit:round(avg(p.filter(p=>p.pos==='QB'&&p.rating>=90).map(p=>api.capHit(p)/S.cap.limit*100))),errors:api.validateSave(S).slice(0,5)};
}
let start=Date.now(),last=api.cur(S).number,overWeeks=0,worst=0,violations=[],floor=[],champs={};
console.log('START', JSON.stringify(snapshot()));
while(api.cur(S).number<=years){api.advance(S);const s=api.cur(S);if(s.tick>=1&&s.tick<=20){for(const c of api.clubs){const r=api.capRoom(S,c.id);if(r<-.01){overWeeks++;worst=Math.min(worst,r);if(violations.length<20)violations.push([s.number,s.tick,c.id,r]);}}}
 if(s.tick===20)floor.push([s.number,api.clubs.filter(c=>api.committed(S,c.id)<.89*S.cap.limit-.01).length]);
 if(s.number!==last){const prev=S.history.at(-1);if(prev?.champion)champs[prev.champion]=(champs[prev.champion]??0)+1;last=s.number;console.log('YEAR',JSON.stringify(snapshot()),'secs',Math.round((Date.now()-start)/1000));}}
console.log('FINAL',JSON.stringify({seed,years,ages,pos,tiers,camp,overWeeks,worst,violations,floor,champs}));
