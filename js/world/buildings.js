'use strict';
// ---------------- 3D CONTENT ----------------
// BODY: buildings with lit windows · PROP: plain solids · ROOF: gables/sawtooth · CYL: tanks, chimneys, antennas · NEON: glowing tubes & signs
const BODY=[],PROP=[],ROOF=[],CYL=[],NEON=[],TREES=[],LAMPS=[],BEAC=[],SKEL=[],BEAMS=[];
const box=(L,x,y,w,dp,h,r,c,did,y0,ex)=>{const o={x,y,w,dp,h,r,c,did,y0:y0||0};if(ex)Object.assign(o,ex);L.push(o);return o;};
// hipped roof (tiles slope down on all four sides, as on Roman and Italian buildings): a ridge prism plus two hip ends; ax 'x' or 'y' = ridge direction
const HIPE=[];
function hipRoof(x,y,W,L,H,ax,c,did,y0){L=Math.max(L,W);const k=(L-W)/2,ex=ax==='x';if(k>.001)box(ROOF,x,y,W,L-W,H,ex?Math.PI/2:0,c,did,y0);
 for(const s of [-1,1])box(HIPE,x+(ex?s*k:0),y+(ex?0:s*k),W,W,H,ex?s*Math.PI/2:(s>0?0:Math.PI),c,did,y0);}
const NC=['#ff2e93','#ff4fd8','#b14bff','#ff3b5c','#3df2ff','#ffd23f','#ff7a2e'].map(h=>n01(hx(h)));
const TC={g:[[46,170,92],[16,96,50]],o:[[32,62,34],[14,34,20]],k:[[36,86,54],[16,48,30]]};
function addT(x,y,s,k,did,y0){const p=TC[k];TREES.push({x,y,w:s,dp:s,h:s*1.3,r:rand()*6,c:n01(mix(p[0],p[1],rand())),did,y0:(y0||0)+.05});}
const RLDK=new Set(['coffer','bottom','shambles','piers']),LP=[[1,.24,.65],[1,.45,.85],[.75,.4,1],[1,.3,.42]];
const CPAL=['#e4572e','#2e86de','#f3a712','#3fae6a','#d1495b','#8e5bd6','#dfe3ea','#17a2a2'].map(h=>n01(hx(h)).map(v=>v*.55));
function L2W(x,y,r,ox,oz){const ca=Math.cos(r),sa=Math.sin(r);return[x+ox*ca+oz*sa,y-ox*sa+oz*ca];}
function outline(x,y,w,dp,yy,r,c,did,t){t=t||.07;[[0,dp/2,w+t,t],[0,-dp/2,w+t,t],[w/2,0,t,dp],[-w/2,0,t,dp]].forEach(e=>{const [px,py]=L2W(x,y,r,e[0],e[1]);box(NEON,px,py,e[2],e[3],t,r,c,did,yy);});}
function blade(x,y,w,dp,h,r,c,id){const side=rand()*4|0,L=Math.min(R(.6,1.7),h-.5),y0=R(.35,Math.max(.4,h-L-.15));
 if(side<2){const [px,py]=L2W(x,y,r,(side?1:-1)*(w/2+.13),R(-dp*.3,dp*.3));box(NEON,px,py,.24,.05,L,r,c,id,y0);}
 else{const [px,py]=L2W(x,y,r,R(-w*.3,w*.3),(side===2?1:-1)*(dp/2+.13));box(NEON,px,py,.05,.24,L,r,c,id,y0);}}
function bcol(d){const b=.75+rand()*.5,m=mix(hx(d.col),[14,16,28],d.g==='RLD'?.72:.84);return[m[0]*b/255,m[1]*b/255,m[2]*b/255];}

function makeBuilding(d,id,x,y,hw,hd,h,a){
 const r=-a,w=hw*2,dp=hd*2,c=bcol(d),win=d.win,sty=d.sty==='canal'?canalStyle(x,y):d.sty;
 if(sty==='tower'){const ph=Math.min(1.1,h*.14),cc=n01(mix(hx(d.col),[255,255,255],.3));
  box(BODY,x,y,w,dp,ph,r,c,id,0,{win:[.7,0,.45]});
  const sw=w*R(.64,.84),sd=dp*R(.64,.84);box(BODY,x,y,sw,sd,h-ph,r,c,id,ph,{win});
  let top=h,tw=sw,td=sd;
  if(h>6&&rand()<.6){tw=sw*R(.55,.78);td=sd*R(.55,.78);const th=h*R(.12,.28);box(BODY,x,y,tw,td,th,r,c,id,top,{win});outline(x,y,sw,sd,top,r,cc,id,.05);top+=th;}
  outline(x,y,tw,td,top,r,cc,id,.08);
  if(rand()<.3)outline(x,y,sw+.03,sd+.03,h*R(.45,.8),r,cc,id,.05);
  if(h>7&&rand()<.55){const sh=R(1.4,3.6);box(CYL,x,y,.09,.09,sh,0,[.6,.64,.72],id,top);BEAC.push({x,y,h:top+sh+.05,did:id});}
  else if(rand()<.6)BEAC.push({x,y,h:top+.12,did:id});return;}
 if(sty==='house'){box(BODY,x,y,w,dp,h,r,c,id,0,{win});box(ROOF,x,y,w*1.08,dp*1.08,Math.min(w,dp)*.55,r,n01(mix([46,40,56],[20,18,28],rand())),id,h);
  if(rand()<.35){const [cx,cy]=L2W(x,y,r,w*.25,dp*.2);box(CYL,cx,cy,.16,.16,Math.min(w,dp)*.55+.2,0,[.3,.27,.3],id,h);}return;}
 if(sty==='factory'||sty==='dock'){box(BODY,x,y,w,dp,h,r,c,id,0,{win});
  if(sty==='dock'||rand()<.4)box(ROOF,x,y,w*1.04,dp*1.04,Math.min(w,dp)*.35,r,[.16,.14,.16],id,h);
  else for(let k=0;k<3;k++){const [px,py]=L2W(x,y,r,-w/2+(k+.5)*w/3,0);box(ROOF,px,py,w/3,dp,.32,r,[.18,.16,.17],id,h);}
  // proper brick chimney stacks, only on the larger factories: brick base on the roof, banded shaft, dark cap
  if(sty==='factory'&&w*dp>1.1&&rand()<.3){const [cx,cy]=L2W(x,y,r,w*.3,dp*.18),ch=R(1.2,2.2);
   box(PROP,cx,cy,.42,.42,.28,r,[.4,.23,.17],id,h);box(CYL,cx,cy,.28,.28,ch,0,[.5,.28,.2],id,h+.28);
   box(CYL,cx,cy,.33,.33,.07,0,[.4,.22,.16],id,h+.28+ch*.55);box(CYL,cx,cy,.34,.34,.09,0,[.1,.09,.09],id,h+.2+ch);}
  if(sty==='dock'&&rand()<.35)LAMPS.push({x,y,h:h+.3,c:[1,.75,.35]});return;}
 box(BODY,x,y,w,dp,h,r,c,id,0,{win});
 const nr=rand()<.7?1+(rand()*3|0):0;
 for(let k=0;k<nr;k++){const [px,py]=L2W(x,y,r,R(-hw*.6,hw*.6),R(-hd*.6,hd*.6));box(PROP,px,py,R(.18,.32),R(.18,.3),R(.12,.22),r,[.2,.21,.25],id,h);}
 if(sty==='apt'&&rand()<.3){const [px,py]=L2W(x,y,r,R(-hw*.4,hw*.4),R(-hd*.4,hd*.4));box(CYL,px,py,.36,.36,.42,0,[.32,.26,.22],id,h+.15);box(PROP,px,py,.3,.3,.15,r,[.2,.2,.22],id,h);}
 if(sty==='green'&&rand()<.45)addT(x,y,R(.3,.45),'g',id,h);
 if(sty==='neon'){const nc=pick(NC);
  if(rand()<d.neon)outline(x,y,w,dp,h,r,nc,id);
  if(rand()<.35)outline(x,y,w+.04,dp+.04,h*R(.3,.7),r,pick(NC),id,.05);
  if(h>1.5&&rand()<.55)blade(x,y,w,dp,h,r,pick(NC),id);
  if((d.key==='coffer'||d.key==='piers')&&h>2.5&&rand()<.22){const [px,py]=L2W(x,y,r,0,R(-hd*.3,hd*.3));box(NEON,px,py,Math.min(w*.85,1.5),.05,.55,r,nc.map(v=>v*.85),id,h+.2);box(PROP,px,py,.06,.06,.2,r,[.2,.2,.2],id,h);}}
 else if((d.key==='slag'||d.key==='sow'||d.key==='narrows')&&rand()<.08&&h>1.2)blade(x,y,w,dp,h,r,d.key==='narrows'?pick(NC):[1,.15,.12],id);
}
function fits(x,y,hw,hd,ca,sa,id){for(const p of [[hw,hd],[-hw,hd],[hw,-hd],[-hw,-hd]]){const px=x+p[0]*ca-p[1]*sa,py=y+p[0]*sa+p[1]*ca;if(!landAt(px,py)||distAt(px,py)!==id)return false;}return true;}
// ---------------- ORGANIC STREET GRIDS ----------------
// Each district's grid is bent by a smooth warp (curving streets), stretched unevenly (blocks of different sizes)
// and has some streets left out (merged super-blocks). The same maths runs in the ground shader (GRID_HEAD).
// GRIDS: [warp amount, block-size irregularity, share of streets removed]
// straight square grids (no warp, no stretch); only a share of the streets is left out so some blocks merge into bigger ones
const GRIDS={coffer:[0,0,.15],bottom:[0,0,.15],greenway:[0,0,0],piers:[0,0,.1],shambles:[0,0,.18],oak:[0,0,.1],narrows:[0,0,.1],
 lr:[0,0,.15],lv:[0,0,.15],lp:[0,0,.15],sow:[0,0,.15],out:[0,0,0],fingers:[0,0,0],canals:[0,0,.15],belle:[0,0,.12],sky:[0,0,.1],junction:[0,0,.15],tin:[0,0,.15],slag:[0,0,.1]};
const GP=D.map((d,i)=>{const [s,a,sw]=d.st,g=GRIDS[d.key]||[0,0,0];return{i,s,sw,ca:Math.cos(a),sa:Math.sin(a),W:g[0],B:g[1]*s*.5,k:2*Math.PI/(3.3*s),seed:i*5+3,rate:g[2]};});
const GRID_HEAD='uniform vec4 uW[20];\n'+
 'vec2 gw(vec2 mp,vec4 G,vec4 Wp,float p){float u=mp.x*G.x+mp.y*G.y,v=-mp.x*G.y+mp.y*G.x;'+
 'float u1=u+Wp.x*(sin(v*.37+p*1.7)*.6+sin(v*.91+p*2.3+1.)*.4),v1=v+Wp.x*(sin(u*.41+p*.9+2.)*.6+sin(u*.83+p*3.1+.5)*.4);'+
 'return vec2(u1+Wp.y*sin(u1*Wp.z),v1+Wp.y*sin(v1*Wp.z));}\n'+
 'float gmiss(float li,float sd,float rt){return rt>0.?step(mod(li*37.+sd*101.,97.),rt*97.):0.;}\n';
// map → warped grid space
function gF(P,x,y){const u=x*P.ca+y*P.sa,v=-x*P.sa+y*P.ca,p=P.i,
 u1=u+P.W*(Math.sin(v*.37+p*1.7)*.6+Math.sin(v*.91+p*2.3+1)*.4),v1=v+P.W*(Math.sin(u*.41+p*.9+2)*.6+Math.sin(u*.83+p*3.1+.5)*.4);
 return[u1+P.B*Math.sin(u1*P.k),v1+P.B*Math.sin(v1*P.k)];}
// warped grid space → map (iterative inverse)
function gI(P,U,V){let x=U*P.ca-V*P.sa,y=U*P.sa+V*P.ca;
 for(let k=0;k<12;k++){const [u2,v2]=gF(P,x,y),du=U-u2,dv=V-v2;x+=du*P.ca-dv*P.sa;y+=du*P.sa+dv*P.ca;if(du*du+dv*dv<1e-9)break;}return[x,y];}
const gMiss=(P,li,off)=>P.rate>0&&((((li*37+(P.seed+off)*101)%97)+97)%97)<=P.rate*97;
// frontage parameters per building style: [min width, max width, min depth, max depth] (× lot size), setback, chance of a gap/alley
const FRONT={neon:[.45,1.5,.75,1.15,.02,.03],apt:[.45,1.4,.75,1.15,.03,.05],house:[.7,1.2,.7,1,.12,.22],tower:[.8,1.45,.8,1.15,.05,.08],
 factory:[.8,1.7,.85,1.2,.04,.1],canal:[.55,1.5,.8,1.15,.04,.07],green:[.55,1.25,.7,1.05,.05,.18],dock:[.8,1.6,.85,1.2,.04,.1]};
