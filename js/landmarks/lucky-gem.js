'use strict';
// ---------------- THE LUCKY GEM (URL) — replaces the former Dollhouse in the Junction ----------------
// a faceted sapphire-glass dome; behind it a tower rising like the hilt of a sword whose blade is buried in the ground
function sapphireTower(x,y,did){
 const T=[x-1.6,y],H=11,GOLD=[1,.78,.3];
 civOnlyArea((px,py)=>((px-x)/2.7)**2+((py-y)/2.3)**2<1||Math.hypot(px-T[0],py-T[1])<1.5);
 // the sapphire: faceted egg-shaped dome of dark blue glass, a glowing lattice and golden glints (the city's light caught in the glass)
 const lat=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.fillStyle='#02040c';g.fillRect(0,0,512,256);
  g.strokeStyle='rgba(120,170,255,.85)';g.lineWidth=2;for(let k=-16;k<32;k++){g.beginPath();g.moveTo(k*32,0);g.lineTo(k*32+256,256);g.stroke();g.beginPath();g.moveTo(k*32+256,0);g.lineTo(k*32,256);g.stroke();}
  g.strokeStyle='rgba(200,220,255,.9)';g.lineWidth=5;for(let k=-4;k<8;k++){g.beginPath();g.moveTo(k*128,0);g.lineTo(k*128+256,256);g.stroke();g.beginPath();g.moveTo(k*128+256,0);g.lineTo(k*128,256);g.stroke();}
  for(let k=0;k<160;k++){g.fillStyle=`rgba(255,${190+hash(k,1)*50|0},90,${.5+hash(k,2)*.5})`;g.fillRect(hash(k,3)*512,hash(k,4)*256,3,3);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,1.5);return t;})();
 const dg=new THREE.SphereGeometry(1,30,14,0,Math.PI*2,0,Math.PI*.62).toNonIndexed();dg.computeVertexNormals();
 const dmat=new THREE.MeshLambertMaterial({color:0x0b1f66,emissive:0xffffff,emissiveMap:lat,emissiveIntensity:.9});
 const dome=new THREE.Mesh(dg,dmat);dome.scale.set(2.2,1.55,1.8);dome.position.set(x-MW/2,.57,y-MH/2);dome.castShadow=true;dome.receiveShadow=true;scene.add(dome);
 // gilded base ring with a glowing rim, gold uplights, and a fan of gold blades over the entrance facing Grand Avenue
 box(CYL,x,y,4.7,3.9,.12,0,[.75,.58,.25],did);NCYL.push({x,y,w:4.75,dp:3.95,h:.03,r:0,c:GOLD.map(v=>v*.8),did,y0:.12});
 for(let k=0;k<20;k++){const a=k/20*6.283;LAMPS.push({x:x+Math.cos(a)*2.45,y:y+Math.sin(a)*2.05,h:.2,c:[1,.78,.4]});}
 for(let k=-3;k<=3;k++){const a=k*.22;box(NEON,x+2.25+Math.cos(a)*.35,y+Math.sin(a)*.6,.5,.04,.03,-a,GOLD,did,.75-Math.abs(k)*.06);}
 box(PROP,x+2.15,y,.5,1.3,.06,0,[.75,.58,.25],did,.8);box(NEON,x+2.17,y,.04,.9,.6,0,[1,.85,.55],did,.12);
 // the hilt: narrow grip flaring into a spiked crossguard crown (wide face toward the avenue)
 const NR=44,NS=56,W0=2.4,D0=1.6,pos=[],uv=[],idx=[],sm=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t);};
 for(let j=0;j<=NR;j++){const t=j/NR;
  for(let i=0;i<=NS;i++){const th=i/NS*Math.PI*2,c=Math.cos(th),s=Math.sin(th),sx=Math.sign(c)*Math.pow(Math.abs(c),.7),sz=Math.sign(s)*Math.pow(Math.abs(s),.7),
   sp=sm(.78,1,t)*Math.pow(Math.abs(Math.sin(th*4)),3),w=W0*(.5+1.05*Math.pow(t,2.6))*(1+.12*sp),d=D0*(.62+.38*Math.pow(t,1.8))*(1+.12*sp);
   pos.push(sx*d/2,t*H+sp*1.2,sz*w/2);uv.push(i/NS,t);}}
 for(let j=0;j<NR;j++)for(let i=0;i<NS;i++){const a=j*(NS+1)+i,b=a+NS+1;idx.push(a,b,a+1,b,b+1,a+1);}
 {const c0=pos.length/3;pos.push(0,H+.25,0);uv.push(.5,1);for(let i=0;i<NS;i++){const a=NR*(NS+1)+i;idx.push(c0,a+1,a);}}
 const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));tg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));tg.setIndex(idx);tg.computeVertexNormals();
 const led=(()=>{const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,1024);
  for(let r=0;r<80;r++)for(let k=0;k<40;k++)if(hash(r*7+k,k*3)<.35){g.fillStyle='rgba(255,200,120,.35)';g.fillRect(k*12.8+3,r*12.8+4,6,5);}
  g.lineWidth=3;for(let k=0;k<16;k++){g.strokeStyle=k%4===0?'rgba(255,225,150,1)':'rgba(200,255,200,.85)';g.beginPath();
   for(let yy=0;yy<=1024;yy+=16){const xx=k*32+16+Math.sin(yy/1024*Math.PI)*(k%2?8:-8);yy?g.lineTo(xx,yy):g.moveTo(xx,yy);}g.stroke();}
  g.fillStyle='rgba(180,255,190,.9)';for(let k=0;k<22;k++)g.fillRect(hash(k,9)*512,0,2,120+hash(k,8)*160);
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(2,1);return t;})();
 const tmat=new THREE.MeshLambertMaterial({color:0x2c2618,emissive:0xffffff,emissiveMap:led,emissiveIntensity:.85,side:THREE.DoubleSide});
 const tower=new THREE.Mesh(tg,tmat);tower.position.set(T[0]-MW/2,0,T[1]-MH/2);tower.castShadow=true;tower.receiveShadow=true;scene.add(tower);
 // pommel: a small lattice-glass dome, then a golden spire with an ornament
 const pm=new THREE.Mesh(new THREE.SphereGeometry(1,18,10),dmat);pm.scale.set(.55,.7,.55);pm.position.set(T[0]-MW/2,H+.55,T[1]-MH/2);scene.add(pm);
 box(CYL,T[0],T[1],.05,.05,1.6,0,GOLD,did,H+1.1);
 const orn=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshLambertMaterial({color:0xd8a840,emissive:0x3a2a08}));orn.scale.set(.12,.22,.12);orn.position.set(T[0]-MW/2,H+2.75,T[1]-MH/2);scene.add(orn);
 LAMPS.push({x:T[0],y:T[1],h:H+1,c:[.6,.8,1]});
 // day: deep blue glass and bronze-gold facade; night: glowing lattice and light lines
 const cN=new THREE.Color(0x0b1f66),cD=new THREE.Color(0x2a4fb0),tN=new THREE.Color(0x2c2618),tD=new THREE.Color(0xa89466);
 VHOOKS.push(e=>{dmat.color.copy(cN).lerp(cD,e);dmat.emissiveIntensity=.9-.75*e;tmat.color.copy(tN).lerp(tD,e);tmat.emissiveIntensity=.85-.77*e;});
 // the name in gold light across the top of the crown, facing the avenue
 sign('THE LUCKY GEM',T[0]+.86,T[1],H-.55,2.3,Math.PI/2,'#ffcf5a');
 return H+2.9;}
