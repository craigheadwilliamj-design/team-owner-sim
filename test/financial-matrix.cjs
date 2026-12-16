const {loadGame}=require('./harness')
const names='save newSave claimClub financialQuote start:()=>menuOpen=false navigate POLICY_PRESETS'.split(' ');
let checks=0;
for(let i=1;i<=32;i++){
 const {api:a}=loadGame(require('path').join(__dirname,'..','Gridiron-Empire-08.1.html'),{exportNames:names}),S=a.save;
 Object.assign(S,a.newSave(11));a.claimClub(S,'club-'+String(i).padStart(2,'0'),{name:'William',fortune:'family'});a.start();a.navigate('finances')
 const before=JSON.stringify(S),G=S.finance.gameDay;
 function check(k,v,el={}){const q=a.financialQuote(S,k,v,el);if(!q||/NaN|undefined|\[object |Infinity/.test(JSON.stringify(q)))throw Error([S.club,k,JSON.stringify(q)]);checks++}
 for(const [k,v] of Object.entries(G.seats))check('gd',v,{dataset:{gd:'seat:'+k,fmt:'d'},getAttribute:()=>k})
 for(const k of ['general','premium','share'])check('gd',k==='share'?.25:G.parking[k],{dataset:{gd:k+':lot',fmt:k==='share'?'p':'d'},getAttribute:()=>k})
 for(const id of ['0','1','2','3'])check('cafq',id)
 for(const id of ['free','even','profit','gouge'])check('cafPrice',id)
 for(const id of ['premium','responsive','economy','standard'])check('opsStaffing',id)
 for(const id of ['balanced','reactive','proactive'])check('opsMaintenance',id)
 for(const id of ['aggressive','balanced','footballFirst','conservative'])check('venueStrategy',id)
 for(const id of Object.keys(a.POLICY_PRESETS))check('policyPreset',id)
 if(before!==JSON.stringify(S))throw Error(S.club+' changed')
}
console.log('Read-only quotes',checks)
