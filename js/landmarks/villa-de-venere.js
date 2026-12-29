'use strict';
// ---------------- VILLA DE VENERE (URL) — a club in a Roman villa, its long walled estate in Little Venice where the main canal meets it ----------------
// The estate runs east–west on the canal's north bank, built at half the size of its plan. South side (on the canal): the villa — the main house
// at the east end, its portico looking down a long pool garden ringed by colonnades, an open loggia at the west end. North side: formal gardens,
// and beside the house a small theatre for staged gladiator fights. West end: an entrance court behind the gate, facing Little Venice.
// Every roof (and every wall top) is red tile. It draws from its own random stream.
const LEVELS=[]; // URL-only levelled sites: footprint x0..x1 × y0..y1, flat margin m1, graded rim m2; terrain() sets h0 and calls after(hU,free,site,{road,clear}) for the rim
function villaVenere(l,did){
 // u runs east along the estate, v south across it; (0,0) is the landmark point
 const CX=l.x,CY=l.y,vr=mulberry(7101953),VR=(a,b)=>a+(b-a)*vr(),U0=-8,U1=8,V0=-3.8,V1=3.8,GV=1.7, // GV: the main axis — gate, court, loggia, pool, portico
  ST=[.9,.85,.74],TR=[.8,.36,.2],MB=[.95,.93,.88],PV=[.84,.8,.7],PATH=[.9,.86,.76],LAWN=[.3,.47,.24],HEDGE=[.13,.32,.16],CYP=[.09,.25,.13],BRZ=[.38,.27,.16],SAND=[.86,.74,.52],
  GOLD=[1,.8,.45],TORCH=[1,.55,.2],PINK=[1,.42,.75];
 const SC=.5; // built on its full-size plan, then scaled down as a whole around the landmark point
 civOnlyArea((x,y)=>Math.abs(x-CX)<(U1+.4)*SC&&Math.abs(y-CY)<(V1+.4)*SC); // the blocks it replaces only exist in CIV
 const n0=VER.lists.map(L=>L.length),c0=scene.children.length;
 const B=(L,u,v,w,dp,h,r,c,y0,ex)=>box(L,CX+u,CY+v,w,dp,h,r,c,did,y0,ex),lamp=(u,v,h,c)=>LAMPS.push({x:CX+u,y:CY+v,h,c}),
  tree=(u,v,w,h,c,y0)=>TREES.push({x:CX+u,y:CY+v,w,dp:w,h,r:vr()*6,c,did,y0:y0===undefined?.04:y0}),
  cypress=(u,v)=>tree(u,v,VR(.2,.25),VR(.85,1.05),CYP.map(k=>k*VR(.85,1.15)),.04),
  palm=(u,v,h)=>{B(CYL,u,v,.045,.045,h,0,[.42,.32,.22]);tree(u,v,.6,.16,[.14,.46,.2],h);},
  hip=(u,v,W,L,H,ax,y0)=>hipRoof(CX+u,CY+v,W,L,H,ax,TR,did,y0),
  // stucco wall with a red-tiled gable cap
  wall=(u0,v0,u1,v1)=>{const L=Math.hypot(u1-u0,v1-v0),r=-Math.atan2(v1-v0,u1-u0),mu=(u0+u1)/2,mv=(v0+v1)/2;B(PROP,mu,mv,L,.16,.45,r,ST);B(ROOF,mu,mv,.3,L+.08,.13,r+Math.PI/2,TR,.45);},
  bed=(u0,v0,u1,v1)=>{const cu=(u0+u1)/2,cv=(v0+v1)/2,w=u1-u0,dp=v1-v0;B(PROP,cu,cv,w,dp,.02,0,LAWN,.03);
   for(const [pu,pv,ww,dd] of [[cu,v0,w,.08],[cu,v1,w,.08],[u0,cv,.08,dp],[u1,cv,.08,dp]])B(PROP,pu,pv,ww,dd,.1,0,HEDGE,.03);},
  statue=(u,v,c)=>{B(PROP,u,v,.12,.12,.11,0,PV,.03);B(CYL,u,v,.055,.055,.18,0,c,.14);B(CYL,u,v,.04,.04,.045,0,c,.32);},
  fountain=(u,v,d)=>{B(CYL,u,v,d,d,.13,0,PV,.03);NCYL.push({x:CX+u,y:CY+v,w:d-.12,dp:d-.12,h:.02,r:0,c:[.3,.75,.95],did,y0:.14});
   B(CYL,u,v,.1,.1,.3,0,PV,.16);B(NEON,u,v,.035,.035,.18,0,[.75,.92,1],.46);lamp(u,v,.3,[.6,.85,1]);},
  pavilion=(u,v)=>{B(PROP,u,v,.8,.8,.05,0,PV,.03);for(const [a,b] of [[-.32,-.32],[.32,-.32],[-.32,.32],[.32,.32]])B(CYL,u+a,v+b,.07,.07,.55,0,MB,.08);
   B(PROP,u,v,.84,.84,.07,0,MB,.63);hip(u,v,1.02,1.02,.38,'x',.7);lamp(u,v,.4,PINK);};
 // ground and walls: travertine over the whole estate, tile-capped walls, lamps along the outside; the gate is in the west wall on the main axis
 B(PROP,0,0,U1-U0,V1-V0,.03,0,PV);
 wall(U0,V0,U1,V0);wall(U1,V0,U1,V1);wall(U0,V1,U1,V1);wall(U0,V0,U0,GV-.6);wall(U0,GV+.6,U0,V1);
 for(let u=U0+.8;u<U1;u+=1.6)for(const v of [V0-.14,V1+.14])lamp(u,v,.5,GOLD);
 for(let v=V0+.8;v<V1;v+=1.6){lamp(U1+.14,v,.5,GOLD);if(Math.abs(v-GV)>.9)lamp(U0-.14,v,.5,GOLD);}
 // the main house at the east end: two storeys of cream stucco under a hipped tile roof, a gilded cornice, doors onto the portico
 const HU0=5.3,HU1=7.6,HV0=-.6,HV1=3.6,HCU=(HU0+HU1)/2,HCV=(HV0+HV1)/2;
 B(BODY,HCU,HCV,HU1-HU0,HV1-HV0,1.3,0,ST,0,{win:[.8,0,.42]});hip(HCU,HCV,HU1-HU0+.26,HV1-HV0+.26,.62,'y',1.3);
 B(NEON,HU0-.012,HCV,.02,HV1-HV0,.025,0,[1,.72,.42],1.27);B(NEON,HU0-.012,GV,.02,.42,.52,0,[1,.7,.4],.04);
 // its portico onto the pool: marble columns two storeys tall, a balcony, a low tiled pediment
 const PU=HU0-.3;
 B(PROP,PU,GV,.6,2.9,.06,0,MB,.03);
 for(let k=0;k<8;k++){const v=GV-1.33+k*.38;B(CYL,PU-.22,v,.085,.085,1.2,0,MB,.09);if(k<7)lamp(PU-.05,v+.19,.3,GOLD);}
 B(PROP,PU,GV,.6,2.9,.05,0,MB,.62);B(PROP,PU-.27,GV,.03,2.9,.12,0,MB,.67);
 B(PROP,PU,GV,.64,3,.1,0,MB,1.29);B(ROOF,PU,GV,3,.66,.3,Math.PI/2,TR,1.39);
 for(const s of [-1,1])lamp(PU,GV+s*.8,.95,PINK);
 // the peristyle: long covered walks on both sides (solid outer wall, columns toward the garden, tiled hipped roofs) and a loggia at the west end
 const PU0=-4.4,PU1=PU-.3,PV0=-.2,PV1=3.6,WW=.62,PL=PU1-PU0,PCU=(PU0+PU1)/2;
 for(const s of [-1,1]){const ov=s<0?PV0:PV1,cv=ov-s*WW/2,iv=ov-s*(WW-.06);
  B(PROP,PCU,cv,PL,WW,.05,0,PV,.03);B(BODY,PCU,ov-s*.06,PL,.12,.62,0,ST,0,{win:[.55,0,.3]});
  for(let u=PU0+.2;u<PU1-.1;u+=.32)B(CYL,u,iv,.07,.07,.55,0,MB,.06);
  B(PROP,PCU,iv,PL,.1,.07,0,MB,.58);hip(PCU,cv,WW+.16,PL+.1,.27,'x',.64);
  for(let u=PU0+.5;u<PU1-.2;u+=.64)lamp(u,iv-s*.1,.12,GOLD);}
 const LU=PU0+.3,LW=PV1-PV0-2*WW;
 B(PROP,LU,GV,.6,LW,.05,0,PV,.03);
 for(const o of [-.26,.26]){for(let v=PV0+WW+.15;v<PV1-WW-.05;v+=.33)B(CYL,LU+o,v,.07,.07,.55,0,MB,.06);B(PROP,LU+o,GV,.1,LW,.07,0,MB,.58);}
 hip(LU,GV,.78,LW+.12,.27,'y',.64);
 // the long pool: travertine coping, glowing water with a thin pink neon rim, lights set into both edges
 const QU0=LU+.75,QU1=PU1-.75,QCU=(QU0+QU1)/2,QL=QU1-QU0;
 B(PROP,QCU,GV,QL+.2,1.1,.06,0,[.9,.87,.8],.03);B(NEON,QCU,GV,QL,.9,.015,0,[.22,.66,.86],.08);
 outline(CX+QCU,CY+GV,QL+.02,.92,.09,0,PINK,did,.022);
 for(let u=QU0+.35;u<QU1;u+=.75)for(const s of [-1,1])lamp(u,GV+s*.4,.1,[.45,.85,1]);
 // hedged beds along both sides: bay trees and small palms; bronze statues along the water; Venus at the west end, lit pink
 for(const s of [-1,1]){const bv=GV+s*.86;bed(QU0,bv-.28,QU1,bv+.28);
  for(let u=QU0+.5;u<QU1-.3;u+=1.2)tree(u,bv,.3,.32,[.2,.4,.2].map(k=>k*VR(.85,1.15)),.05);
  for(let u=QU0+1.1;u<QU1-.3;u+=2.4)palm(u,bv+s*.1,VR(.55,.7));
  for(let u=QU0+.8;u<QU1-.3;u+=1.6)statue(u,GV+s*.48,BRZ);}
 {const VU=QU0-.3;B(PROP,VU,GV,.3,.3,.24,0,MB,.03);B(CYL,VU,GV,.12,.1,.42,0,MB,.27);B(CYL,VU,GV,.08,.08,.09,0,MB,.69);lamp(VU+.22,GV,.15,PINK);lamp(VU-.22,GV,.15,PINK);}
 // the entrance court between the gate and the loggia: a path on the main axis, a fountain, palms, a pavilion in the corner
 const EU=(U0+PU0)/2;
 B(PROP,EU,GV,PU0-U0-.2,.5,.02,0,PATH,.03);fountain(EU,GV,.9);
 for(const [a,b] of [[-1.1,-1.2],[1.1,-1.2],[-1.1,1.25],[1.1,1.25]])palm(EU+a,GV+b,VR(.8,1));
 pavilion(U0+.55,V1-.55);
 // the gardens along the uphill side: a long path with a cypress allée, two cross paths with fountains, hedged lawns (olives uphill,
 // reflecting basins below), palms, a pavilion in the north-west corner
 const GA=-2,GU1=3.4,XP=[-5.2,-1];
 B(PROP,(U0+GU1)/2,GA,GU1-U0-.3,.42,.02,0,PATH,.03);
 for(const cu of XP){B(PROP,cu,(V0+PV0)/2,.42,PV0-V0-.2,.02,0,PATH,.03);fountain(cu,GA,.66);}
 for(let u=U0+.6;u<GU1-.2;u+=.55)if(XP.every(cu=>Math.abs(u-cu)>.5))for(const s of [-1,1])cypress(u,GA+s*.3);
 [[-6.9,-3.55,-5.55,-2.35],[-4.85,-3.55,-1.35,-2.35],[-.65,-3.55,3,-2.35],[-7.7,-1.65,-5.55,-.45],[-4.85,-1.65,-1.35,-.45],[-.65,-1.65,3,-.45]].forEach(([u0,v0,u1,v1],k)=>{
  bed(u0,v0,u1,v1);const cu=(u0+u1)/2,cv=(v0+v1)/2;
  if(k<3)for(let u=u0+.55;u<u1-.3;u+=1)tree(u,cv,.5,.42,[.43,.52,.38].map(c=>c*VR(.9,1.1)),.05);
  else{const w=Math.min(1.6,u1-u0-.6);B(PROP,cu,cv,w,.5,.04,0,[.16,.42,.55],.03);B(NEON,cu,cv,w-.1,.4,.012,0,[.25,.6,.8],.06);}
  palm(u1-.2,k<3?v0+.2:v1-.2,VR(.8,1));});
 pavilion(U0+.55,V0+.55);
 // the theatre beside the house: a semicircular stone cavea on the hill side, its sand arena opening toward the house; bronze gladiators,
 // braziers, a gold-lit rim and a ring of torches
 const TU=5.6,TV=-1.75,TN=4,STN=[.82,.78,.7];
 B(CYL,TU,TV,1.72,1.72,.035,0,PV,.02);B(CYL,TU,TV,1.4,1.4,.04,0,SAND,.03);
 for(let k=0;k<TN;k++){const rr=1+k*.24,n=Math.ceil(Math.PI*rr/.2)+2,a0=Math.PI-.18,da=(Math.PI+.36)/n;
  for(let q=0;q<n;q++){const a=a0+(q+.5)*da;B(PROP,TU+Math.cos(a)*rr,TV+Math.sin(a)*rr,rr*da*1.06,.25,.09*(k+1),-(a+Math.PI/2),STN.map(c=>c*(k%2?1:.94)));}}
 {const rr=1+(TN-1)*.24+.13,n=36,a0=Math.PI-.18,da=(Math.PI+.36)/n;
  for(let q=0;q<n;q++){const a=a0+(q+.5)*da;B(NEON,TU+Math.cos(a)*rr,TV+Math.sin(a)*rr,rr*da*1.02,.025,.025,-(a+Math.PI/2),[1,.66,.3],.09*TN);}}
 for(let q=0;q<6;q++){const a=Math.PI+.2+q*(Math.PI-.4)/5;if(Math.abs(a-1.5*Math.PI)<.25)continue;const pu=TU+Math.cos(a)*1.98,pv=TV+Math.sin(a)*1.98;
  B(CYL,pu,pv,.035,.035,.75,0,[.2,.16,.12]);B(CYL,pu,pv,.09,.09,.06,0,BRZ,.75);lamp(pu,pv,.86,TORCH);}
 for(const s of [-1,1]){B(CYL,TU+s*.95,TV+.55,.12,.12,.3,0,BRZ,.03);lamp(TU+s*.95,TV+.55,.42,TORCH);
  const gu=TU+s*.24;B(CYL,gu,TV,.07,.07,.2,0,BRZ,.07);B(CYL,gu,TV,.05,.05,.06,0,[.85,.65,.25],.27);B(PROP,gu-s*.06,TV,.02,.11,.13,0,[.6,.12,.1],.1);}
 lamp(TU,TV,.12,[1,.3,.2]);
 // the gate: stucco pillars with fire bowls, a marble lintel under a small tiled roof, a red carpet between gold posts, the name in lit Roman capitals
 for(const s of [-1,1]){const pv=GV+s*.55;B(PROP,U0,pv,.26,.26,.82,0,ST);B(PROP,U0,pv,.32,.32,.05,0,MB,.82);B(CYL,U0,pv,.13,.13,.06,0,BRZ,.87);lamp(U0,pv,1,TORCH);}
 B(PROP,U0,GV,.22,1.36,.12,0,MB,.8);hip(U0,GV,.36,1.5,.2,'y',.92);B(NEON,U0-.12,GV,.02,.84,.03,0,PINK,.78);
 B(PROP,U0-.33,GV,.5,.5,.012,0,[.6,.05,.1]);for(const s of [-1,1])for(let k=0;k<2;k++)B(CYL,U0-.15-k*.36,GV+s*.3,.03,.03,.28,0,[1,.78,.3]);
 const name=g=>{const T='VILLA DE VENERE';let fs=64;const f=s=>`600 ${s}px Georgia,"Times New Roman",serif`;g.font=f(fs);while(g.measureText(T).width>480&&fs>20){fs-=2;g.font=f(fs);}
  g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff4fb0';g.shadowBlur=22;g.fillStyle='#ffb8de';g.fillText(T,256,66);g.shadowBlur=4;g.fillStyle='#fff4fa';g.fillText(T,256,66);};
 sign(name,CX+U0-.16,CY+GV,1.38,2.3,-Math.PI/2,'');
 // and the name again on the south wall, facing the city
 sign(name,CX,CY+V1+.14,.98,2.6,0,'');for(const s of [-1,1])B(CYL,s*1,V1+.1,.03,.03,.8,0,[.2,.18,.2]);
 // scale everything down to half size around the landmark point; its parts keep their own colours (lmk)
 VER.lists.forEach((L,k)=>{for(let i=n0[k];i<L.length;i++){const b=L[i];b.x=CX+(b.x-CX)*SC;b.y=CY+(b.y-CY)*SC;b.h*=SC;if('w' in b){b.w*=SC;b.dp*=SC;}if(b.y0!==undefined)b.y0*=SC;b.lmk=l;}});
 scene.children.slice(c0).forEach(o=>{o.position.x=CX-MW/2+(o.position.x-(CX-MW/2))*SC;o.position.z=CY-MH/2+(o.position.z-(CY-MH/2))*SC;o.position.y*=SC;o.scale.multiplyScalar(SC);});
 return .95*SC;}
