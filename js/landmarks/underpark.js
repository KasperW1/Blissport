'use strict';
// ---------------- THE UNDERPARK (URL) — underground rave in an abandoned two-level parking garage ----------------
// Sized like a real city-block garage (~2.2 x 1.7 units, two low levels); neighbouring buildings stand right up against it.
function underPark(x,y,did){
 const S=.4,CON=[.46,.45,.42],NC=[[1,.25,.85],[.2,.9,1],[.6,.3,1],[.3,1,.5]],W=(u,h,v)=>[x+u*S-MW/2,h*S,y+v*S-MH/2];
 const B=(L,u,v,w,d,h,r,c,y0)=>box(L,x+u*S,y+v*S,w*S,d*S,h*S,r,c,did,(y0||0)*S);
 const ADD=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 civOnlyArea((px,py)=>Math.abs(px-x)<3.05*S&&py>y-2.3*S&&py<y+4.5*S);
 // ground floor slab, columns (a few missing, some wrapped in neon)
 B(PROP,0,0,5.6,4.2,.05,0,CON.map(v=>v*.8));
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(hash(i,j+11)<.12)continue;const cu=-2.6+i*1.3,cv=-1.95+j*1.3;
  B(PROP,cu,cv,.16,.16,.55,0,CON);if(hash(i+7,j)>.55)B(NEON,cu,cv,.18,.18,.05,0,NC[(i+j)%4],.3);}
 // upper deck: slabs with broken-out sections, rubble below
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){const cu=-2.1+i*1.4,cv=-1.4+j*1.4;
  if(hash(i,j+3)<.3){for(let k=0;k<4;k++)B(PROP,cu+(rand()-.5)*.9,cv+(rand()-.5)*.9,.2+rand()*.3,.2+rand()*.3,.05+rand()*.08,rand()*3,CON.map(v=>v*.85),.05);continue;}
  B(PROP,cu,cv,1.38,1.38,.1,0,CON,.55);}
 B(PROP,0,-2.1,5.6,.08,.16,0,CON,.65);B(PROP,0,2.1,5.6,.08,.16,0,CON,.65);B(PROP,2.8,0,.08,4.2,.16,0,CON,.65);
 // abandoned upper floors: more open decks stacked above, dark and empty — fallen-in slabs, broken parapets, a few dead cars, weeds on the roof
 const SY=.6,DK=CON.map(v=>v*.82);
 for(let L=2;L<=4;L++){const sy0=.55+SY*(L-1),cy0=sy0-SY+.1,top=sy0+.1;
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(hash(i,j+L*13)<.15)continue;B(PROP,-2.6+i*1.3,-1.95+j*1.3,.16,.16,SY-.1,0,DK,cy0);}
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const cu=-2.1+i*1.4,cv=-1.4+j*1.4;
   if(hash(i+L,j+L*5)<.14+.07*L)continue;
   B(PROP,cu,cv,1.38,1.38,.1,0,DK,sy0);
   if(hash(i*3+L,j+9)>.84)B(PROP,cu+.2,cv,.42,.75,.22,hash(i,L)*.6-.3,[[.45,.32,.26],[.32,.36,.4],[.5,.48,.4]][(i+j+L)%3].map(v=>v*.8),top);
   if(L===4&&hash(i+5,j+L)>.55)TREES.push({x:x+(cu+(rand()-.5)*.8)*S,y:y+(cv+(rand()-.5)*.8)*S,w:.1+rand()*.08,dp:.1+rand()*.08,h:.07+rand()*.06,r:rand()*6,c:[.24,.34,.17],did,y0:top*S});}
  for(let i=0;i<4;i++){const cu=-2.1+i*1.4;if(hash(i,L+21)>.22)B(PROP,cu,-2.1,1.38,.08,.16,0,DK,top);if(hash(i,L+31)>.22)B(PROP,cu,2.1,1.38,.08,.16,0,DK,top);}
  for(let j=0;j<3;j++){const cv=-1.4+j*1.4;if(hash(j,L+41)>.22)B(PROP,-2.8,cv,.08,1.38,.16,0,DK,top);if(hash(j,L+51)>.22)B(PROP,2.8,cv,.08,1.38,.16,0,DK,top);}}
 // stair core rising past the roof deck
 B(PROP,2.45,-1.75,.6,.6,.55+SY*3+.6,0,DK.map(v=>v*.9));
 // graffiti half-wall on the west side
 B(PROP,-2.85,0,.08,4.2,.5,0,CON);
 const gT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');g.fillStyle='#6a6862';g.fillRect(0,0,512,64);
  for(let k=0;k<16;k++){g.strokeStyle=`hsl(${rand()*360|0},90%,${45+rand()*20|0}%)`;g.lineWidth=2+rand()*5;g.beginPath();let px=rand()*512,py=10+rand()*44;g.moveTo(px,py);
   for(let s=0;s<6;s++){px+=rand()*30-8;py=Math.max(6,Math.min(58,py+rand()*24-12));g.lineTo(px,py);}g.stroke();}
  g.font='bold 30px Impact,sans-serif';g.fillStyle='#ff4fd8';g.fillText('UNDERPARK',160,44);g.strokeStyle='#111';g.lineWidth=1.5;g.strokeText('UNDERPARK',160,44);return new THREE.CanvasTexture(c);})();
 const gw=new THREE.Mesh(new THREE.PlaneGeometry(4.2*S,.5*S),new THREE.MeshLambertMaterial({map:gT}));gw.rotation.y=-Math.PI/2;gw.position.set(...W(-2.9,.25,0));scene.add(gw);
 // the ramp down: grey concrete into darkness into the magenta glow of the level below
 const rT=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,256,0,0);
  gr.addColorStop(0,'#5a5852');gr.addColorStop(.55,'#1a1618');gr.addColorStop(.8,'#3a0f3a');gr.addColorStop(1,'#ff3fd0');g.fillStyle=gr;g.fillRect(0,0,128,256);
  g.fillStyle='rgba(240,220,90,.5)';for(let k=0;k<5;k++)g.fillRect(60,214-k*40,8,22);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(4,0,4,256);g.fillRect(120,0,4,256);return new THREE.CanvasTexture(c);})();
 const rampM=new THREE.MeshBasicMaterial({map:rT}),ramp=new THREE.Mesh(new THREE.PlaneGeometry(1.4*S,2.3*S),rampM);ramp.rotation.x=-Math.PI/2;ramp.position.set(...W(0,.05,3.25));scene.add(ramp);
 B(PROP,-.75,3.25,.1,2.3,.22,0,CON);B(PROP,.75,3.25,.1,2.3,.22,0,CON);
 const portalM=ADD(0xff3fd0,.8),portal=new THREE.Mesh(new THREE.PlaneGeometry(1.4*S,.4*S),portalM);portal.position.set(...W(0,.2,2.14));scene.add(portal);
 B(PROP,-.98,2.3,.24,.2,.42,0,[.06,.06,.07]);B(PROP,.98,2.3,.24,.2,.42,0,[.06,.06,.07]);
 sign('THE UNDERPARK',x,y+4.4*S,.32,.55,0,'#ff4fd8');
 // partygoers spilling out under the deck and around the ramp mouth
 for(let k=0;k<44;k++){const a=k<30,u=a?(rand()-.5)*4.6:(rand()-.5)*2.4,v=a?(rand()-.5)*3.4+.3:1.9+rand()*.6;
  B(PROP,u,v,.07,.07,.15+rand()*.04,0,[.08+rand()*.1,.07,.1+rand()*.1],.05);}
 for(const [u,v,c] of [[0,1.8,[1,.3,.85]],[-1.5,0,[.3,.85,1]],[1.5,-.5,[.6,.35,1]]])LAMPS.push({x:x+u*S,y:y+v*S,h:.3*S,c});
 // vent grates pulsing with the bass, lasers sweeping out of them
 const grates=[],lasers=[],lg=new THREE.CylinderGeometry(.008,.008,2.4,6);lg.translate(0,1.2,0);
 for(const [u,v] of [[-1.9,2.7],[1.9,2.7],[.4,-1.6]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.45*S,.45*S),ADD(0xff40d0,.8));m.rotation.x=-Math.PI/2;m.position.set(...W(u,.08,v));scene.add(m);grates.push(m);
  B(PROP,u,v,.55,.55,.05,0,[.15,.15,.15]);
  for(let s=0;s<2;s++){const L=new THREE.Mesh(lg,ADD(0x40ffd0,.6));L.position.set(...W(u,.08,v));scene.add(L);lasers.push(L);}}
 // coloured haze drifting out of the garage
 const hT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
 const hazes=[];for(const [u,v,s,c] of [[0,2.5,3.6,0xc040ff],[-1.1,.2,3,0xff40b0],[1.3,-.5,3,0x40a0ff]]){
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:hT,color:c,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));sp.scale.set(s*S,s*S*.45,1);sp.position.set(...W(u,.35,v));scene.add(sp);hazes.push(sp);}
 FRAMEHOOKS.push(()=>{const t=performance.now()/1000,beat=Math.pow(.5+.5*Math.cos(t*Math.PI*2*2.13),3);
  rampM.color.setScalar(.8+.2*beat);portalM.opacity=.45+.5*beat;
  grates.forEach((g,k)=>{g.material.opacity=.35+.6*beat;g.material.color.setHSL((t*.05+k*.3)%1,1,.6);});
  lasers.forEach((L,k)=>{L.rotation.z=Math.sin(t*.7+k*1.3)*.5;L.rotation.x=Math.cos(t*.5+k*1.7)*.4;L.material.color.setHSL((t*.08+k*.17)%1,1,.55);L.material.opacity=.3+.45*beat;});
  hazes.forEach((s,k)=>s.material.opacity=.22+.18*beat+.06*Math.sin(t*.3+k));});
 return 1.3;}
