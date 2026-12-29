'use strict';
// ---------------- THE MENAGERIE (overgrown Gothic mansion in a walled jungle) ----------------
function menagerie(x,y,did){
 const W=(mx,h,my)=>new THREE.Vector3(mx-MW/2,h,my-MH/2),STONE=[.17,.16,.15],SLATE=[.1,.1,.12],IRON=[.06,.06,.07],RX=4.5,RY=4.1,my=y-.3;
 const ivyC=()=>n01(mix([14,42,18],[42,92,34],rand())),jc=()=>n01(mix([16,56,24],[48,112,42],rand()));
 const mesh=(geo,mat,px,h,py)=>{const m=new THREE.Mesh(geo,mat);m.position.copy(W(px,h,py));m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;};
 // overgrown lawn covering the street grid inside the walls
 const lawnM=new THREE.MeshLambertMaterial({color:0x0e2612}),lawn=mesh(new THREE.CircleGeometry(1,72),lawnM,x,.022,y);lawn.scale.set(RX+.15,RY+.15,1);lawn.rotation.x=-Math.PI/2;
 // the mansion: main hall, two wings, tall front pavilion — steep slate gables
 const win=[.82,0,.55];
 [[x,my,4.2,2.4,2.4],[x-2.75,my+.3,1.5,2.2,2],[x+2.75,my+.3,1.5,2.2,2],[x,my+1.55,1.3,.8,3.1]].forEach(p=>box(BODY,p[0],p[1],p[2],p[3],p[4],0,STONE,did,0,{win}));
 box(ROOF,x,my,2.55,4.45,1.5,Math.PI/2,SLATE,did,2.4);
 for(const s of [-1,1])box(ROOF,x+s*2.75,my+.3,1.6,2.3,1.2,0,SLATE,did,2);
 box(ROOF,x,my+1.55,1.4,.9,1.4,0,SLATE,did,3.1);
 for(const s of [-1,1])for(const f of [-1,1]){box(BODY,x+s*1.25,my+f*.75,.5,.5,.6,0,STONE,did,2.55,{win:[.9,0,.3]});box(ROOF,x+s*1.25,my+f*.75,.56,.56,.4,0,SLATE,did,3.15);}
 for(const s of [-1,1]){box(PROP,x+s*1.6,my-.4,.3,.3,1.2,0,STONE,did,3.1);box(PROP,x+s*2.75,my-.3,.25,.25,.9,0,STONE,did,2.6);}
 // corner turrets with conical roofs
 const coneM=new THREE.MeshLambertMaterial({color:0x17171c});
 for(const s of [-1,1]){const tx=x+s*3.5,ty=my+1.4;box(CYL,tx,ty,.75,.75,2.8,0,STONE,did);mesh(new THREE.ConeGeometry(.46,1.2,14),coneM,tx,3.4,ty);
  for(let q=0;q<26;q++){const a=rand()*6.283,s2=R(.16,.32);TREES.push({x:tx+Math.cos(a)*.39,y:ty+Math.sin(a)*.39,w:s2,dp:s2,h:s2*.8,r:rand()*6,c:ivyC(),did,y0:2.8*Math.pow(rand(),.8)});}}
 // rear glass conservatory
 box(CYL,x,my-2.05,2,2,.25,0,STONE,did);
 const glass=mesh(domeG,new THREE.MeshLambertMaterial({color:0x2bd46a,emissive:0x1a6a34,emissiveIntensity:1,transparent:true,opacity:.55,depthWrite:false}),x,.25,my-2.05);glass.scale.set(.95,1,.95);
 const rib=new THREE.Mesh(new THREE.SphereGeometry(1,16,6,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0x9cffb8,wireframe:true,transparent:true,opacity:.35}));rib.position.copy(glass.position);rib.scale.copy(glass.scale);scene.add(rib);
 // ivy: clumps climbing every facade, vines hanging from the eaves
 const ivy=(cx,cy,w,dp,h,n)=>{for(let q=0;q<n;q++){const f=rand()*4|0,s=R(.16,.36),z=h*Math.pow(rand(),.75);let px,py;
   if(f<2){px=cx+R(-w/2,w/2);py=cy+(f?1:-1)*(dp/2+.04);}else{px=cx+(f===2?-1:1)*(w/2+.04);py=cy+R(-dp/2,dp/2);}
   TREES.push({x:px,y:py,w:s,dp:s,h:s*.8,r:rand()*6,c:ivyC(),did,y0:Math.max(0,z-s*.4)});}
  for(let q=0;q<n/6;q++){const f=rand()<.5?1:-1,L=R(.2,.75);box(PROP,cx+R(-w/2,w/2),cy+f*(dp/2+.03),.03,.03,L,0,ivyC(),did,h-L);}};
 ivy(x,my,4.2,2.4,2.4,230);ivy(x-2.75,my+.3,1.5,2.2,2,90);ivy(x+2.75,my+.3,1.5,2.2,2,90);ivy(x,my+1.55,1.3,.8,3.1,70);
 for(let q=0;q<40;q++){const px=x+R(-2.2,2.2),py=my+R(-1.25,1.25);TREES.push({x:px,y:py,w:R(.2,.4),dp:R(.2,.4),h:.2,r:rand()*6,c:ivyC(),did,y0:2.4+1.5*(1-Math.abs(py-my)/1.275)-.12});}
 // entrance: steps, glowing doorway, lanterns, stone path to the gate
 for(let k=0;k<4;k++)box(PROP,x,my+2.05+k*.18,1.1+k*.08,.18,.36-k*.09,0,STONE,did);
 box(NEON,x,my+1.96,.5,.03,.9,0,[1,.72,.38],did,.32);
 for(const s of [-1,1])LAMPS.push({x:x+s*.45,y:my+2,h:1.05,c:[1,.75,.4]});
 const p0=my+2.7,p1=y+RY;box(PROP,x,(p0+p1)/2,.7,p1-p0,.03,0,[.2,.17,.17],did);
 for(let py=p0+.3;py<p1;py+=.6)for(const s of [-1,1]){box(CYL,x+s*.45,py,.03,.03,.45,0,IRON,did);LAMPS.push({x:x+s*.45,y:py,h:.5,c:[1,.72,.38]});}
 // the jungle: canopy trees, tree ferns / palms, dense undergrowth
 const inM=(px,py)=>(Math.abs(px-x)<3.95&&py>my-1.4&&py<my+2.15)||(Math.abs(px-x)<1.15&&py<my-1.2&&py>my-3.1)||(Math.abs(px-x)<.6&&py>my+1.9);
 for(let q=0;q<460;q++){const a=rand()*6.283,rr=Math.sqrt(rand()),px=x+Math.cos(a)*rr*(RX-.3),py=y+Math.sin(a)*rr*(RY-.3);if(inM(px,py))continue;const k=rand();
  if(k<.4){const th=R(1,2.6),tw=R(.06,.12);box(CYL,px,py,tw,tw,th,0,[.22,.16,.11],did);
   for(let i=0,n=2+(rand()*2|0);i<n;i++)TREES.push({x:px+R(-.3,.3),y:py+R(-.3,.3),w:R(.6,1.15),dp:R(.6,1.15),h:R(.5,.9),r:rand()*6,c:jc(),did,y0:th-.35+i*.25});
   if(rand()<.3){const L=R(.4,1);box(PROP,px+R(-.3,.3),py+R(-.3,.3),.025,.025,L,0,ivyC(),did,th-L);}}
  else if(k<.6){const th=R(.6,1.5);box(CYL,px,py,.045,.045,th,0,[.25,.2,.14],did);TREES.push({x:px,y:py,w:R(.5,.8),dp:R(.5,.8),h:.18,r:rand()*6,c:jc(),did,y0:th});}
  else TREES.push({x:px,y:py,w:R(.3,.65),dp:R(.3,.65),h:R(.2,.5),r:rand()*6,c:jc(),did,y0:0});}
 // wrought-iron fence around the grounds, with a gap for the gate
 let prev=null;
 for(let k=0;k<=160;k++){const a=k/160*6.283;if(Math.abs(a-Math.PI/2)<.13){prev=null;continue;}const fx=x+Math.cos(a)*RX,fy=y+Math.sin(a)*RY;
  box(CYL,fx,fy,.035,.035,.55,0,IRON,did);
  if(prev){const dx=fx-prev[0],dy=fy-prev[1],L=Math.hypot(dx,dy),r=-Math.atan2(dy,dx);box(PROP,(fx+prev[0])/2,(fy+prev[1])/2,L,.025,.03,r,IRON,did,.48);box(PROP,(fx+prev[0])/2,(fy+prev[1])/2,L,.02,.02,r,IRON,did,.12);}
  prev=[fx,fy];if(k%16===8)LAMPS.push({x:fx,y:fy,h:.7,c:k%32===8?[1,.3,.45]:[1,.75,.4]});}
 // gate: stone pillars with lanterns, open iron leaves, name plate; red street lanterns outside
 for(const s of [-1,1]){box(PROP,x+s*.62,y+RY,.28,.28,.8,0,STONE,did);box(PROP,x+s*.62,y+RY,.34,.34,.06,0,STONE,did,.8);LAMPS.push({x:x+s*.62,y:y+RY,h:.98,c:[1,.75,.4]});
  box(PROP,x+s*.62-s*.2,y+RY+.18,.5,.03,.6,s*.65,IRON,did);box(CYL,x+s*1.45,y+RY+.6,.035,.035,.95,0,IRON,did);LAMPS.push({x:x+s*1.45,y:y+RY+.6,h:1,c:[1,.28,.42]});}
 sign('THE MENAGERIE',x,y+RY+.02,1.15,1.6,0,'#ffb35c');
 // low mist drifting through the grounds
 const mt=glowTex([[0,'rgba(150,170,160,1)'],[1,'rgba(150,170,160,0)']],64);
 for(let q=0;q<10;q++){const a=rand()*6.283,rr=R(1,3.5),m=new THREE.Mesh(new THREE.PlaneGeometry(R(2.5,4),R(2.5,4)),new THREE.MeshBasicMaterial({map:mt,transparent:true,opacity:R(.12,.2),depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.copy(W(x+Math.cos(a)*rr,R(.25,.7),y+Math.sin(a)*rr*.85));scene.add(m);}
 const lN=new THREE.Color(0x0e2612),lD=new THREE.Color(0x2f5a2a);
 VHOOKS.push(e=>{lawnM.color.copy(lN).lerp(lD,e);glass.material.emissiveIntensity=1-.85*e;});
 return 4.7;}
