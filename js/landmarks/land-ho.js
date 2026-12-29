'use strict';
// ---------------- LAND HO! (URL) — yachting club in the bay off the Piers ----------------
function landHo(x,y,did){
 const ux=.7071,uy=.7071,vx=-.7071,vy=.7071,P=(a,b)=>[x+ux*a+vx*b,y+uy*a+vy*b],ru=-Math.atan2(uy,ux),base=Math.atan2(uy,ux),
  WH=[.88,.87,.84],BL=[.2,.42,1],GL=[.18,.3,.62],sph=new THREE.SphereGeometry(1,40,14,0,Math.PI*2,0,Math.PI/2);
 // whatever stood here in the original map (jetties, anchored boats, the railing at the landing) only exists in CIV
 civOnlyArea((px,py)=>Math.hypot(px-x,py-y)<5.6||segDist(px,py,x,y,...P(-9.9,0))<1.1);
 // the island: white stone base, lawn, ring of cypresses
 box(CYL,x,y,3.6,3.6,.24,0,WH,did,-.08);box(CYL,x,y,3.3,3.3,.02,0,[.24,.44,.24],did,.16);
 for(let k=0;k<18;k++){const a=k/18*6.283,tx=x+Math.cos(a)*1.55,ty=y+Math.sin(a)*1.55;if((tx-x)*ux+(ty-y)*uy<-1)continue;TREES.push({x:tx,y:ty,w:.22,dp:.22,h:.7,r:0,c:[.1,.28,.14],did,y0:.17});}
 // the clubhouse rotunda: blue glass drum, white columns, cornice, glass dome, lantern and spire
 box(CYL,x,y,2.3,2.3,1.3,0,GL,did,.17);for(let k=0;k<16;k++){const a=k/16*6.283;box(CYL,x+Math.cos(a)*1.18,y+Math.sin(a)*1.18,.1,.1,1.3,0,WH,did,.17);}
 box(CYL,x,y,2.55,2.55,.12,0,WH,did,1.47);
 {const dm=new THREE.Mesh(sph,new THREE.MeshLambertMaterial({color:0x6a8ccc,emissive:0x0c1a3a}));dm.scale.set(1.12,.8,1.12);dm.position.set(x-MW/2,1.59,y-MH/2);dm.castShadow=true;scene.add(dm);}
 box(CYL,x,y,.34,.34,.26,0,WH,did,2.45);box(CYL,x,y,.04,.04,.75,0,[.8,.82,.86],did,2.71);box(CYL,x,y,.1,.1,.08,0,[1,.8,.35],did,3.43);LAMPS.push({x,y,h:2.6,c:[.7,.85,1]});
 // entrance portico facing the causeway, with blue banners and a lit doorway
 {const [px,py]=P(-1.35,0);box(PROP,px,py,.6,1.2,1.15,ru,WH,did,.17);box(ROOF,px,py,1.3,.7,.35,ru+Math.PI/2,WH,did,1.32);
  for(const b of [-.45,-.15,.15,.45])box(CYL,...P(-1.7,b),.08,.08,1.1,0,WH,did,.17);
  for(const b of [-.3,.3])box(NEON,...P(-1.66,b),.015,.14,.42,ru,BL.map(c=>c*.6),did,.55);box(NEON,...P(-1.66,0),.015,.3,.55,ru,[1,.85,.6],did,.17);}
 // the harbour ring: white quay carrying a curved colonnaded building, open toward the shore
 // the harbour ring: a white quay enclosed by a tall sea wall, with open alcoves (a roofed loggia on pillars) along its inner side
 const RR=4.4,A0=-140*Math.PI/180,A1=140*Math.PI/180,N=28;
 for(let k=0;k<N;k++){const t0=A0+(A1-A0)*k/N,t1=A0+(A1-A0)*(k+1)/N,a=base+(t0+t1)/2,px=x+Math.cos(a)*RR,py=y+Math.sin(a)*RR,L=RR*(t1-t0)*1.03,rr=-(a+Math.PI/2),ca=Math.cos(a),sa=Math.sin(a);
  box(PROP,px,py,L,.95,.18,rr,WH,did,-.06);
  box(PROP,px+ca*.38,py+sa*.38,L*1.01,.18,.95,rr,WH,did,.12);box(NEON,px+ca*.38,py+sa*.38,L*1.01,.2,.02,rr,BL.map(c=>c*.5),did,1.07);
  box(PROP,px+ca*.08,py+sa*.08,L*1.01,.46,.06,rr,[.84,.83,.8],did,.78);
  const a0=base+t0;box(CYL,x+Math.cos(a0)*(RR-.15),y+Math.sin(a0)*(RR-.15),.08,.08,.66,0,WH,did,.12);
  if(k%2===0){box(NEON,px+ca*.285,py+sa*.285,L*.5,.015,.42,rr,BL.map(c=>c*.4),did,.26);LAMPS.push({x:px+ca*.08,y:py+sa*.08,h:.62,c:[1,.85,.6]});}}
 // stone pylons in the wall (tallest at the two arm ends, which sit on round bastions)
 for(const td of [-140,-90,-40,0,40,90,140]){const a=base+td*Math.PI/180,tx=x+Math.cos(a)*RR,ty=y+Math.sin(a)*RR,end=Math.abs(td)===140,H=end?1.9:1.45,rr=-a;
  if(end)box(CYL,tx,ty,1.1,1.1,.22,0,WH,did,-.06);box(PROP,tx,ty,.62,.62,H,rr,WH,did,.12);
  box(NEON,tx+Math.cos(a)*.32,ty+Math.sin(a)*.32,.02,.2,H*.7,rr,BL,did,.3);box(CYL,tx,ty,.56,.56,.1,0,WH,did,.12+H);
  const dm=new THREE.Mesh(sph,new THREE.MeshLambertMaterial({color:0x4a6aa8,emissive:0x0a1430}));dm.scale.set(.24,.3,.24);dm.position.set(tx-MW/2,.22+H,ty-MH/2);scene.add(dm);
  LAMPS.push({x:tx,y:ty,h:.6+H,c:[.75,.85,1]});}
 // inner jetties and luxury yachts moored in the basin
 for(const td of [-115,-65,65,115]){const a=base+td*Math.PI/180;box(PROP,x+Math.cos(a)*(RR-1.15),y+Math.sin(a)*(RR-1.15),1.3,.24,.06,-a,[.8,.79,.76],did,.06);
  LAMPS.push({x:x+Math.cos(a)*(RR-1.7),y:y+Math.sin(a)*(RR-1.7),h:.35,c:[1,.85,.6]});}
 const yacht=(a,rad,L,dark)=>{const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad,hd=a+Math.PI/2,u2=Math.cos(hd),w2=Math.sin(hd),r2=-hd;
  hullMesh(px,py,r2,L,L*.27,.2,-.04,dark?0x14182a:0xeeeef0);
  box(PROP,px-u2*L*.06,py-w2*L*.06,L*.5,L*.2,.15,r2,[.95,.95,.97],did,.16);box(PROP,px-u2*L*.1,py-w2*L*.1,L*.32,L*.16,.11,r2,[.95,.95,.97],did,.31);
  box(PROP,px-u2*L*.06,py-w2*L*.06,L*.51,L*.205,.04,r2,[.08,.1,.14],did,.22);LAMPS.push({x:px,y:py,h:.5,c:[1,.92,.75]});};
 yacht(base-.6,3.05,1.6,false);yacht(base+.6,3.05,1.8,true);yacht(base-1.57,3.05,1.9,false);yacht(base+1.57,3.05,1.7,true);yacht(base,3.1,1.4,false);
 // the causeway from the promenade: road, balustrades, lamp posts with blue banners, a gate platform with two pavilions, black cars
 {const a0=-1.75,a1=-9.7,L=a0-a1,[mx,my]=P((a0+a1)/2,0);box(PROP,mx,my,L,.8,.14,ru,[.78,.77,.74],did,.04);box(PROP,mx,my,L,.52,.012,ru,[.26,.27,.29],did,.18);
  for(let a=a1+.2;a<a0;a+=.45)box(PROP,...P(a,0),.2,.02,.004,ru,[.9,.9,.9],did,.193);
  for(const s of [-1,1]){box(PROP,...P((a0+a1)/2,s*.37),L,.05,.1,ru,WH,did,.18);
   for(let a=a1+.4;a<a0;a+=1){const [px,py]=P(a,s*.37);box(CYL,px,py,.025,.025,.55,0,[.2,.2,.24],did,.18);LAMPS.push({x:px,y:py,h:.78,c:[1,.86,.62]});
    box(NEON,...P(a+.12,s*.37),.12,.015,.28,ru,BL.map(c=>c*.55),did,.38);}}
  const [gx,gy]=P(-4.4,0);box(CYL,gx,gy,2,2,.22,0,WH,did,-.04);
  for(const s of [-1,1]){const [px,py]=P(-4.4,s*.72);box(BODY,px,py,.55,.48,.75,ru,WH,did,.18,{win:[.7,1,.25]});box(NEON,...P(-4.4,s*.47),.4,.015,.5,ru,BL.map(c=>c*.6),did,.28);
   box(CYL,px,py,.42,.42,.08,0,WH,did,.93);LAMPS.push({x:px,y:py,h:1.1,c:[.75,.85,1]});}
  for(const [a,b,dir] of [[-2.9,.12,1],[-5.7,-.12,-1],[-6.7,.12,1]]){const [cx2,cy2]=P(a,b);box(PROP,cx2,cy2,.38,.17,.09,ru,[.05,.05,.06],did,.19);box(PROP,cx2,cy2,.2,.15,.07,ru,[.08,.09,.11],did,.28);
   const [lx,ly]=P(a+dir*.2,b);LAMPS.push({x:lx,y:ly,h:.24,c:[1,.95,.85]});}}
 return 3.7;}
