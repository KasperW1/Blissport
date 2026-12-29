'use strict';
// ---------------- LITTLE VENICE: rii, campo & campanile, terracotta rooftops, footbridges, gondolas ----------------
// narrow side canals branching off the end of the main canal (one loop forms the campo island)
const RII=[[[121.2,90.6],[117.2,91.1],[113.2,90.2],[110.8,89.2]],[[118.8,90.9],[118.4,88.4],[116.8,86.2]],[[113.2,90.2],[113.8,87.4],[116.8,86.2],[119.8,85.2]],[[115.2,90.8],[114.8,93]]];
let GONG=null;
function gondGeo(){if(GONG)return GONG;const s=new THREE.Shape();s.moveTo(-.5,0);s.quadraticCurveTo(0,-.62,.5,0);s.quadraticCurveTo(0,.62,-.5,0);
 const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:10});g.rotateX(-Math.PI/2);g.computeVertexNormals();return GONG=g;}
function littleVenice(){gondGeo();const id=ID.lv,did=id,STONE=[.85,.83,.78],TERR=[.62,.3,.2],CX=116.2,CY=88.6;
 // clear the campo, and drop the generic rooftop water tanks
 for(const L of [BODY,ROOF,CYL,PROP,NEON,TREES])for(let i=L.length-1;i>=0;i--){const b=L[i];if(b.did!==id)continue;
  if(Math.hypot(b.x-CX,b.y-CY)<1.25||(L===CYL&&b.w===.36)||(L===PROP&&b.w===.3&&b.dp===.3&&b.h===.15))L.splice(i,1);}
 // Venetian rooftops: terracotta hip roofs or wooden altane, funnel chimneys, small stone balconies
 BODY.filter(b=>b.did===id&&b.y0<.01).forEach(b=>{const w=b.w,dp=b.dp,h=b.h;
  if(rand()<.7){const rh=Math.min(w,dp)*.28;box(ROOF,b.x,b.y,w*1.04,dp*1.04,rh,b.r,TERR,did,h);box(ROOF,b.x,b.y,dp*1.04,w*1.04,rh,b.r+Math.PI/2,TERR,did,h);}
  else{const [ax,ay]=L2W(b.x,b.y,b.r,w*.15,0);for(const [ox,oz] of [[-.18,-.15],[.18,-.15],[-.18,.15],[.18,.15]]){const [px,py]=L2W(ax,ay,b.r,ox,oz);box(CYL,px,py,.025,.025,.22,0,[.4,.28,.18],did,h);}
   box(PROP,ax,ay,.45,.38,.03,b.r,[.5,.36,.22],did,h+.22);}
  if(rand()<.6){const [cx,cy]=L2W(b.x,b.y,b.r,R(-w*.3,w*.3),R(-dp*.3,dp*.3));box(CYL,cx,cy,.07,.07,.35,0,[.62,.35,.25],did,h);box(CYL,cx,cy,.16,.16,.1,0,[.62,.35,.25],did,h+.35);}
  if(rand()<.6){const [px,py]=L2W(b.x,b.y,b.r,R(-w*.25,w*.25),(rand()<.5?1:-1)*(dp/2+.05));box(PROP,px,py,.3,.1,.03,b.r,STONE,did,h*R(.45,.7));}});
 // the campo: stone paving with Istrian-stone lines, a wellhead, a white church front and the brick campanile
 box(PROP,CX,CY,2.2,2.2,.015,0,[.74,.7,.64],did);for(let k=-2;k<=2;k++){box(PROP,CX+k*.42,CY,.03,2.2,.018,0,[.9,.88,.84],did);box(PROP,CX,CY+k*.42,2.2,.03,.018,0,[.9,.88,.84],did);}
 box(CYL,CX,CY,.22,.22,.18,0,STONE,did);box(CYL,CX,CY,.16,.16,.012,0,[.08,.08,.1],did,.18);
 box(BODY,CX-.6,CY-.85,1.1,.7,1.4,0,[.86,.84,.8],did,0,{win:[.4,0,.5]});box(ROOF,CX-.6,CY-.85,1.15,.75,.45,0,[.55,.3,.22],did,1.4);
 // café corner on the campo: little round tables under cream parasols
 for(const [ox,oy] of [[.45,-.5],[.8,-.15],[.85,-.75]]){const tx=CX+ox,ty=CY+oy;box(CYL,tx,ty,.13,.13,.1,0,[.92,.9,.86],did);box(CYL,tx,ty,.015,.015,.3,0,[.5,.45,.4],did,.1);
  box(CYL,tx,ty,.34,.34,.025,0,[.9,.85,.72],did,.38);for(const s of [-1,1])box(PROP,tx+s*.12,ty,.06,.06,.07,0,[.35,.25,.18],did);LAMPS.push({x:tx,y:ty,h:.32,c:[1,.82,.55]});}
 for(const [ox,oy] of [[-1,-1],[1,1],[-1,1]]){const lx=CX+ox*.95,ly=CY+oy*.95;box(CYL,lx,ly,.025,.025,.5,0,[.12,.12,.13],did);LAMPS.push({x:lx,y:ly,h:.55,c:[1,.8,.5]});}
 // along every rio: stone fondamenta edges, lanterns, arched footbridges, striped mooring poles, gondolas
 const wp=[],wi=[],cp=[],ci=[],HW=.275,bm=new THREE.MeshLambertMaterial({color:0xd8d2c6}),gm=new THREE.MeshLambertMaterial({color:0x0c0c10});
 const palo=(x,y,col)=>{for(let k=0;k<4;k++)box(CYL,x,y,.035,.035,.12,0,k%2?[.92,.92,.9]:col,did,-.05+k*.12);box(CYL,x,y,.045,.045,.03,0,[.85,.7,.3],did,.43);};
 RII.forEach(C=>{const pts=[];for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;for(let s=0;s<L;s+=.2)pts.push([a[0]+ux*s,a[1]+uy*s,ux,uy]);}
  for(const sd of [-1,1]){let prev=null,k=0;
   for(const p of pts){k++;const nx=-p[3]*sd,ny=p[2]*sd,bx=p[0]+nx*HW,by=p[1]+ny*HW;
    if(!landAt(bx+nx*.08,by+ny*.08)){prev=null;continue;}
    if(prev){const b0=wp.length/3,c0=cp.length/3,o=.08;
     wp.push(prev[0]-MW/2,.1,prev[1]-MH/2,prev[0]-MW/2,-.1,prev[1]-MH/2,bx-MW/2,.1,by-MH/2,bx-MW/2,-.1,by-MH/2);wi.push(b0,b0+2,b0+1,b0+1,b0+2,b0+3);
     cp.push(prev[0]-MW/2,.1,prev[1]-MH/2,prev[0]+prev[2]*o-MW/2,.1,prev[1]+prev[3]*o-MH/2,bx-MW/2,.1,by-MH/2,bx+nx*o-MW/2,.1,by+ny*o-MH/2);ci.push(c0,c0+2,c0+1,c0+1,c0+2,c0+3);}
    prev=[bx,by,nx,ny];if(k%5===(sd>0?0:2))LAMPS.push({x:bx+nx*.06,y:by+ny*.06,h:.55,c:[1,.78,.45]});}}
  const len=pts.length*.2;
  for(let s=.7;s<len-.4;s+=R(1.1,1.5)){const p=pts[Math.min(pts.length-1,Math.round(s/.2))],nx=-p[3],ny=p[2];
   if(!landAt(p[0]+nx*.5,p[1]+ny*.5)||!landAt(p[0]-nx*.5,p[1]-ny*.5))continue;
   if(!GONG.arch){const s=new THREE.Shape();s.moveTo(-.75,0);s.lineTo(-.75,.24);s.quadraticCurveTo(0,.36,.75,.24);s.lineTo(.75,0);s.lineTo(.5,0);s.quadraticCurveTo(0,.42,-.5,0);s.closePath();
    GONG.arch=new THREE.ExtrudeGeometry(s,{depth:.48,bevelEnabled:false,curveSegments:16});GONG.arch.translate(0,0,-.24);GONG.arch.computeVertexNormals();}
   const m=new THREE.Mesh(GONG.arch,bm);m.scale.set(.6,.62,.55);m.position.set(p[0]-MW/2,0,p[1]-MH/2);m.rotation.y=-Math.atan2(ny,nx);m.castShadow=m.receiveShadow=true;scene.add(m);
   LAMPS.push({x:p[0],y:p[1],h:.32,c:[1,.8,.5]});}
  for(let k=3;k<pts.length-3;k+=4){if(rand()>.45)continue;const p=pts[k],sd=rand()<.5?1:-1,nx=-p[3]*sd,ny=p[2]*sd,gx=p[0]+nx*.12,gy=p[1]+ny*.12,hd=Math.atan2(p[3],p[2])+(rand()<.5?0:Math.PI);
   if(landAt(gx,gy))continue;
   const g=new THREE.Mesh(gondGeo(),gm);g.scale.set(.85,.07,.16);g.position.set(gx-MW/2,-.02,gy-MH/2);g.rotation.y=-hd;g.castShadow=true;scene.add(g);
   const ux=Math.cos(hd),uy=Math.sin(hd);box(PROP,gx+ux*.41,gy+uy*.41,.03,.02,.1,-hd,[.85,.86,.9],did,.03);
   if(rand()<.4){box(CYL,gx-ux*.34,gy-uy*.34,.035,.035,.1,0,[.08,.08,.1],did,.05);box(CYL,gx-ux*.34,gy-uy*.34,.04,.04,.05,0,[.92,.92,.9],did,.15);box(PROP,gx-ux*.3,gy-uy*.3,.01,.01,.24,0,[.4,.3,.2],did,.03);}
   const col=pick([[.7,.12,.12],[.15,.25,.6],[.15,.45,.25]]);palo(gx+nx*.12+ux*.32,gy+ny*.12+uy*.32,col);palo(gx+nx*.12-ux*.32,gy+ny*.12-uy*.32,col);}});
 const mk=(p,i,col)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));m.receiveShadow=true;scene.add(m);};
 mk(wp,wi,0x6a6058);mk(cp,ci,0xb8b0a2);}
