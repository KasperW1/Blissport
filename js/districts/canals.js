'use strict';
// ---------------- THE CANALS: factories on the water, quays, street bridges, barges ----------------
// factories line the water on the industrial (east) stretch; further from the canal / toward Little Venice it turns residential
function canalStyle(x,y){return x>134&&Math.min(polyDist(x,y,CANALS[0]),polyDist(x,y,CANALS[1]))<2.6?'factory':'apt';}
let ARCHG=null;
function archGeo(){if(ARCHG)return ARCHG;const s=new THREE.Shape();s.moveTo(-.75,0);s.lineTo(-.75,.24);s.quadraticCurveTo(0,.36,.75,.24);s.lineTo(.75,0);s.lineTo(.5,0);s.quadraticCurveTo(0,.42,-.5,0);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:.48,bevelEnabled:false,curveSegments:16});g.translate(0,0,-.24);g.computeVertexNormals();return ARCHG=g;}
const deckY=u=>{const t=(u+.75)/1.5;return(1-t)*(1-t)*.24+2*(1-t)*t*.36+t*t*.24;};
// a street bridge spanning the canal along (nx,ny): red-brick hump-backed arch, or a steel truss bridge on concrete abutments
function canalBridge(x,y,nx,ny,did,steel){const r=-Math.atan2(ny,nx),tx=-ny,ty=nx,W=(u,o)=>[x+nx*u+tx*o,y+ny*u+ty*o];
 if(!steel){const m=new THREE.Mesh(archGeo(),new THREE.MeshLambertMaterial({color:0x8a4a35}));m.position.set(x-MW/2,0,y-MH/2);m.rotation.y=r;m.castShadow=true;m.receiveShadow=true;scene.add(m);
  const rp=[];for(const o of [-.22,.22]){let prev=null;for(let k=0;k<=8;k++){const u=-.72+k*.18,[px,py]=W(u,o),h=deckY(u);box(CYL,px,py,.018,.018,.16,0,[.1,.1,.11],did,h);
   const p=[px-MW/2,h+.16,py-MH/2];if(prev)rp.push(...prev,...p);prev=p;}}
  const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));scene.add(new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0x2a2a2e})));
  LAMPS.push({x,y,h:.12,c:[1,.75,.4]});}
 else{box(PROP,x,y,1.5,.5,.06,r,[.25,.27,.28],did,.22);for(const e of [-.7,.7]){const [px,py]=W(e,0);box(PROP,px,py,.25,.62,.26,r,[.5,.49,.47],did);}
  const tp=[];for(const o of [-.25,.25]){const P=(u,h)=>{const [px,py]=W(u,o);return[px-MW/2,h,py-MH/2];};
   tp.push(...P(-.62,.28),...P(.62,.28),...P(-.62,.52),...P(.62,.52));
   for(let k=0;k<6;k++){const u0=-.62+k*.207,u1=u0+.207;tp.push(...P(u0,.28),...P((u0+u1)/2,.52),...P((u0+u1)/2,.52),...P(u1,.28));}}
  const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(tp,3));scene.add(new THREE.LineSegments(tg,new THREE.LineBasicMaterial({color:0x3f5a4a})));}
 for(const e of [-.82,.82]){const [px,py]=W(e,.3);box(CYL,px,py,.025,.025,.5,0,[.12,.12,.13],did,.12);LAMPS.push({x:px,y:py,h:.64,c:[1,.8,.5]});}}
function bridges(){const BR=[],M=CANALS[0];
 // the cable-stayed bridge at the canal mouth
 for(let i=0,done=false;i<M.length-1&&!done;i++){const a=M[i],b=M[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
  for(let s=.9;s<L-.4&&!done;s+=.3){const x=a[0]+ux*s,y=a[1]+uy*s;if(landAt(x,y)||!landAt(x+nx,y+ny)||!landAt(x-nx,y-ny))continue;
   bigBridge(x,y,nx,ny,ux,uy,-Math.atan2(ny,nx),distAt(x,y));BR.push([x,y]);done=true;}}
 // a bridge wherever a street of the surrounding grid meets the canal
 CANALS.forEach(C=>{for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,P=GP[distAt((a[0]+b[0])/2,(a[1]+b[1])/2)];if(!P)continue;
  for(const fam of [0,1]){const f=(x,y)=>fam?-x*P.sa+y*P.ca:x*P.ca+y*P.sa,fa=f(a[0],a[1]),fb=f(b[0],b[1]);if(Math.abs(fb-fa)<1e-6)continue;
   for(let li=Math.ceil((Math.min(fa,fb)-P.sw/2)/P.s);li*P.s+P.sw/2<=Math.max(fa,fb);li++){if(gMiss(P,li,fam?50:0))continue;
    const t=(li*P.s+P.sw/2-fa)/(fb-fa);if(t<=0||t>=1)continue;const x=a[0]+dx*t,y=a[1]+dy*t;
    if(landAt(x,y)||!landAt(x+nx*.95,y+ny*.95)||!landAt(x-nx*.95,y-ny*.95)||BR.some(q=>Math.hypot(q[0]-x,q[1]-y)<1.4))continue;
    BR.push([x,y]);canalBridge(x,y,nx,ny,distAt(x,y),x>134);}}}});}
// stone quay walls with coping, bollards, lamp posts, small loading cranes on the industrial stretch
function canalQuays(){const wp=[],wi=[],cp=[],ci=[],did=ID.canals;
 CANALS.forEach(C=>{const pts=[];
  for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;for(let s=0;s<L;s+=.2)pts.push([a[0]+ux*s,a[1]+uy*s,ux,uy]);}
  for(const sd of [-1,1]){let prev=null,k=0;
   for(const p of pts){k++;const nx=-p[3]*sd,ny=p[2]*sd,bx=p[0]+nx*.53,by=p[1]+ny*.53;
    if(!landAt(bx+nx*.12,by+ny*.12)||roadDist(bx,by)<.2){prev=null;continue;}
    if(prev){const b0=wp.length/3,c0=cp.length/3,o=.12;
     wp.push(prev[0]-MW/2,.14,prev[1]-MH/2,prev[0]-MW/2,-.12,prev[1]-MH/2,bx-MW/2,.14,by-MH/2,bx-MW/2,-.12,by-MH/2);wi.push(b0,b0+2,b0+1,b0+1,b0+2,b0+3);
     cp.push(prev[0]-MW/2,.14,prev[1]-MH/2,prev[0]+prev[2]*o-MW/2,.14,prev[1]+prev[3]*o-MH/2,bx-MW/2,.14,by-MH/2,bx+nx*o-MW/2,.14,by+ny*o-MH/2);ci.push(c0,c0+2,c0+1,c0+1,c0+2,c0+3);}
    prev=[bx,by,nx,ny];
    if(k%4===0)box(CYL,bx+nx*.05,by+ny*.05,.045,.045,.09,0,[.08,.08,.09],did,.14);
    if(p[0]<134&&k%2===1)box(CYL,bx+nx*.03,by+ny*.03,.015,.015,.2,0,[.1,.1,.11],did,.14);
    if(k%9===0){const lx=bx+nx*.09,ly=by+ny*.09;box(CYL,lx,ly,.025,.025,.5,0,[.12,.12,.13],did,.14);LAMPS.push({x:lx,y:ly,h:.66,c:[1,.78,.45]});}
}}});
 const mk=(p,i,col)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));m.receiveShadow=true;scene.add(m);};
 mk(wp,wi,0x5f5850);mk(cp,ci,0x8f877c);}
// barges with containers / tarps / crates and a stern wheelhouse; small canopied water taxis toward Little Venice
function canalBoats(){const did=ID.canals,BC=[0x2a2420,0x1d2a33,0x3a2a1e,0x24302a,0x4a2a22];
 CANALS.forEach(C=>{const pts=[];
  for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;for(let s=0;s<L;s+=.25)pts.push([a[0]+ux*s,a[1]+uy*s,ux,uy]);}
  for(let k=4;k<pts.length-4;){const p=pts[k],type=p[0]<136?(rand()<.6?'taxi':'barge'):(rand()<.75?'barge':'taxi'),moored=rand()<.7,off=moored?(rand()<.5?-.3:.3):R(-.08,.08),
    head=Math.atan2(p[3],p[2])+(rand()<.5?0:Math.PI),x=p[0]-p[3]*off,y=p[1]+p[2]*off,L=type==='barge'?R(1.3,1.9):R(.6,.85),ux=Math.cos(head),uy=Math.sin(head);
   if(rand()<.62||landAt(x,y)||landAt(x+ux*L/2,y+uy*L/2)||landAt(x-ux*L/2,y-uy*L/2)){k+=3;continue;}
   const r=-head,at=(a,o)=>[x+ux*a-uy*o,y+uy*a+ux*o];
   if(type==='barge'){const W=.36,cargo=rand();hullMesh(x,y,r,L,W,.14,-.03,pick(BC));
    for(let a=-L/2+.25;a<L/2-.35;a+=.38){const [cx,cy]=at(a+.18,0);
     if(cargo<.4)box(PROP,cx,cy,.34,.17,.14,r,pick(CPAL2),did,.11);
     else if(cargo<.7)box(PROP,cx,cy,.34,W*.8,.1,r,pick([[.18,.32,.22],[.2,.25,.4],[.4,.32,.18]]),did,.11);
     else for(const o of [-.08,.08])box(PROP,...at(a+.18,o),.15,.12,R(.08,.14),r,[.48,.36,.22],did,.11);}
    const [wx,wy]=at(-L/2+.16,0),[bx,by]=at(L/2-.05,0);box(PROP,wx,wy,.2,.22,.18,r,[.92,.92,.9],did,.11);box(NEON,wx,wy,.21,.23,.03,r,[1,.85,.55],did,.24);
    LAMPS.push({x:wx,y:wy,h:.36,c:[1,1,.9]},{x:bx,y:by,h:.2,c:[1,.85,.5]});}
   else{const W=.26,[cx,cy]=at(-.02,0);hullMesh(x,y,r,L,W,.12,-.03,pick([0xe8e6e0,0x8a5a32,0x1e3a5a,0xe8e6e0]));
    box(PROP,cx,cy,L*.5,W*.85,.025,r,pick([[.15,.35,.55],[.6,.15,.18],[.9,.9,.88]]),did,.32);
    for(const a of [-.2,.2])for(const o of [-.1,.1])box(CYL,...at(L*a,o),.012,.012,.2,0,[.75,.75,.78],did,.12);
    LAMPS.push({x:cx,y:cy,h:.3,c:[1,.9,.7]});}
   k+=Math.ceil((L+1.4)/.25);}});}
function bigBridge(x,y,nx,ny,ux,uy,r,did){box(PROP,x,y,2.8,.75,.12,r,[.18,.18,.22],did,.3);
 for(const o of [-.36,.36])box(NEON,x+ux*o,y+uy*o,2.8,.04,.04,r,[.45,.9,1],did,.42);
 const pts=[];for(const e of [-1,1]){const px=x+nx*e*1.15,py=y+ny*e*1.15;box(CYL,px,py,.16,.16,2.8,0,[.5,.52,.6],did,.3);BEAC.push({x:px,y:py,h:3.2,did});
  for(const k of [.25,.55,.85])for(const o of [-.33,.33])pts.push(px-MW/2,3,py-MH/2,x+nx*e*(1.15-k*1.1)+ux*o-MW/2,.42,y+ny*e*(1.15-k*1.1)+uy*o-MH/2);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));scene.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x8af0ff})));}
