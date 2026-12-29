'use strict';
// ---------------- LITTLE RIO & LITTLE PALMA: neighbourhood character ----------------
function clearSquare(id,CX,CY,r){for(const L of [BODY,ROOF,CYL,PROP,NEON,TREES])for(let i=L.length-1;i>=0;i--){const b=L[i];if(b.did!==id)continue;
 if(Math.hypot(b.x-CX,b.y-CY)<r||(L===CYL&&b.w===.36)||(L===PROP&&b.w===.3&&b.dp===.3&&b.h===.15))L.splice(i,1);}}
function flatTex(draw,size,rep){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;}
function groundPlane(x,y,w,tex){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w),new THREE.MeshLambertMaterial({map:tex,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
 m.rotation.x=-Math.PI/2;m.position.set(x-MW/2,.025,y-MH/2);m.receiveShadow=true;scene.add(m);}
function palm(x,y,id,h){h=h||R(.7,.95);box(CYL,x,y,.045,.045,h,0,[.42,.32,.22],id);TREES.push({x,y,w:.62,dp:.62,h:.16,r:rand()*6,c:[.14,.46,.2],did:id,y0:h});}
function littleRio(){const id=ID.lr,CX=114,CY=75.2,VIV=[[.95,.75,.2],[.2,.65,.5],[.95,.4,.3],[.25,.6,.85],[.9,.35,.55],[.6,.8,.3]];
 clearSquare(id,CX,CY,1.05);
 BODY.filter(b=>b.did===id&&b.y0<.01).forEach(b=>{const w=b.w,dp=b.dp,h=b.h;
  // laje roofs: parapet rim, the blue water tank, sometimes an added room on top, laundry lines
  box(PROP,b.x,b.y,w*1.02,dp*1.02,.06,b.r,[.55,.52,.48],id,h);
  if(rand()<.7){const [tx,ty]=L2W(b.x,b.y,b.r,R(-w*.3,w*.3),R(-dp*.3,dp*.3));box(CYL,tx,ty,.22,.22,.18,0,[.12,.35,.75],id,h+.06);box(CYL,tx,ty,.24,.24,.03,0,[.1,.3,.65],id,h+.24);}
  if(rand()<.45){const ew=w*R(.35,.6),ed=dp*R(.35,.6),[ex,ey]=L2W(b.x,b.y,b.r,R(-(w-ew)/2,(w-ew)/2),R(-(dp-ed)/2,(dp-ed)/2));
   box(PROP,ex,ey,ew,ed,R(.3,.5),b.r,rand()<.5?[.42,.2,.13]:pick(VIV).map(v=>v*.45),id,h+.06);}
  if(rand()<.3){const [lx,ly]=L2W(b.x,b.y,b.r,0,dp*.25);box(PROP,lx,ly,w*.7,.01,.01,b.r,[.8,.8,.8],id,h+.3);
   for(let k=0;k<4;k++){const [qx,qy]=L2W(lx,ly,b.r,-w*.3+k*w*.2,0);box(PROP,qx,qy,.07,.012,.09,b.r,pick(VIV),id,h+.21);}}
  // street murals on some walls
  if(rand()<.25){const side=rand()<.5?1:-1,mh=Math.min(h*.7,.9),[px,py]=L2W(b.x,b.y,b.r,0,side*(dp/2+.012));
   const tex=flatTex(g=>{const P=['#ff5a5f','#ffb400','#00a699','#3d5afe','#ff7eb6','#2ec4b6','#ffd23f'];g.fillStyle=pick(P);g.fillRect(0,0,128,128);
    for(let k=0;k<7;k++){g.fillStyle=pick(P);g.beginPath();g.arc(R(0,128),R(0,128),R(10,40),0,7);g.fill();}
    g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();for(let xx=0;xx<=128;xx+=4)g.lineTo(xx,64+Math.sin(xx*.1)*18);g.stroke();},128,1);
   const m=new THREE.Mesh(new THREE.PlaneGeometry(w*.8,mh),new THREE.MeshLambertMaterial({map:tex}));m.position.set(px-MW/2,mh/2+.05,py-MH/2);m.rotation.y=b.r+(side>0?0:Math.PI);scene.add(m);}});
 // the praça: Copacabana wave mosaic, palms, a little kiosk, plastic tables under parasols, string lights
 groundPlane(CX,CY,2.1,flatTex(g=>{g.fillStyle='#f2efe8';g.fillRect(0,0,256,256);g.fillStyle='#1a1a1c';
  for(let band=0;band<4;band++){g.beginPath();for(let xx=0;xx<=256;xx+=4){const yy=band*64+18+Math.sin(xx/256*12.566)*14;xx?g.lineTo(xx,yy):g.moveTo(xx,yy);}
   for(let xx=256;xx>=0;xx-=4)g.lineTo(xx,band*64+40+Math.sin(xx/256*12.566)*14);g.closePath();g.fill();}},256,3));
 for(const [ox,oy] of [[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85],[0,-.95]])palm(CX+ox,CY+oy,id);
 box(PROP,CX-.45,CY+.35,.34,.34,.34,0,[.15,.5,.32],id);box(ROOF,CX-.45,CY+.35,.42,.42,.18,0,[.15,.45,.3],id,.34);box(ROOF,CX-.45,CY+.35,.42,.42,.18,Math.PI/2,[.15,.45,.3],id,.34);
 for(const [ox,oy] of [[.35,.15],[.5,.55],[.05,.6]]){const tx=CX+ox,ty=CY+oy;box(CYL,tx,ty,.12,.12,.1,0,[.92,.92,.9],id);box(CYL,tx,ty,.015,.015,.3,0,[.6,.6,.6],id,.1);box(CYL,tx,ty,.32,.32,.025,0,pick(VIV),id,.38);}
 for(let k=0;k<12;k++){const a=k/12*6.283;LAMPS.push({x:CX+Math.cos(a)*.9,y:CY+Math.sin(a)*.9,h:.62,c:pick([[1,.8,.5],[1,.55,.4],[.9,.9,.6]])});}}
function littlePalma(){const id=ID.lp,CX=125,CY=81,TERR=[.66,.36,.24],WHT=[.93,.91,.87],BOUG=[[.82,.18,.55],[.9,.3,.65],[.62,.22,.7],[.95,.45,.7]];
 clearSquare(id,CX,CY,1.05);
 BODY.filter(b=>b.did===id&&b.y0<.01).forEach(b=>{const w=b.w,dp=b.dp,h=b.h;
  // half get low terracotta roofs, half flat terraces with white parapets (some with a pergola and potted plants)
  if(rand()<.5){const rh=Math.min(w,dp)*.26;box(ROOF,b.x,b.y,w*1.04,dp*1.04,rh,b.r,TERR,id,h);box(ROOF,b.x,b.y,dp*1.04,w*1.04,rh,b.r+Math.PI/2,TERR,id,h);}
  else{box(PROP,b.x,b.y,w*1.02,dp*1.02,.07,b.r,WHT,id,h);
   if(rand()<.5){const [px,py]=L2W(b.x,b.y,b.r,w*.15,0);for(const [ox,oz] of [[-.16,-.14],[.16,-.14],[-.16,.14],[.16,.14]]){const [qx,qy]=L2W(px,py,b.r,ox,oz);box(CYL,qx,qy,.02,.02,.24,0,[.45,.32,.2],id,h);}
    for(let k=0;k<4;k++){const [qx,qy]=L2W(px,py,b.r,-.15+k*.1,0);box(PROP,qx,qy,.03,.34,.02,b.r,[.45,.32,.2],id,h+.24);}}
   for(let k=0;k<2;k++){const [qx,qy]=L2W(b.x,b.y,b.r,R(-w*.35,w*.35),R(-dp*.35,dp*.35));box(CYL,qx,qy,.07,.07,.07,0,[.65,.35,.22],id,h);TREES.push({x:qx,y:qy,w:.14,dp:.14,h:.16,r:0,c:[.2,.45,.2],did:id,y0:h+.07});}}
  // bougainvillea spilling down the walls
  if(rand()<.55){const side=rand()<.5?1:-1;for(let q=0;q<6;q++){const s=R(.12,.24),[px,py]=L2W(b.x,b.y,b.r,R(-w*.4,w*.4),side*(dp/2+.035));
   TREES.push({x:px,y:py,w:s,dp:s,h:s*.85,r:rand()*6,c:pick(BOUG),did:id,y0:Math.max(0,h*R(.35,.95)-s*.4)});}}});
 // the plaça: warm sandstone paving, a fountain, palms, olive trees, tiled benches
 groundPlane(CX,CY,2.1,flatTex(g=>{g.fillStyle='#cbb592';g.fillRect(0,0,128,128);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`hsl(36,${28+hash(i,j)*12}%,${62+hash(j,i)*10}%)`;g.fillRect(i*32+1,j*32+1,30,30);}},128,4));
 box(CYL,CX,CY,.55,.55,.14,0,[.82,.74,.6],id);NCYL.push({x:CX,y:CY,w:.48,dp:.48,h:.02,r:0,c:[.3,.75,.95],did:id,y0:.13});
 box(CYL,CX,CY,.1,.1,.32,0,[.82,.74,.6],id,.14);box(NEON,CX,CY,.04,.04,.18,0,[.7,.92,1],id,.46);LAMPS.push({x:CX,y:CY,h:.3,c:[.6,.85,1]});
 for(const [ox,oy] of [[-.85,-.85],[.85,.85],[-.85,.85],[.85,-.85]])palm(CX+ox,CY+oy,id,R(.8,1));
 for(const [ox,oy] of [[0,-.85],[0,.85],[-.85,0]])TREES.push({x:CX+ox,y:CY+oy,w:.42,dp:.42,h:.38,r:rand()*6,c:[.45,.53,.38],did:id,y0:.12}),box(CYL,CX+ox,CY+oy,.04,.04,.14,0,[.4,.33,.25],id);
 for(const [ox,oy,rr] of [[.55,0,Math.PI/2],[-.4,-.55,0],[.4,.55,0]]){box(PROP,CX+ox,CY+oy,.4,.1,.1,rr,[.2,.42,.7],id);box(PROP,CX+ox,CY+oy,.4,.1,.02,rr,WHT,id,.1);}
 for(const [ox,oy] of [[-.6,-.25],[.6,.3],[.2,-.7]])LAMPS.push({x:CX+ox,y:CY+oy,h:.55,c:[1,.82,.55]});}
