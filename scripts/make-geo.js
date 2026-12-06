// Rebuilds the GEO constant in season-desk.html from Natural Earth (public domain).
// Needs, in the working directory: ne_10m_admin_1_states_provinces_lakes.geojson saved as a1_10.geojson,
// ne_50m_admin_0_countries_lakes.geojson saved as c50.geojson (github.com/nvkelso/natural-earth-vector),
// and npm packages topojson-server, topojson-simplify, topojson-client. Run: node make-geo.js 0.8
// It writes geo.json; paste it after "const GEO=". The map, and the boxes Alaska and Hawaii are drawn in, must
// match MAP and MAP_INSETS in season-desk.html.
const fs=require('fs'),{topology}=require('topojson-server'),{presimplify,simplify,quantile}=require('topojson-simplify'),T=require('topojson-client');
const W=816,H=590,lon0=-128.5,lat0=53.5,k=.788,sc=760/(64*k);
const P=([lon,lat])=>[(lon-lon0)*k*sc,(lat0-lat)*sc];
const M=40,inside=r=>r.some(([x,y])=>x>-M&&x<W+M&&y>-M&&y<H+M);
const tol=+process.argv[2]||1;
function prep(f){
  const g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;
  const keep=polys.map(p=>p.map(r=>r.map(P))).filter(p=>inside(p[0]));
  return keep.length?{type:'Feature',properties:{c:f.properties.adm0_a3},geometry:{type:'MultiPolygon',coordinates:keep}}:null;
}
const a1=JSON.parse(fs.readFileSync('a1_10.geojson')).features.filter(f=>['USA','CAN','MEX'].includes(f.properties.adm0_a3)).map(prep).filter(Boolean);
const c0=JSON.parse(fs.readFileSync('c50.geojson')).features.filter(f=>!['USA','CAN','MEX'].includes(f.properties.ADM0_A3)).map(f=>{f.properties.adm0_a3=f.properties.ADM0_A3;return prep(f);}).filter(Boolean);
let topo=topology({s:{type:'FeatureCollection',features:a1},o:{type:'FeatureCollection',features:c0}},1e5);
topo=presimplify(topo);topo=simplify(topo,tol);
const geoms=topo.objects.s.geometries;
const by=c=>({type:'GeometryCollection',geometries:geoms.filter(g=>g.properties.c===c)});
const r=v=>Math.round(v*2);
// encode a ring/line: first point absolute, then deltas, in half pixels
const enc=pts=>{let px=0,py=0,o=[];for(const [x,y] of pts){const X=r(x),Y=r(y);o.push(X-px,Y-py);px=X;py=Y;}
  // drop zero-length steps
  return o.join(',');};
const clean=pts=>pts.filter((p,i)=>!i||r(p[0])!==r(pts[i-1][0])||r(p[1])!==r(pts[i-1][1]));
const area=p=>Math.abs(p.reduce((a,[x,y],i)=>{const [X,Y]=p[(i+1)%p.length];return a+x*Y-X*y;},0)/2);
const rings=mp=>mp.coordinates.flatMap(poly=>poly).map(clean).filter(x=>x.length>2&&area(x)>4);
const lines=ml=>ml.coordinates.map(clean).filter(x=>x.length>1);
// Alaska and Hawaii, each in its own box at lower left with its own scale.
const INSETS=[
  {id:'alaska',x:6,y:356,w:128,h:120,lon0:-171.5,lat0:71.5,k:.5,s:5.6},
  {id:'hawaii',x:6,y:484,w:150,h:100,lon0:-160.6,lat0:22.4,k:.937,s:25.3},
];
const NAMES={alaska:'Alaska',hawaii:'Hawaii'};
function inset(b){
  const Q=([lon,lat])=>[b.x+4+(lon-b.lon0)*b.k*b.s,b.y+4+(b.lat0-lat)*b.s];
  const inBox=r=>r.every(([x,y])=>x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h);
  const f=JSON.parse(fs.readFileSync('a1_10.geojson')).features.find(f=>f.properties.adm0_a3==='USA'&&f.properties.name===NAMES[b.id]);
  const g=f.geometry,polys=(g.type==='Polygon'?[g.coordinates]:g.coordinates).map(p=>p.map(r=>r.map(Q))).filter(p=>inBox(p[0]));
  let t=topology({s:{type:'MultiPolygon',coordinates:polys}},1e5);t=presimplify(t);t=simplify(t,tol);
  return rings(T.feature(t,t.objects.s).geometry).map(enc);
}
const out={
  land:Object.fromEntries(['USA','CAN','MEX'].map(c=>[c,rings(T.merge(topo,by(c).geometries)).map(enc)])),
  other:rings(T.merge(topo,topo.objects.o.geometries)).map(enc),
  states:lines(T.mesh(topo,topo.objects.s,(a,b)=>a!==b&&a.properties.c===b.properties.c)).map(enc),
  borders:lines(T.mesh(topo,topo.objects.s,(a,b)=>a.properties.c!==b.properties.c)).map(enc),
  insets:Object.fromEntries(INSETS.map(b=>[b.id,inset(b)])),
};
const s=JSON.stringify(out);fs.writeFileSync('geo.json',s);
console.log('tol',tol,'bytes',s.length,Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.length])));
