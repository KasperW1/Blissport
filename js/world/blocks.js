'use strict';
// Fills each district with blocks, buildings, trees and harbour basics
function placeDistrict(id){
 const d=D[id],st=ST[id];if(!st.n)return;const key=d.key;
 if(key==='nick')return suburbs(id);
 if(key==='out'||key==='fingers')return placeDistrictGrid(id);
 const P=GP[id],s=P.s,sw=P.sw,hw=sw/2,L0=(s-sw)/(d.k||1)*d.f,F=FRONT[d.sty]||FRONT.apt;
 const O={wmin:L0*F[0],wmax:L0*F[1],dmin:L0*F[2],dmax:L0*F[3],sb:F[4],gapP:F[5]};
 const inD=(x,y)=>landAt(x,y)&&distAt(x,y)===id,toXY=(u,v)=>gI(P,u,v);
 let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
 for(let a=0;a<=6;a++)for(let b=0;b<=6;b++){const [U,V]=gF(P,st.x0+(st.x1-st.x0)*a/6,st.y0+(st.y1-st.y0)*b/6);u0=Math.min(u0,U);u1=Math.max(u1,U);v0=Math.min(v0,V);v1=Math.max(v1,V);}
 const LU=[],LV=[];
 for(let i=Math.floor((u0-hw)/s)-1;i<=Math.ceil((u1-hw)/s)+1;i++)if(!gMiss(P,i,0))LU.push(i);
 for(let j=Math.floor((v0-hw)/s)-1;j<=Math.ceil((v1-hw)/s)+1;j++)if(!gMiss(P,j,50))LV.push(j);
 for(let a=0;a<LU.length;a++)for(let b=0;b<LV.length;b++){
  streetExtras(key,id,LU[a],LV[b],s,sw,toXY,inD);
  if(a===LU.length-1||b===LV.length-1)continue;
  const bu0=LU[a]*s+sw,bu1=LU[a+1]*s,bv0=LV[b]*s+sw,bv1=LV[b+1]*s;
  let any=false;for(const f of [[.5,.5],[.15,.15],[.85,.15],[.15,.85],[.85,.85]]){const [x,y]=toXY(bu0+(bu1-bu0)*f[0],bv0+(bv1-bv0)*f[1]);if(inD(x,y)){any=true;break;}}
  if(any)fillBlock(d,id,bu0,bu1,bv0,bv1,O,inD,toXY);}}
// line a block with buildings along all four street frontages, then add courtyard buildings in dense districts
function fillBlock(d,id,bu0,bu1,bv0,bv1,O,inD,toXY){
 const key=d.key,placed=[],bw=bu1-bu0,bh=bv1-bv0;
 const ov=r=>placed.some(p=>r[0]<p[1]-.02&&r[1]>p[0]+.02&&r[2]<p[3]-.02&&r[3]>p[2]+.02);
 const ok=(u,v)=>{const [x,y]=toXY(u,v);return inD(x,y)&&!excluded(x,y);};
 const put=(uc,vc,wu,wv)=>{const r=[uc-wu/2,uc+wu/2,vc-wv/2,vc+wv/2];
  if(r[0]<bu0-.001||r[1]>bu1+.001||r[2]<bv0-.001||r[3]>bv1+.001||ov(r))return;
  if(!ok(uc,vc)||!ok(r[0]+.02,r[2]+.02)||!ok(r[1]-.02,r[2]+.02)||!ok(r[0]+.02,r[3]-.02)||!ok(r[1]-.02,r[3]-.02))return;
  placed.push(r);const [x,y]=toXY(uc,vc),[xa,ya]=toXY(uc+.15,vc),ang=Math.atan2(ya-y,xa-x);
  if(rand()>d.p){emptyLot(key,id,x,y,Math.min(wu,wv),inD);return;}
  let h=d.h[0]+(d.h[1]-d.h[0])*Math.pow(rand(),d.pow||1.5);
  if(d.peak){const p=d.peak,dx=x-p[0],dy=y-p[1];h*=1+(p[2]-1)*Math.exp(-(dx*dx+dy*dy)/p[3]);}
  makeBuilding(d,id,x,y,wu/2*.97,wv/2*.97,h,ang);
  if(key==='oak'&&rand()<.5){const tx=x+(wu/2+.45)*Math.cos(ang),ty=y+(wu/2+.45)*Math.sin(ang);if(inD(tx,ty))addT(tx,ty,R(.3,.45),'k',id);}};
 const maxD=Math.min(O.dmax,Math.min(bw,bh)/2-O.sb);
 // buildings mostly touch each other along the street; occasional alleys
 const walk=(len,cb)=>{let p=0;while(p<len-O.wmin*.5){if(rand()<O.gapP){p+=R(.08,.22);continue;}let w=R(O.wmin,O.wmax);if(len-p-w<O.wmin*.6)w=len-p;cb(p+w/2,w);p+=w+R(0,.012);}};
 const dep=()=>R(Math.min(O.dmin,maxD),maxD);
 if(maxD>.15){
  walk(bw,(c,w)=>{const dd=dep();put(bu0+c,bv0+O.sb+dd/2,w,dd);});
  walk(bw,(c,w)=>{const dd=dep();put(bu0+c,bv1-O.sb-dd/2,w,dd);});
  walk(bh,(c,w)=>{const dd=dep();put(bu0+O.sb+dd/2,bv0+c,dd,w);});
  walk(bh,(c,w)=>{const dd=dep();put(bu1-O.sb-dd/2,bv0+c,dd,w);});}
 // dense districts also build into the block interiors (merged blocks fill up; small courtyards remain)
 if(['neon','apt','tower','factory','canal'].includes(d.sty))for(let k=0;k<12;k++)put(R(bu0+.3,bu1-.3),R(bv0+.3,bv1-.3),R(O.dmin,O.wmax),R(O.dmin,O.wmax));}
// original square-lot placement, still used for the Outskirts estates and the dock palm
function placeDistrictGrid(id){
 const d=D[id],st=ST[id];if(!st.n)return;
 const [s,a,sw]=d.st,ca=Math.cos(a),sa=Math.sin(a),bs=s-sw,k=d.k,L=bs/k,key=d.key;
 let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
 for(const c of [[st.x0,st.y0],[st.x1,st.y0],[st.x0,st.y1],[st.x1,st.y1]]){const u=c[0]*ca+c[1]*sa,v=-c[0]*sa+c[1]*ca;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v);}
 const toXY=(u,v)=>[u*ca-v*sa,u*sa+v*ca],inD=(x,y)=>landAt(x,y)&&distAt(x,y)===id;
 for(let i=Math.floor(u0/s)-1;i<=Math.ceil(u1/s);i++)for(let j=Math.floor(v0/s)-1;j<=Math.ceil(v1/s);j++){
  streetExtras(key,id,i,j,s,sw,toXY,inD);
  const uc=i*s+sw+bs/2,vc=j*s+sw+bs/2;
  for(let li=0;li<k;li++)for(let lj=0;lj<k;lj++){
   const [x,y]=toXY(uc-bs/2+(li+.5)*L,vc-bs/2+(lj+.5)*L);
   if(!inD(x,y)||excluded(x,y))continue;
   if(key==='fingers'&&x>173.2)continue;
   if(rand()>d.p){emptyLot(key,id,x,y,L,inD);continue;}
   let hw=L*d.f*R(.39,.5),hd=L*d.f*R(.39,.5);
   if(!fits(x,y,hw,hd,ca,sa,id)){hw*=.55;hd*=.55;if(!fits(x,y,hw,hd,ca,sa,id))continue;}
   let h=d.h[0]+(d.h[1]-d.h[0])*Math.pow(rand(),d.pow||1.5);
   if(d.peak){const p=d.peak,dx=x-p[0],dy=y-p[1];h*=1+(p[2]-1)*Math.exp(-(dx*dx+dy*dy)/p[3]);}
   makeBuilding(d,id,x,y,hw,hd,h,a);
   if(key==='out')estateExtras(id,x,y,hw,ca,sa,a,inD);
   else if(key==='oak'&&rand()<.5){const tx=x+(hw+.45)*ca,ty=y+(hw+.45)*sa;if(inD(tx,ty))addT(tx,ty,R(.3,.45),'k',id);}
  }}
}
function streetExtras(key,id,i,j,s,sw,toXY,inD){
 const [ix,iy]=toXY(i*s+sw/2,j*s+sw/2);
 if(key==='greenway'){if(inD(ix,iy))LAMPS.push({x:ix,y:iy,h:.8,c:[.3,1,.55]});
  for(let t=.45;t<s-.2;t+=.72){const [ax,ay]=toXY(i*s+sw/2,j*s+t),[bx,by]=toXY(i*s+t,j*s+sw/2);
   if(inD(ax,ay)&&rand()<.62)addT(ax,ay,R(.45,.72),'g',id);if(inD(bx,by)&&rand()<.62)addT(bx,by,R(.45,.72),'g',id);
   if(inD(ax,ay)&&rand()<.18)LAMPS.push({x:ax,y:ay,h:.55,c:[.25,.95,.5]});}return;}
 if(!inD(ix,iy))return;
 if(RLDK.has(key)){if(rand()<.75)LAMPS.push({x:ix,y:iy,h:.75,c:pick(LP)});if(rand()<.4){const [x2,y2]=toXY(i*s+sw/2,j*s+s/2);if(inD(x2,y2))LAMPS.push({x:x2,y:y2,h:.7,c:pick(LP)});}}
 else if(key==='narrows'){if(rand()<.35)LAMPS.push({x:ix,y:iy,h:.7,c:[1,.68,.3]});}
 else if(key==='canals'||key==='fingers'){if(rand()<.25)LAMPS.push({x:ix,y:iy,h:.8,c:[1,.82,.45]});}
 else if(key==='sky'||key==='belle'||key==='junction'){if(rand()<.4)LAMPS.push({x:ix,y:iy,h:.8,c:[.45,.9,1]});}
 else if(key==='oak'){if(rand()<.35)addT(ix,iy,R(.35,.5),'k',id);if(rand()<.2)LAMPS.push({x:ix,y:iy,h:.6,c:[1,.85,.6]});}
 else if(D[id].g==='DEAD'){if(rand()<.06)LAMPS.push({x:ix,y:iy,h:.6,c:[1,.45,.15]});}
 else if(key!=='out'&&rand()<.2)LAMPS.push({x:ix,y:iy,h:.7,c:[1,.7,.35]});
}
function emptyLot(key,id,x,y,L,inD){
 if(key==='greenway'){const n=3+(rand()*3|0);for(let q=0;q<n;q++){const tx=x+R(-L*.4,L*.4),ty=y+R(-L*.4,L*.4);if(inD(tx,ty))addT(tx,ty,R(.35,.6),'g',id);}}
 else if(key==='oak'){for(let q=0;q<2;q++){const tx=x+R(-L*.35,L*.35),ty=y+R(-L*.35,L*.35);if(inD(tx,ty))addT(tx,ty,R(.3,.5),'k',id);}}
 else if(key==='tin'&&rand()<.5)box(PROP,x,y,R(.5,1.2),R(.4,1),R(.08,.25),R(0,3),[.2,.17,.16],id);
}
function estateExtras(id,x,y,hw,ca,sa,a,inD){const n=5+(rand()*6|0);
 for(let q=0;q<n;q++){const an=rand()*6.283,rr=R(1.9,3.2),tx=x+Math.cos(an)*rr,ty=y+Math.sin(an)*rr;if(inD(tx,ty))addT(tx,ty,R(.45,.75),'o',id);}
 if(rand()<.5)box(NEON,x+hw*1.7*ca,y+hw*1.7*sa,.9,.55,.03,-a,[.05,.35,.45],id);
 LAMPS.push({x:x-hw*1.4*ca,y:y-hw*1.4*sa,h:.4,c:[1,.8,.5]});}
function crane(cx,cy,nx,ny,did,sc){sc=sc||1;const rot=-Math.atan2(ny,nx),C=[.7,.48,.1],H=2.8*sc;
 box(PROP,cx,cy,.18,.18,H,rot,C,did);box(PROP,cx+nx*.6*sc,cy+ny*.6*sc,2.4*sc,.14,.14,rot,C,did,H-.1);box(PROP,cx-nx*.55*sc,cy-ny*.55*sc,.4,.3,.3,rot,[.22,.22,.26],did,H-.25);
 BEAC.push({x:cx+nx*1.75*sc,y:cy+ny*1.75*sc,h:H+.1,did});}
function harbour(){
 FINGERS.forEach((F,fi)=>{
  for(let t=.14;t<.9;t+=.055){const [x,y]=qb(F.p,t),[tx,ty]=qbt(F.p,t),Lt=Math.hypot(tx,ty),ux=tx/Lt,uy=ty/Lt,nx=-uy,ny=ux,rot=-Math.atan2(uy,ux);
   for(const sd of [-1,1]){if(rand()<.22)continue;const off=sd*R(.28,.5),cx=x+nx*off,cy=y+ny*off;if(!landAt(cx,cy))continue;
    const n=rand()<.45?2:1;for(let q=0;q<n;q++)box(PROP,cx,cy,.82,.32,.28,rot,pick(CPAL),FNG,q*.29);}
   if(rand()<.35)LAMPS.push({x,y,h:.9,c:[1,.8,.45]});}
  (fi===0?[.6]:[.38,.72]).forEach((t,ci)=>{const [x,y]=qb(F.p,t),[tx,ty]=qbt(F.p,t),Lt=Math.hypot(tx,ty),sd=(fi+ci)%2?1:-1,nx=-ty/Lt*sd,ny=tx/Lt*sd,r0=(F.r[0]+(F.r[1]-F.r[0])*t)*.7;gantry(x+nx*r0*.55,y+ny*r0*.55,nx,ny,FNG);});
  const [ex,ey]=qb(F.p,1);LAMPS.push({x:ex,y:ey,h:.6,c:[1,.3,.25]});});
 [[214,102,.08],[220,126,-.25],[202,88.4,.35],[193,152,.6],[158,171,-.75],[176,160,.4]].forEach(s=>ship(s[0],s[1],s[2],R(4,5.2),R(.85,1)));
 canalBoats();canalQuays();
 piersMarina();
}
function along(P,s){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s<=L){const t=s/L;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/L,(b[1]-a[1])/L];}s-=L;}return null;}
function construction(){const DE=new Set([ID.tin,ID.slag]),cand=[];
 for(let gy=8;gy<DH-8;gy+=3)for(let gx=8;gx<DW-8;gx+=3){const i=gy*DW+gx;if(!landH[i]||!DE.has(dgrid[i]))continue;
  for(const [ox,oy] of [[7,0],[-7,0],[0,7],[0,-7]]){const j=(gy+oy)*DW+gx+ox;if(landH[j]&&!DE.has(dgrid[j])&&dgrid[j]!==OUT){cand.push([(gx+.5)/DS,(gy+.5)/DS,Math.sign(ox),Math.sign(oy),dgrid[i]]);break;}}}
 const pts=[];for(const c of cand)if(pts.every(p=>(p[0]-c[0])**2+(p[1]-c[1])**2>5.3))pts.push(c);
 pts.forEach(p=>{const [x,y,nx,ny,did]=p,rot=-Math.atan2(nx,-ny);
  box(PROP,x+nx*.5,y+ny*.5,1.6,.16,.3,rot,[.75,.42,.05],did);LAMPS.push({x:x+nx*.5,y:y+ny*.5,h:.45,c:[1,.55,.1]});
  if(rand()<.6)SKEL.push({x:x-nx*.9,y:y-ny*.9,w:R(1.2,2),dp:R(1.2,2),h:R(2,5.5),r:rot,c:[1,1,1],did});
  if(rand()<.22)crane(x-nx*.4,y-ny*.4,-ny,nx,did,.9);});}
function woods(){for(let n=0;n<20800;n++){const x=R(0,MW),y=R(0,MH);if(distAt(x,y)!==OUT||!landAt(x,y)||excluded(x,y))continue;if(fbm(x*.11+7,y*.11+3)<.58)continue;addT(x,y,R(.45,.85),'o',OUT);}}
const domeG=new THREE.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2);
function dome(x,y,h,r,col,em){const m=new THREE.Mesh(domeG,new THREE.MeshLambertMaterial({color:col,emissive:em||0,emissiveIntensity:1}));m.scale.set(r,r*.85,r);m.position.set(x-MW/2,h,y-MH/2);m.castShadow=true;scene.add(m);}
