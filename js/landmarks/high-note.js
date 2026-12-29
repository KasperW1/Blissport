'use strict';
// ---------------- HIGH NOTE (URL) — a club in Skyblock: one white-and-gold spire on a round two-storey base ----------------
function highNote(x,y,did){
 const H=9.2,BR=2,BH=.9,GOLD=[1,.8,.35],WH=[.92,.9,.86];
 civOnlyArea((px,py)=>Math.hypot(px-x,py-y)<2.8);
 // plaza: pale stone, a ring of trees and lamps
 box(CYL,x,y,5.4,5.4,.04,0,[.78,.76,.72],did);
 for(let k=0;k<14;k++){const a=k/14*6.283;if(Math.abs(Math.sin(a)-1)<.05)continue;const tx=x+Math.cos(a)*2.45,ty=y+Math.sin(a)*2.45;
  TREES.push({x:tx,y:ty,w:.36,dp:.36,h:.42,r:rand()*6,c:[.2,.42,.22],did,y0:.04});LAMPS.push({x:x+Math.cos(a+.22)*2.35,y:y+Math.sin(a+.22)*2.35,h:.35,c:[1,.82,.5]});}
 // the round two-storey base: golden-lit glass between gold mullions, a floor band
 const glassT=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=128;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1024,128);
  for(let i=0;i<64;i++)for(let f=0;f<2;f++){const lit=hash(i,f+5);g.fillStyle=`rgba(255,${190+lit*40|0},${100+lit*60|0},${.55+lit*.45})`;g.fillRect(i*16+2,f*64+8,12,48);}
  g.fillStyle='#ffd27a';for(let i=0;i<64;i++)g.fillRect(i*16,0,2,128);g.fillRect(0,60,1024,4);
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(3,1);return t;})();
 const gm=new THREE.MeshLambertMaterial({color:0x3a3020,emissive:0xffffff,emissiveMap:glassT,emissiveIntensity:.9,side:THREE.DoubleSide});
 const drum=new THREE.Mesh(new THREE.CylinderGeometry(BR,BR,BH,72,1,true),gm);drum.position.set(x-MW/2,BH/2+.04,y-MH/2);drum.castShadow=true;drum.receiveShadow=true;scene.add(drum);
 box(CYL,x,y,4.45,4.45,.1,0,WH,did,BH+.04);NCYL.push({x,y,w:4.5,dp:4.5,h:.03,r:0,c:GOLD.map(v=>v*.85),did,y0:BH+.1});
 box(CYL,x,y,3.1,3.1,.25,0,WH,did,BH+.14);NCYL.push({x,y,w:3.14,dp:3.14,h:.02,r:0,c:GOLD.map(v=>v*.7),did,y0:BH+.39});
 // entrance: gold canopy, warm doorway, the name in gold
 box(PROP,x,y+BR+.18,.9,.4,.04,0,[.85,.65,.25],did,.52);box(NEON,x,y+BR+.02,.55,.02,.45,0,[1,.82,.5],did,.04);
 sign('HIGH NOTE',x,y+BR+.4,.72,1.4,0,'#ffd27a');
 // the spire: four curved fins at the foot sweeping up into one tapering white-and-gold needle
 const NR=56,NS=72,R0=1.05,pos=[],uv=[],idx=[],y0=BH+.3;
 for(let j=0;j<=NR;j++){const t=j/NR,fin=Math.pow(1-t,1.3);
  for(let i=0;i<=NS;i++){const th=i/NS*Math.PI*2,lobe=1+.55*Math.pow(Math.abs(Math.cos(2*th)),5)*fin,flare=1+Math.max(0,.14-t)*3,r=(R0*Math.pow(1-t,1.5)+.025)*lobe*flare;
   pos.push(Math.cos(th)*r,y0+t*H,Math.sin(th)*r);uv.push(i/NS,t);}}
 for(let j=0;j<NR;j++)for(let i=0;i<NS;i++){const a=j*(NS+1)+i,b=a+NS+1;idx.push(a,b,a+1,b,b+1,a+1);}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));sg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));sg.setIndex(idx);sg.computeVertexNormals();
 const seamT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,512);
  for(let k=0;k<8;k++){const xx=k*64,gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'rgba(255,215,130,.9)');gr.addColorStop(1,'rgba(255,190,90,.6)');g.fillStyle=gr;g.fillRect(xx-(k%2?2:3),0,k%2?4:6,512);}
  for(let k=0;k<4;k++){const gr=g.createLinearGradient(0,512,0,300);gr.addColorStop(0,'rgba(255,190,90,.55)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(k*128+32-14,300,28,212);}
  return new THREE.CanvasTexture(c);})();
 const smat=new THREE.MeshLambertMaterial({color:0x8a8580,emissive:0xffffff,emissiveMap:seamT,emissiveIntensity:.8,side:THREE.DoubleSide});
 const spire=new THREE.Mesh(sg,smat);spire.position.set(x-MW/2,0,y-MH/2);spire.castShadow=true;scene.add(spire);
 box(CYL,x,y,.05,.05,.9,0,GOLD,did,y0+H);BEAC.push({x,y,h:y0+H+.95,did});LAMPS.push({x,y,h:y0+.4,c:[1,.85,.5]});
 // day: white metal that throws the sun back in a glare; night: warm glass and glowing gold seams
 const sN=new THREE.Color(0x8a8580),sD=new THREE.Color(0xffffff),gN=new THREE.Color(0x3a3020),gD=new THREE.Color(0x9a8a6a);
 VHOOKS.push(e=>{smat.color.copy(sN).lerp(sD,e);smat.emissiveIntensity=.8-.55*e;gm.color.copy(gN).lerp(gD,e);gm.emissiveIntensity=.9-.7*e;});
 return y0+H+1.2;}
