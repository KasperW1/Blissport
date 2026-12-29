'use strict';
// ---------------- THE FINGERS: a working container port ----------------
function cargoDocks(){
 D[FNG].st[2]=0; // no city street grid on the docks: open concrete yards instead
 for(let i=PROP.length-1;i>=0;i--){const b=PROP[i];if(b.did===FNG&&b.w===.82&&b.dp===.32)PROP.splice(i,1);} // old random container rows
 const YEL=[.85,.7,.12],STEEL=[.25,.25,.28];
 FINGERS.forEach(F=>{
  const N=80,S=[];
  for(let k=0;k<=N;k++){const t=.06+.9*k/N,[x,y]=qb(F.p,t),[tx,ty]=qbt(F.p,t),L=Math.hypot(tx,ty);S.push({x,y,ux:tx/L,uy:ty/L,nx:-ty/L,ny:tx/L,r:(F.r[0]+(F.r[1]-F.r[0])*t)*.92});}
  // quay edges: yellow safety line, two crane rails, bollards
  for(let k=0;k<N;k++){const a=S[k],b=S[k+1],len=Math.hypot(b.x-a.x,b.y-a.y),rot=-Math.atan2(b.y-a.y,b.x-a.x),nx=(a.nx+b.nx)/2,ny=(a.ny+b.ny)/2,rr=(a.r+b.r)/2;
   for(const sd of [-1,1]){const m=f=>[(a.x+b.x)/2+nx*sd*f*rr,(a.y+b.y)/2+ny*sd*f*rr];let p=m(.86);
    if(landAt(p[0],p[1]))box(PROP,p[0],p[1],len,.03,.012,rot,YEL,FNG,.005);
    for(const f of [.5,.72]){p=m(f);if(landAt(p[0],p[1]))box(PROP,p[0],p[1],len,.025,.02,rot,STEEL,FNG,.005);}
    if(k%2===0){p=m(.94);if(landAt(p[0],p[1]))box(CYL,p[0],p[1],.05,.05,.07,0,[.08,.08,.09],FNG);}}}
  // container yard: blocks of stacks along the finger, cross lanes every few blocks, a central truck lane on wide fingers
  for(let k=2;k<N-2;k+=3){if(k%9===8)continue;const a=S[k],rot=-Math.atan2(a.uy,a.ux),rows=Math.max(2,Math.floor(a.r*.72/.19));
   for(let rw=0;rw<rows;rw++){const o=(rw-(rows-1)/2)*.19;if(rows>3&&Math.abs(o)<.12)continue;const cx=a.x+a.nx*o,cy=a.y+a.ny*o;if(!landAt(cx,cy))continue;
    const tiers=1+(rand()*4|0);for(let tr=0;tr<tiers;tr++)box(PROP,cx,cy,.42,.17,.15,rot,pick(CPAL2),FNG,tr*.155);}}
  // port traffic: trucks with containers, straddle carriers
  for(let q=0;q<3;q++){const a=S[4+(rand()*(N-8)|0)],rot=-Math.atan2(a.uy,a.ux);if(!landAt(a.x,a.y))continue;
   box(PROP,a.x+a.ux*.27,a.y+a.uy*.27,.12,.14,.13,rot,pick([[.8,.15,.1],[.15,.3,.7],[.9,.9,.9]]),FNG);box(PROP,a.x,a.y,.42,.15,.05,rot,[.2,.2,.22],FNG,.03);
   box(PROP,a.x,a.y,.4,.15,.15,rot,pick(CPAL2),FNG,.08);LAMPS.push({x:a.x+a.ux*.34,y:a.y+a.uy*.34,h:.08,c:[1,1,.9]});}
  for(let q=0;q<2;q++){const a=S[6+(rand()*(N-12)|0)],o=R(-.3,.3)*a.r,rot=-Math.atan2(a.uy,a.ux),cx=a.x+a.nx*o,cy=a.y+a.ny*o;if(!landAt(cx,cy))continue;
   for(const sd of [-1,1])box(PROP,cx+a.nx*sd*.14,cy+a.ny*sd*.14,.36,.04,.5,rot,YEL,FNG);box(PROP,cx,cy,.36,.32,.06,rot,YEL,FNG,.5);LAMPS.push({x:cx,y:cy,h:.6,c:[1,.6,.15]});}});
 // rail yard along the palm: two tracks, a container train
 const RC=169.7,RX=[RC-.2,RC+.2],RY=97;
 for(const L of [BODY,ROOF,LAMPS])for(let i=L.length-1;i>=0;i--){const b=L[i];if((b.did===FNG||L===LAMPS)&&b.x>RC-.6&&b.x<RC+.6&&b.y>RY-.3&&b.y<127.2)L.splice(i,1);}
 for(const x of RX)for(const o of [-.035,.035])box(PROP,x+o,111.8,.018,30.4,.02,0,[.4,.38,.36],FNG,.005);
 for(let y=RY;y<126.8;y+=.18)for(const x of RX)box(PROP,x,y,.13,.035,.01,0,[.24,.18,.14],FNG);
 box(PROP,RX[0],RY+2.1,.15,.42,.18,0,[.85,.55,.1],FNG,.02);LAMPS.push({x:RX[0],y:RY+1.88,h:.15,c:[1,1,.9]});
 for(let k=0;k<12;k++){const y=RY+2.6+k*.47;box(PROP,RX[0],y,.14,.42,.05,0,[.22,.22,.24],FNG,.03);if(rand()<.85)box(PROP,RX[0],y,.14,.4,.15,0,pick(CPAL2),FNG,.08);}
 // tugboats working near the finger tips
 [[207.6,107.6,1.2],[192,130.4,-.6],[184,92.6,.2]].forEach(([x,y,a])=>{if(landAt(x,y))return;const ux=Math.cos(a),uy=Math.sin(a);
  hullMesh(x,y,-a,.8,.32,.18,-.03,0x8a1c1c);box(PROP,x-ux*.05,y-uy*.05,.3,.22,.18,-a,[.95,.95,.95],FNG,.15);box(CYL,x-ux*.18,y-uy*.18,.08,.08,.2,0,[.1,.1,.1],FNG,.3);
  LAMPS.push({x,y,h:.45,c:[1,1,.95]},{x:x+ux*.38,y:y+uy*.38,h:.2,c:[1,.85,.5]});});}
