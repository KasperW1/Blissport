'use strict';
// ---------------- GLITCH & GARDEN (URL) — the Old Playground and Petite Pleasures, refurbished ----------------
// hides older small standalone meshes (signs, props) in an area for URL — skips big shared meshes like ground/water
function civOnlyMeshes(test){scene.children.forEach(o=>{if(o.userData.ver||o.isInstancedMesh||!o.geometry)return;
 if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius>3)return;
 if(test(o.position.x+MW/2,o.position.z+MH/2))o.userData.ver='civ';});}
// The buildings keep their original shape; in URL only their look changes. lmItems() finds exactly what each old landmark built.
function lmItems(id){const S=window.LMSEQ||[],i=S.findIndex(s=>s.id===id);if(i<0||i+1>=S.length)return null;const a=S[i],b=S[i+1];
 return {lists:VER.lists.map((L,k)=>({L,items:L.slice(a.n[k],b.n[k])})),kids:scene.children.slice(a.c,b.c)};}
function restyleBase(id){const R=lmItems(id);if(!R)return null;
 const DECO=[NEON,NCYL,LAMPS,BEAC];let main=null,mv=0;const structs=[];
 R.lists.forEach(({L,items})=>{if(DECO.includes(L)){items.forEach(it=>{if(!it.ver)it.ver='civ';});return;}if(L===TREES)return;
  items.forEach(it=>{structs.push(it);if((L===BODY||L===PROP)&&it.w*it.dp*it.h>mv){mv=it.w*it.dp*it.h;main=it;}});});
 // old signs and neon identity go CIV-only; the structure itself stays in both versions
 R.kids.forEach(o=>{if(o.userData.ver)return;if(o.isSprite||(o.material&&!Array.isArray(o.material)&&o.material.map))o.userData.ver='civ';});
 if(!main)return null;const y0=main.y0||0,top=y0+main.h;let topAll=top;
 structs.forEach(it=>{if(Math.hypot(it.x-main.x,it.y-main.y)<Math.max(main.w,main.dp)*.6)topAll=Math.max(topAll,(it.y0||0)+it.h);});
 const G=new THREE.Group();G.position.set(main.x-MW/2,y0,main.y-MH/2);G.rotation.y=main.r||0;scene.add(G);
 return {w:main.w,d:main.dp,h:main.h,y0,top,topAll,roofBusy:topAll>top+.03,G,L:Math.max(main.w,main.dp),S:Math.min(main.w,main.dp),zLong:main.w>=main.dp};}
// a plane on one of the building's long faces (local to its group): side ±1, u along the face, off = distance out from the wall
function longFace(B,mat,u,y,w,h,side,off){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
 if(B.zLong){m.position.set(side*u,y,side*(B.d/2+off));m.rotation.y=side>0?0:Math.PI;}else{m.position.set(side*(B.w/2+off),y,-side*u);m.rotation.y=side>0?Math.PI/2:-Math.PI/2;}
 B.G.add(m);return m;}
function glitchGarden(x,y,did){
 const CV=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')];};
 const ADD=(c,o,map)=>new THREE.MeshBasicMaterial({color:c,map:map||null,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 const INV=new THREE.MeshBasicMaterial({visible:false}),dims=(wu,hu)=>{const W=Math.max(64,Math.min(512,Math.round(wu*180))),H=Math.max(96,Math.min(1024,Math.round(hu*180))),nF=Math.max(2,Math.round(hu/.34));return {W,H,nF,fp:H/nF};};
 const skin=(B,mk)=>{const mx=mk(B.d,B.h),mz=mk(B.w,B.h),s=new THREE.Mesh(new THREE.BoxGeometry(B.w+.014,B.h-.004,B.d+.014),[mx,mx,INV,INV,mz,mz]);s.position.y=B.h/2;s.castShadow=true;B.G.add(s);};
 const gs=[],clubMs=[];let tops=[];
 // ===== GLITCH (the Old Playground): arcade on the ground floor, club above, rooms on top =====
 const A=restyleBase('playground');
 if(A){const RC=['#ff7ad9','#b07bff','#ffd29a','#5ad7ff'],nF=Math.max(2,Math.round(A.h/.34)),fh=A.h/nF;
  skin(A,(wu,hu)=>{const {W,H,nF,fp}=dims(wu,hu),[c,g]=CV(W,H),nb=Math.max(2,Math.round(W/40)),bw=W/nb;g.fillStyle='#120d1a';g.fillRect(0,0,W,H);
   for(let f=0;f<nF;f++){const yT=f*fp,ground=f===nF-1,club=!ground&&f===nF-2&&nF>=3;
    if(ground){g.fillStyle='#07060e';g.fillRect(3,yT+fp*.1,W-6,fp*.9);const nc=Math.max(3,Math.round(W/27)),cw=W/nc,door=nc>>1;
     for(let i=0;i<nc;i++){const px=i*cw+2;if(i===door){g.fillStyle='#ffd9ff';g.fillRect(px+2,yT+fp*.25,cw-6,fp*.75);continue;}
      g.fillStyle='#1e1830';g.fillRect(px,yT+fp*.3,cw-4,fp*.7);g.fillStyle=`hsl(${rand()*360|0},100%,60%)`;g.fillRect(px+3,yT+fp*.4,cw-10,fp*.16);
      g.fillStyle=`hsl(${rand()*360|0},100%,55%)`;g.fillRect(px,yT+fp*.3,cw-4,fp*.06);g.fillStyle='rgba(255,255,255,.85)';for(let p=0;p<5;p++)g.fillRect(px+4+rand()*(cw-14),yT+fp*.41+rand()*fp*.12,2,2);}
     g.fillStyle='rgba(120,60,255,.35)';g.fillRect(3,H-8,W-6,8);g.fillStyle='#00f0ff';g.fillRect(0,yT,W,3);}
    else if(club){const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#ff2fc8');gr.addColorStop(.5,'#7a2cff');gr.addColorStop(1,'#20e0ff');g.fillStyle=gr;g.fillRect(3,yT+fp*.12,W-6,fp*.76);
     g.fillStyle='rgba(0,0,0,.45)';for(let k=yT+fp*.12;k<yT+fp*.88;k+=4)g.fillRect(3,k,W-6,2);
     g.fillStyle='#0a0612';for(let k=0;k<W/10;k++){const px=6+rand()*(W-12),h=fp*(.25+rand()*.15);g.fillRect(px,yT+fp*.88-h,6,h);g.beginPath();g.arc(px+3,yT+fp*.88-h-4,4,0,7);g.fill();}
     for(let k=0;k<6;k++){g.fillStyle=['#00ffff','#ff00cc','#ffffff'][k%3];g.fillRect(rand()*W*.8,yT+fp*(.15+rand()*.65),W*(.08+rand()*.15),2+rand()*4);}}
    else for(let i=0;i<nb;i++){g.fillStyle=rand()>.3?RC[(rand()*4)|0]:'#1c1626';g.fillRect(i*bw+bw*.2,yT+fp*.2,bw*.6,fp*.55);g.fillStyle='#000';g.fillRect(i*bw+bw*.49,yT+fp*.2,1.5,fp*.55);}
    if(f)g.fillStyle='#ff30d0',g.fillRect(0,yT,W,2);}
   return new THREE.MeshLambertMaterial({color:0x14101c,emissive:0xffffff,emissiveMap:new THREE.CanvasTexture(c),emissiveIntensity:.95});});
  // neon: cyan/magenta corners, a cyan band over the arcade
  const NB=c=>new THREE.MeshBasicMaterial({color:c});
  for(const sx of [1,-1])for(const sz of [1,-1]){const m=new THREE.Mesh(new THREE.BoxGeometry(.025,A.h,.025),NB(sx*sz>0?0x00ffff:0xff00cc));m.position.set(sx*(A.w/2+.012),A.h/2,sz*(A.d/2+.012));A.G.add(m);}
  const band=new THREE.Mesh(new THREE.BoxGeometry(A.w+.03,.02,A.d+.03),NB(0x00ffff));band.position.y=fh;A.G.add(band);
  // club floor pulses with the beat
  if(nF>=3){const cm=ADD(0xff40d0,.3);clubMs.push(cm);for(const s of [1,-1])longFace(A,cm,0,fh*1.5,A.L*.97,fh*.76,s,.012);}
  // the GLITCH sign on the roof: white letters with cyan/magenta ghosts that tear apart every few seconds
  const [tc,tx]=CV(512,128);tx.font='bold 92px "Courier New",monospace';tx.textAlign='center';tx.textBaseline='middle';tx.fillStyle='#fff';tx.fillText('GLITCH',256,66);
  for(let k=0;k<4;k++){const yy=(rand()*100)|0,hh=4+((rand()*10)|0),d=tx.getImageData(0,yy,512,hh);tx.clearRect(0,yy,512,hh);tx.putImageData(d,((rand()-.5)*30)|0,yy);}
  const tT=new THREE.CanvasTexture(tc),sw=Math.min(1.4,A.L*.9),sh=sw/4,sy=A.topAll-A.y0+.06+sh/2;
  for(const s of [1,-1]){const c1=longFace(A,ADD(0x00ffff,.9,tT),0,sy,sw,sh,s,-.07),m1=longFace(A,ADD(0xff00cc,.9,tT),0,sy,sw,sh,s,-.075),
   w1=longFace(A,new THREE.MeshBasicMaterial({map:tT,transparent:true,depthWrite:false}),0,sy,sw,sh,s,-.065);
   gs.push({c:c1,m:m1,w:w1,p0:w1.position.clone(),pc:c1.position.clone(),pm:m1.position.clone(),ax:new THREE.Vector3(1,0,0).applyQuaternion(w1.quaternion)});}
  tops.push(A.topAll+sh+.1);}
 // ===== GARDEN (Petite Pleasures): cutesy Japanese café on the ground floor, rooms above =====
 const Bq=restyleBase('petite');
 if(Bq){const nF=Math.max(2,Math.round(Bq.h/.34)),fh=Bq.h/nF,LM_=(c,e)=>new THREE.MeshLambertMaterial({color:c,emissive:e||0});
  skin(Bq,(wu,hu)=>{const {W,H,nF,fp}=dims(wu,hu),[mc,mx]=CV(W,H),[ec,ex]=CV(W,H),nb=Math.max(2,Math.round(W/48)),bw=W/nb;
   mx.fillStyle='#f6dfe4';mx.fillRect(0,0,W,H);ex.fillStyle='#000';ex.fillRect(0,0,W,H);
   for(let f=0;f<nF;f++){const yT=f*fp;
    if(f===nF-1){mx.fillStyle='#7a5236';mx.fillRect(0,yT,W,fp);const door=nb>>1;
     for(let i=0;i<nb;i++){const px=i*bw+bw*.1,w=bw*.8,gy=yT+fp*.18,gh=fp*.76;
      if(i===door){mx.fillStyle='#3a2418';mx.fillRect(px+w*.2,gy,w*.6,fp*.82);ex.fillStyle='#ffc890';ex.fillRect(px+w*.24,gy+fp*.3,w*.52,fp*.5);
       for(let k=0;k<3;k++){mx.fillStyle='#ff9ec4';mx.fillRect(px+w*.22+k*w*.19,gy-2,w*.17,fp*.3);mx.fillStyle='#fff';mx.beginPath();mx.arc(px+w*.3+k*w*.19,gy+fp*.14,2.5,0,7);mx.fill();}continue;}
      mx.fillStyle='#ffe4c4';mx.fillRect(px,gy,w,gh);ex.fillStyle='#ffcf96';ex.fillRect(px,gy,w,gh);
      [mx,ex].forEach(c=>{c.fillStyle=c===mx?'#4a3022':'#000';c.fillRect(px+w/2-1,gy,2,gh);c.fillRect(px,gy+gh*.45,w,2);});
      for(let k=0;k<3;k++){const cx=px+6+rand()*(w-12),cy=gy+gh*(.6+rand()*.3),col=['#ffb3d1','#c8f0d8','#fff3a0','#d9c2ff'][k%4];[mx,ex].forEach(c=>{c.fillStyle=col;c.beginPath();c.arc(cx,cy,3.5,0,7);c.fill();});}}}
    else for(let i=0;i<nb;i++){const px=i*bw+bw*.22,py=yT+fp*.18,w=bw*.56,h=fp*.56,lit=rand()>.25;
     mx.fillStyle='#6b4a3a';mx.fillRect(px-3,py-3,w+6,h+6);mx.fillStyle='#fff1d8';mx.fillRect(px,py,w,h);if(lit){ex.fillStyle='#ffd9a0';ex.fillRect(px,py,w,h);}
     [mx,ex].forEach(c=>{c.fillStyle=c===mx?'#6b4a3a':'#000';for(let a=1;a<3;a++)c.fillRect(px+a*w/3,py,1.5,h);for(let b=1;b<5;b++)c.fillRect(px,py+b*h/5,w,1.5);});
     mx.fillStyle='#5c8a4a';mx.fillRect(px-4,py+h+4,w+8,5);for(let k=0;k<5;k++){mx.fillStyle=['#ff8fb8','#ffc2d9','#ffffff'][k%3];mx.beginPath();mx.arc(px+k*w/4,py+h+3,2.4,0,7);mx.fill();}}}
   return new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(mc),emissive:0xffffff,emissiveMap:new THREE.CanvasTexture(ec),emissiveIntensity:.85});});
  // grey tiled eave wrapping the café, paper lanterns beneath it, cherry blossoms in planters
  const eave=new THREE.Mesh(new THREE.BoxGeometry(Bq.w+.22,.035,Bq.d+.22),LM_(0x52595e));eave.position.y=fh+.01;Bq.G.add(eave);
  const lip=new THREE.Mesh(new THREE.BoxGeometry(Bq.w+.26,.02,Bq.d+.26),LM_(0x383e42));lip.position.y=fh-.008;Bq.G.add(lip);
  const lg=new THREE.CylinderGeometry(.03,.03,.075,10),nl=Math.max(3,Math.round(Bq.L/.32));
  for(const s of [1,-1])for(let k=0;k<nl;k++){const m=new THREE.Mesh(lg,new THREE.MeshBasicMaterial({color:k%2?0xff7a9a:0xff4a5a}));const u=-Bq.L/2+.1+k*(Bq.L-.2)/(nl-1),o=.12;
   if(Bq.zLong)m.position.set(u,fh-.09,s*(Bq.d/2+o));else m.position.set(s*(Bq.w/2+o),fh-.09,u);Bq.G.add(m);}
  const blossom=(px,pz,py,r,pink)=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(.012,.016,r*.9,6),LM_(0x5a3a28));t.position.set(px,py+r*.45,pz);Bq.G.add(t);
   const c=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),LM_(pink?0xf9b8d4:0x5d9a52,pink?0x3a1020:0));c.position.set(px,py+r*1.2,pz);c.scale.y=.8;c.castShadow=true;Bq.G.add(c);};
  for(const s of [1,-1])for(const e of [1,-1]){const u=e*(Bq.L/2-.1),o=s*(Bq.S/2+.2),px=Bq.zLong?u:o,pz=Bq.zLong?o:u;
   const pl=new THREE.Mesh(new THREE.BoxGeometry(.15,.08,.15),LM_(0x7a5236));pl.position.set(px,.04,pz);Bq.G.add(pl);blossom(px,pz,.08,.13,true);}
  // the Garden sign above the eave, on both long faces
  const [sc,sx]=CV(512,128);sx.fillStyle='#ff8fb8';sx.beginPath();sx.moveTo(40,8);sx.arcTo(504,8,504,120,40);sx.arcTo(504,120,8,120,40);sx.arcTo(8,120,8,8,40);sx.arcTo(8,8,504,8,40);sx.fill();
  sx.font='bold 72px "Trebuchet MS",sans-serif';sx.textAlign='center';sx.textBaseline='middle';sx.fillStyle='#fff';sx.fillText('Garden ✿',256,68);
  const sT=new THREE.CanvasTexture(sc),gw=Math.min(.7,Bq.L*.55);for(const s of [1,-1])longFace(Bq,new THREE.MeshBasicMaterial({map:sT,transparent:true}),0,fh+.05+gw/8,gw,gw/4,s,.02);
  // rooftop garden (only if the old roof is flat): low wooden railing, blossoms and greenery, a little pergola, lanterns
  if(!Bq.roofBusy){const T=Bq.h,W=LM_(0x7a5236);
   for(const [w,d,x0,z0] of [[Bq.w,.03,0,Bq.d/2-.02],[Bq.w,.03,0,-Bq.d/2+.02],[.03,Bq.d,Bq.w/2-.02,0],[.03,Bq.d,-Bq.w/2+.02,0]]){const r=new THREE.Mesh(new THREE.BoxGeometry(w,.07,d),W);r.position.set(x0,T+.035,z0);Bq.G.add(r);}
   for(let k=0;k<5;k++)blossom((rand()-.5)*(Bq.w-.35),(rand()-.5)*(Bq.d-.35),T,.09+rand()*.04,k<3);
   for(const a of [1,-1])for(const b of [1,-1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.025,.2,.025),W);p.position.set(Bq.w*.18+a*.15,T+.1,b*.15);Bq.G.add(p);}
   const pg=new THREE.Mesh(new THREE.BoxGeometry(.38,.02,.38),W);pg.position.set(Bq.w*.18,T+.21,0);Bq.G.add(pg);
   for(let k=0;k<3;k++){const m=new THREE.Mesh(lg,new THREE.MeshBasicMaterial({color:0xff8fb0}));m.scale.setScalar(.75);m.position.set(-Bq.w*.25+k*.12,T+.08,-Bq.d*.22);Bq.G.add(m);}}
  tops.push(Bq.topAll+(Bq.roofBusy?.1:.35));}
 // animation: the GLITCH sign tears and flickers; the club floor pulses with the beat
 FRAMEHOOKS.push(()=>{const t=performance.now()/1000,burst=(Math.sin(t*1.3)+Math.sin(t*2.9+1))>1.55,b=Math.pow(.5+.5*Math.cos(t*Math.PI*2*2.13),3);
  gs.forEach(s=>{const j=burst?.04+Math.random()*.05:.012;s.c.position.copy(s.pc).addScaledVector(s.ax,-j);s.m.position.copy(s.pm).addScaledVector(s.ax,j);
   s.w.position.copy(s.p0).addScaledVector(s.ax,burst?(Math.random()-.5)*.03:0);s.w.material.opacity=burst&&Math.random()<.3?.35:1;});
  clubMs.forEach(m=>m.opacity=.12+.35*b);});
 return tops.length?Math.max(...tops)+.3:2;}
