'use strict';
// ---------------- PART 2: LANDMARKS, BRIDGES, HARBOUR, WATER ----------------
const NCYL=[];
// glowing neon sign: text string or a custom canvas drawing function
function sign(text,x,y,h,w,rot,col,o){o=o||{};const W=o.sq?256:512,Hh=o.sq?256:128,c=document.createElement('canvas');c.width=W;c.height=Hh;const g=c.getContext('2d');
 if(typeof text==='function')text(g);else{let fs=Hh*.66;const f=s=>`italic 900 ${s}px "Trebuchet MS","Arial Black",Arial,sans-serif`;g.font=f(fs);while(g.measureText(text).width>W*.92&&fs>14){fs-=3;g.font=f(fs);}
  g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.shadowBlur=24;g.fillStyle=col;g.fillText(text,W/2,Hh/2+2);g.fillText(text,W/2,Hh/2+2);g.shadowBlur=5;g.globalAlpha=.85;g.fillStyle='#fff';g.fillText(text,W/2,Hh/2+2);}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,o.h||w*Hh/W),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:o.op||1,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
 m.position.set(x-MW/2,h,y-MH/2);if(o.flat)m.rotation.x=-Math.PI/2;else m.rotation.y=rot||0;scene.add(m);return m;}
// twisting tower made of rotated, tapering floor-slices
function twist(x,y,H,base,dir,col,nc,did){const n=Math.round(H/.5),sh=H/n;let s=base;
 for(let i=0;i<n;i++){s=base*(1.12-.3*i/n);const r=dir*i*.05;box(BODY,x,y,s,s,sh,r,col,did,i*sh,{win:[.85,2,sh/2]});if(i%3===2)outline(x,y,s+.02,s+.02,(i+1)*sh,r,nc,did,.045);}
 outline(x,y,s,s,H,dir*n*.05,nc,did,.09);NCYL.push({x,y,w:s*.55,dp:s*.55,h:1.5,r:0,c:nc,did,y0:H});
 box(CYL,x,y,.07,.07,2.2,0,[.6,.6,.7],did,H+1.5);BEAC.push({x,y,h:H+3.75,did});return H+1.5;}
function plane(px,py,r,did){const C=[.72,.74,.8],at=(u,v)=>L2W(px,py,r,u,v);
 box(PROP,px,py,1.1,.16,.16,r,C,did,.08);box(PROP,...at(.05,0),.32,1.15,.03,r,C,did,.13);box(PROP,...at(-.45,0),.16,.42,.03,r,C,did,.2);box(PROP,...at(-.48,0),.16,.03,.26,r,[.6,.1,.15],did,.22);
 const [lx,ly]=at(.05,.58),[rx,ry]=at(.05,-.58);LAMPS.push({x:lx,y:ly,h:.16,c:[1,.2,.2]},{x:rx,y:ry,h:.16,c:[.2,1,.4]});BEAC.push({x:px,y:py,h:.28,did});}
function lmBuild(l){const RNG0=RNG;{let h=7;for(const ch of l.id)h=Math.imul(h^ch.charCodeAt(0),16777619);RNG=mulberry(h>>>0);}
 const d=D[ID[l.d]],did=ID[l.d],x=l.x,y=l.y;let top=l.h||2;(window.LMSEQ=window.LMSEQ||[]).push({id:l.id,n:VER.lists.map(L=>L.length),c:scene.children.length});
 switch(l.id){
 case 'velvets':{top=velvets(x,y,did);break;}
 case 'candy':{box(BODY,x,y,1.4,1.4,3.4,0,[.3,.08,.18],did,0,{win:[.8,2,.3]});
  for(let k=0;k<7;k++)outline(x,y,1.42,1.42,.45+k*.45,0,k%2?[1,1,1]:[1,.3,.7],did,.06);
  box(CYL,x+.45,y+.45,.06,.06,2.3,0,[.8,.8,.85],did,3.4);
  sign(g=>{g.shadowColor='#ff3da5';g.shadowBlur=18;for(let r=110,k=0;r>8;r-=14,k++){g.beginPath();g.arc(128,128,r,0,7);g.fillStyle=k%2?'#ffe6f3':'#ff3da5';g.fill();}},x+.45,y+.45,6.3,1.3,0,'',{sq:1,h:1.3});
  sign('CANDYSHOP',x,y+.73,2.6,1.9,0,'#ff6fd0');top=7.1;break;}
 case 'vault':{box(BODY,x,y,1.9,1.7,2.6,0,[.1,.08,.07],did,0,{win:[.25,0,.4]});box(PROP,x,y,2.1,1.9,.3,0,[.16,.13,.1],did);
  outline(x,y,1.9,1.7,2.6,0,[1,.78,.3],did,.08);outline(x,y,1.95,1.75,.3,0,[1,.78,.3],did,.05);
  sign(g=>{g.strokeStyle='#ffcf5a';g.shadowColor='#ffae3d';g.shadowBlur=18;g.lineWidth=10;g.beginPath();g.arc(128,128,100,0,7);g.stroke();g.lineWidth=6;g.beginPath();g.arc(128,128,62,0,7);g.stroke();
   for(let k=0;k<6;k++){const a=k/6*6.283;g.beginPath();g.moveTo(128+Math.cos(a)*20,128+Math.sin(a)*20);g.lineTo(128+Math.cos(a)*62,128+Math.sin(a)*62);g.stroke();}},x,y+.87,1.2,1.3,0,'',{sq:1,h:1.3});
  sign('THE VAULT',x,y+.87,2.95,1.9,0,'#ffcf5a');for(const s of [-1,1])LAMPS.push({x:x+s*.8,y:y+1.1,h:.5,c:[1,.8,.4]});top=3;break;}
 case 'menagerie':{top=menagerie(x,y,did);break;}
 case 'sunday':{// a nightclub inside an old Gothic church; bell tower and entrance face the promenade and the sea
  const r=-Math.PI/4,at=(u,v)=>L2W(x,y,r,u-.3,v),W3=(u,v,h)=>{const [px,py]=at(u,v);return[px-MW/2,h,py-MH/2];},
   STN=[.3,.28,.31],SLT=[.12,.11,.14],NL=1.9,NW=1.3,WH=1.35,RH=1.05,TW=.65,TH=3.1,SP=1.45;
  // nave with steep slate roof and buttresses
  {const [px,py]=at(0,0);box(BODY,px,py,NL,NW,WH,r,STN,did,0,{win:[0,0,0]});box(ROOF,px,py,NW+.1,NL+.1,RH,r+Math.PI/2,SLT,did,WH);}
  for(const s of [-1,1])for(const u of [-.75,-.25,.25,.75]){const [px,py]=at(u,s*(NW/2+.07));box(PROP,px,py,.12,.14,1.05,r,STN,did);}
  // bell tower with belfry openings and a slate spire (crossed gables) topped by a neon cross
  const [tx,ty]=at(NL/2+TW/2,0);box(BODY,tx,ty,TW,TW,TH,r,STN,did,0,{win:[0,0,0]});
  box(ROOF,tx,ty,TW+.1,TW+.1,SP,r,SLT,did,TH);box(ROOF,tx,ty,TW+.1,TW+.1,SP,r+Math.PI/2,SLT,did,TH);
  box(NEON,tx,ty,.05,.05,.5,r,[1,.35,.75],did,TH+SP-.05);box(NEON,tx,ty,.05,.3,.05,r,[1,.35,.75],did,TH+SP+.25);
  // pulsing stained glass: side lancet windows, belfry openings, rose window, the arched doors
  const glass=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,side:THREE.DoubleSide}),doorM=new THREE.MeshBasicMaterial({color:0xff4fb0,side:THREE.DoubleSide});
  const lancet=(()=>{const c=document.createElement('canvas');c.width=64;c.height=192;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,192);
   gr.addColorStop(0,'#ff4fd8');gr.addColorStop(.5,'#9b5cff');gr.addColorStop(1,'#3d6bff');g.fillStyle=gr;
   g.beginPath();g.moveTo(4,192);g.lineTo(4,60);g.quadraticCurveTo(4,8,32,0);g.quadraticCurveTo(60,8,60,60);g.lineTo(60,192);g.closePath();g.fill();
   g.strokeStyle='rgba(20,0,30,.8)';g.lineWidth=3;for(let k=1;k<6;k++){g.beginPath();g.moveTo(4,40+k*28);g.lineTo(60,40+k*28);g.stroke();}g.beginPath();g.moveTo(32,0);g.lineTo(32,192);g.stroke();
   return new THREE.CanvasTexture(c);})();
  glass.map=lancet;
  const pane=(u,v,h,w,hh,face,mat)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),mat),[px,py]=at(u,v);m.position.set(px-MW/2,h,py-MH/2);m.rotation.y=r+face;scene.add(m);};
  for(const s of [-1,1])for(const u of [-.5,0,.5])pane(u,s*(NW/2+.012),.82,.22,.68,s>0?0:Math.PI,glass);
  for(const s of [-1,1])pane(NL/2+TW/2,s*(TW/2+.012),TH-.55,.16,.42,s>0?0:Math.PI,glass);
  pane(NL/2+TW+.012,0,.42,.42,.78,Math.PI/2,doorM);
  {const rs=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),C=['#ff4fd8','#9b5cff','#3d6bff','#ff3b5c','#ffd23f','#4fe0ff'];
    for(let k=0;k<12;k++){g.beginPath();g.moveTo(128,128);g.arc(128,128,120,k/12*6.283,(k+1)/12*6.283);g.closePath();g.fillStyle=C[k%6];g.fill();}
    g.strokeStyle='rgba(20,0,30,.85)';g.lineWidth=5;for(const rr of [40,82,120]){g.beginPath();g.arc(128,128,rr,0,7);g.stroke();}
    for(let k=0;k<12;k++){const a=k/12*6.283;g.beginPath();g.moveTo(128+Math.cos(a)*40,128+Math.sin(a)*40);g.lineTo(128+Math.cos(a)*120,128+Math.sin(a)*120);g.stroke();}
    g.fillStyle='#ffe0f4';g.beginPath();g.arc(128,128,36,0,7);g.fill();return new THREE.CanvasTexture(c);})();
   const roseM=new THREE.MeshBasicMaterial({map:rs,transparent:true,side:THREE.DoubleSide}),m=new THREE.Mesh(new THREE.CircleGeometry(.24,32),roseM),[px,py]=at(NL/2+TW+.014,0);
   m.position.set(px-MW/2,1.55,py-MH/2);m.rotation.y=r+Math.PI/2;scene.add(m);
   FRAMEHOOKS.push(t=>{const d=DN.day||0,beat=.45+.55*Math.pow(.5+.5*Math.sin(t*13.2),3),k=(1-d)*beat+d*.55;glass.color.setScalar(k);roseM.color.setScalar((1-d)*(.6+.4*beat)+d*.6);
    doorM.color.setRGB((1-d)*beat+d*.35,(1-d)*.3*beat+d*.18,(1-d)*.7*beat+d*.2);});}
  // neon tracing the nave gable, the ridge and the spire edges
  const ln=[],add=(a,b)=>ln.push(...a,...b),gE=-NL/2-.05,ap=W3(NL/2+TW/2,0,TH+SP);
  add(W3(gE,-NW/2-.05,WH),W3(gE,0,WH+RH));add(W3(gE,0,WH+RH),W3(gE,NW/2+.05,WH));add(W3(gE,0,WH+RH),W3(NL/2,0,WH+RH));
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])add(W3(NL/2+TW/2+a*(TW/2+.05),b*(TW/2+.05),TH),ap);
  {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ln,3));scene.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xff4fb0})));}
  // marquee sign, red carpet, gold stanchions with velvet ropes, uplights, searchlights from the steeple
  {const [px,py]=at(NL/2+TW+.05,0);sign('SINFUL SUNDAY',px,py,.98,1.5,Math.PI/4,'#ff4fd8');}
  {const [px,py]=at(NL/2+TW+.32,0);box(PROP,px,py,.55,.36,.012,r,[.6,.05,.08],did);}
  for(const s of [-1,1]){let prev=null;for(let k=0;k<3;k++){const [px,py]=at(NL/2+TW+.12+k*.2,s*.22);box(CYL,px,py,.03,.03,.3,0,[1,.78,.3],did);
   if(prev)box(PROP,(px+prev[0])/2,(py+prev[1])/2,.2,.02,.02,r,[.55,.03,.08],did,.24);prev=[px,py];}}
  for(const s of [-1,1])for(const u of [-.9,.9]){const [px,py]=at(u,s*(NW/2+.25));LAMPS.push({x:px,y:py,h:.12,c:[.7,.3,1]});}
  for(const s of [-1,1]){const [px,py]=at(NL/2+TW+.15,s*.42);LAMPS.push({x:px,y:py,h:.5,c:[1,.4,.8]});}
  BEAMS.push({x:tx,y:ty,h:TH+.1,cols:[0xff4fd8,0x9b5cff]});
  top=TH+SP+.6;break;}
 case 'playground':{box(BODY,x,y,1.4,1.3,2.1,0,[.18,.08,.14],did,0,{win:[.7,2,.3]});outline(x,y,1.4,1.3,2.1,0,[1,.85,.3],did,.07);
  box(NEON,x,y+.66,.6,.04,.8,0,[1,.85,.3],did,.05);sign('THE OLD PLAYGROUND',x,y+.72,1.55,2.3,0,'#ffd23f');top=2.1;break;}
 case 'petite':{box(BODY,x,y,1.3,1.3,2.6,0,[.16,.06,.18],did,0,{win:[.75,2,.3]});outline(x,y,1.3,1.3,2.6,0,[.8,.45,1],did,.07);
  box(NEON,x,y+.66,.5,.04,.8,0,[.8,.45,1],did,.05);sign('PETITE PLEASURES',x,y+.72,2.15,2.3,0,'#c46bff');top=2.6;break;}
 case 'cake':{box(BODY,x,y,1.6,1.6,1.6,0,[.2,.1,.14],did,0,{win:[.7,2,.3]});
  [[1.3,.42],[.95,.38],[.6,.34]].reduce((yy,t)=>{box(CYL,x,y,t[0],t[0],t[1],0,[.75,.62,.6],did,yy);NCYL.push({x,y,w:t[0]+.05,dp:t[0]+.05,h:.05,r:0,c:[1,.4,.75],did,y0:yy+t[1]-.02});return yy+t[1];},1.6);
  box(NEON,x,y,.06,.06,.3,0,[1,.95,.85],did,2.74);LAMPS.push({x,y,h:3.15,c:[1,.75,.3]});sign("CAKE'D UP WISH",x,y+.82,1.1,2,0,'#ff6fd0');top=3.2;break;}
 case 'ranch':{// western saloon facing north onto Crosstown West: false front, porch with balcony, swinging doors, corral to the side
  const F=-1,sx=x-.35,WD=[.36,.24,.15],WL=[.44,.3,.18],DK=[.2,.13,.08],fy=k=>y+F*k;
  box(BODY,sx,y,2,1.5,1.45,0,WD,did,0,{win:[.7,0,.6]});box(ROOF,sx,y,2.05,1.55,.55,0,[.22,.15,.1],did,1.45);
  box(PROP,sx,fy(.77),2.1,.08,2.15,0,WL,did);box(PROP,sx,fy(.79),2.2,.12,.08,0,DK,did,2.07);box(PROP,sx,fy(.77),1,.08,.25,0,WL,did,2.15);box(PROP,sx,fy(.79),1.08,.12,.06,0,DK,did,2.4);
  // painted plank signboard, softly lit at night
  {const c=document.createElement('canvas');c.width=512;c.height=112;const g=c.getContext('2d');g.fillStyle='#4a2c18';g.fillRect(0,0,512,112);
   g.fillStyle='rgba(0,0,0,.2)';for(let i=1;i<4;i++)g.fillRect(0,i*28,512,2);g.strokeStyle='#d8b27a';g.lineWidth=6;g.strokeRect(8,8,496,96);
   let fs=56;const f=s=>`bold ${s}px "Rockwell","Georgia","Times New Roman",serif`;g.font=f(fs);while(g.measureText('THE BREEDING RANCH').width>470){fs-=2;g.font=f(fs);}
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f0d9a8';g.fillText('THE BREEDING RANCH',256,58);
   const tex=new THREE.CanvasTexture(c),mat=new THREE.MeshLambertMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.35,side:THREE.DoubleSide});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.42),mat);m.position.set(sx-MW/2,1.84,fy(.82)-MH/2);m.rotation.y=F<0?Math.PI:0;scene.add(m);
   VHOOKS.push(e=>mat.emissiveIntensity=.35*(1-e));}
  // boardwalk porch on posts; balcony with railing on top of the porch roof
  box(PROP,sx,fy(1),2.2,.45,.08,0,WL,did);for(const o of [-1,-.33,.33,1])box(CYL,sx+o,fy(1.18),.05,.05,.78,0,DK,did,.08);
  box(PROP,sx,fy(1),2.25,.5,.05,0,DK,did,.78);box(PROP,sx,fy(1.22),2.2,.03,.03,0,DK,did,1.05);
  for(let o=-1.05;o<=1.06;o+=.21)box(CYL,sx+o,fy(1.22),.018,.018,.22,0,DK,did,.83);
  // swinging saloon doors with warm light spilling out; lanterns under the porch
  box(NEON,sx,fy(.76),.5,.02,.7,0,[1,.7,.35],did,.08);for(const s of [-1,1])box(PROP,sx+s*.12,fy(.79),.22,.03,.32,0,WL,did,.28);
  for(const s of [-1,1])LAMPS.push({x:sx+s*.7,y:fy(1),h:.7,c:[1,.72,.38]});LAMPS.push({x:sx,y:fy(1.15),h:1.15,c:[1,.75,.45]});
  // hitching rail, water trough, barrels; a pink neon horseshoe hanging at the porch corner
  box(PROP,sx,fy(1.55),1.6,.04,.04,0,DK,did,.35);for(const s of [-1,1])box(CYL,sx+s*.8,fy(1.55),.05,.05,.4,0,DK,did);
  box(PROP,sx+.95,fy(1.5),.5,.18,.15,0,WL,did);for(const s of [-1,1])box(CYL,sx+s*1.05,fy(.85),.16,.16,.22,0,[.38,.25,.15],did);
  sign(g=>{g.strokeStyle='#ff4fa8';g.shadowColor='#ff3da5';g.shadowBlur=22;g.lineWidth=20;g.lineCap='round';g.beginPath();g.arc(128,118,70,Math.PI*.82,Math.PI*2.18);g.stroke();
   g.fillStyle='#ffd0ea';for(let k=0;k<7;k++){const a=Math.PI*(.9+k*.2);g.beginPath();g.arc(128+Math.cos(a)*70,118+Math.sin(a)*70,5,0,7);g.fill();}},sx+1.05,fy(1.2),1.4,.45,F<0?Math.PI:0,'',{sq:1,h:.45});
  // corral with a little stable, hay bales and a lantern
  const cx=x+1.55,cw=1.1,cd=1.8;
  for(const [ax,ay,bx,by] of [[-1,-1,1,-1],[-1,1,1,1],[-1,-1,-1,1],[1,-1,1,1]]){const mx=cx+(ax+bx)*cw/4,my=y+(ay+by)*cd/4,L=ax===bx?cd:cw;
   for(const h of [.12,.3])box(PROP,mx,my,ax===bx?.03:L,ax===bx?L:.03,.03,0,WL,did,h);}
  for(let k=0;k<=4;k++)for(const s of [-1,1]){box(CYL,cx+s*cw/2,y-cd/2+k*cd/4,.04,.04,.38,0,DK,did);if(k===0||k===4)box(CYL,cx-cw/2+(s+1)/2*cw,y+(k?cd/2:-cd/2),.04,.04,.38,0,DK,did);}
  box(BODY,cx,y+F*-.55,.8,.55,.6,0,WD,did,0,{win:[.3,0,.3]});box(ROOF,cx,y+F*-.55,.85,.6,.3,0,[.22,.15,.1],did,.6);
  for(let q=0;q<3;q++)box(PROP,cx+R(-.35,.35),y+R(-.2,.4)*-F,.22,.14,.12,R(0,3),[.75,.62,.3],did);LAMPS.push({x:cx+.45,y:fy(.85),h:.45,c:[1,.7,.35]});
  top=2.6;break;}
 case 'airport':{box(BODY,x,y,2.8,.9,.75,.26,[.28,.3,.4],did,0,{win:[.9,1,.25]});box(ROOF,x,y,.95,2.9,.3,.26+Math.PI/2,[.2,.22,.3],did,.75);outline(x,y,2.8,.9,.75,.26,[.5,.75,1],did,.05);
  const [tx,ty]=AP(1.79,.45),tw=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,2.2,10),new THREE.MeshLambertMaterial({color:0x5a6280}));tw.position.set(tx-MW/2,1.1,ty-MH/2);tw.castShadow=true;scene.add(tw);
  box(NEON,tx,ty,.6,.6,.35,0,[.35,.8,1],did,2.2);box(CYL,tx,ty,.7,.7,.08,0,[.2,.2,.25],did,2.55);BEAC.push({x:tx,y:ty,h:2.75,did});
  plane(...AP(-1.19,-.57),-1.31,did);plane(...AP(.75,-1.09),-1.31,did);plane(...AP(-3.71,-.68),.26,did);
  sign('BLISSPORT',x-.12,y-.47,1.25,1.8,-2.88,'#7fb8ff');top=2.6;break;}
 case 'orphanage':{box(BODY,x,y,1.9,1.2,1.9,0,[.2,.12,.11],did,0,{win:[.35,3,.32]});box(ROOF,x,y,1.3,2,.7,Math.PI/2,[.12,.08,.08],did,1.9);
  box(BODY,x+.6,y,.42,.42,.8,0,[.22,.14,.12],did,1.9,{win:[0,0,0]});box(ROOF,x+.6,y,.48,.48,.45,0,[.12,.08,.08],did,2.7);
  [[0,1.6,2.6,.04],[-1.3,1.05,.04,1.1],[1.3,1.05,.04,1.1]].forEach(e=>box(PROP,x+e[0],y+e[1],e[2],e[3],.25,0,[.25,.22,.22],did));
  LAMPS.push({x:x-.9,y:y+.8,h:.55,c:[1,.75,.4]});sign('♥ LITTLE HEARTS',x,y+.63,1.45,1.8,0,'#ff3b5c',{op:.55});top=3.2;break;}
 case 'dragon':{top=dragonMansion(x,y,did);break;}
 case 'landho':{versioned('url',()=>{top=landHo(x,y,did);});break;}
 case 'luckygem':{versioned('url',()=>{top=sapphireTower(x,y,did);});break;}
 case 'highnote':{versioned('url',()=>{top=highNote(x,y,did);});break;}
 case 'underpark':{versioned('url',()=>{top=underPark(x,y,did);});break;}
 case 'glitchgarden':{versioned('url',()=>{top=glitchGarden(x,y,did);});break;}
 case 'bedtime':{versioned('url',()=>{top=bedTime(l,did);});break;}
 case 'venere':{versioned('url',()=>{top=villaVenere(l,did);});break;}
 case 'nest':{versioned('url',()=>{top=safyreNest(l,did);});break;}
 case 'lion':{const C=[.78,.72,.6],RF=[.22,.24,.28],GLD=[1,.78,.3],IRON=[.08,.08,.09],HEDGE=[.1,.28,.13],X1=x-6,X2=x+6,Y1=y-4.2,Y2=y+6.2,MY=y-1.2;
  // wrought-iron fence: two rails, close-set bars, cream stone pillars with lamps every few metres
  const fence=(ax,ay,bx,by)=>{const L=Math.hypot(bx-ax,by-ay),r=-Math.atan2(by-ay,bx-ax),mx=(ax+bx)/2,my=(ay+by)/2;
   box(PROP,mx,my,L,.03,.03,r,IRON,did,.55);box(PROP,mx,my,L,.025,.025,r,IRON,did,.15);
   for(let k=0;k<=L;k+=.22)box(CYL,ax+(bx-ax)*k/L,ay+(by-ay)*k/L,.02,.02,.62,0,IRON,did);
   for(let k=0;k<=L+.01;k+=2.4){const t=Math.min(k,L)/L,px=ax+(bx-ax)*t,py=ay+(by-ay)*t;box(PROP,px,py,.22,.22,.75,0,C,did);box(PROP,px,py,.28,.28,.05,0,C,did,.75);LAMPS.push({x:px,y:py,h:.88,c:[1,.82,.5]});}};
  fence(X1,Y1,X2,Y1);fence(X1,Y1,X1,Y2);fence(X2,Y1,X2,Y2);fence(X1,Y2,x-.85,Y2);fence(x+.85,Y2,X2,Y2);
  // main gate: tall pillars with gold lions, open gilded gates, gold arch bar
  for(const s of [-1,1]){const gx=x+s*.85;box(PROP,gx,Y2,.36,.36,1,0,C,did);box(PROP,gx,Y2,.42,.42,.06,0,C,did,1);
   box(PROP,gx,Y2,.16,.3,.18,0,GLD,did,1.06);box(PROP,gx,Y2+.11,.1,.1,.13,0,GLD,did,1.2);LAMPS.push({x:gx,y:Y2,h:1.45,c:[1,.8,.45]});
   box(PROP,x+s*.5,Y2-.28,.62,.03,.68,s*1.05,[.6,.45,.14],did);}
  box(NEON,x,Y2,1.5,.05,.05,0,GLD,did,1.12);
  // the mansion: two storeys, columned portico with pediment, grand steps
  box(BODY,x,MY,4.4,2.2,1.9,0,C,did,0,{win:[.85,0,.45]});box(ROOF,x,MY,2.35,4.6,1,Math.PI/2,RF,did,1.9);
  for(let k=0;k<6;k++)box(CYL,x-1+k*.4,MY+1.3,.14,.14,1.6,0,[.9,.88,.82],did,.15);
  box(PROP,x,MY+1.3,2.4,.5,.15,0,[.85,.82,.75],did);box(PROP,x,MY+1.3,2.4,.55,.12,0,[.88,.85,.78],did,1.75);box(ROOF,x,MY+1.3,.6,2.4,.5,Math.PI/2,[.85,.82,.75],did,1.87);
  for(let k=0;k<4;k++)box(PROP,x,MY+1.62+k*.15,1.8+k*.18,.15,.15-k*.035,0,[.85,.82,.75],did);
  // wings stepping forward, square corner pavilions with cross-gabled roofs
  for(const s of [-1,1]){box(BODY,x+s*3.1,MY+.6,1.8,2.6,1.5,0,C,did,0,{win:[.8,0,.45]});box(ROOF,x+s*3.1,MY+.6,1.9,2.75,.8,0,RF,did,1.5);
   const px=x+s*3.1,py=MY+2.15;box(BODY,px,py,.95,.95,2,0,C,did,0,{win:[.8,0,.45]});box(ROOF,px,py,1.05,1.05,.7,0,RF,did,2);box(ROOF,px,py,1.05,1.05,.7,Math.PI/2,RF,did,2);
   box(CYL,px,py,.05,.05,.35,0,GLD,did,2.7);}
  // central fountain, gravel drive with lamps, formal hedge parterres on both sides
  box(CYL,x,y+2.7,1.5,1.5,.14,0,[.82,.8,.76],did);NCYL.push({x,y:y+2.7,w:1.36,dp:1.36,h:.03,r:0,c:[.3,.8,1],did,y0:.13});
  box(CYL,x,y+2.7,.3,.3,.4,0,[.82,.8,.76],did,.14);box(NEON,x,y+2.7,.07,.07,.5,0,[.6,.9,1],did,.54);LAMPS.push({x,y:y+2.7,h:.4,c:[.5,.85,1]});
  box(PROP,x,(MY+2.3+Y2)/2,.75,Y2-MY-2.3,.02,0,[.72,.68,.6],did);
  for(let k=MY+2.6;k<Y2-.3;k+=.6)for(const s of [-1,1]){box(CYL,x+s*.5,k,.025,.025,.4,0,IRON,did);LAMPS.push({x:x+s*.5,y:k,h:.44,c:[1,.82,.5]});}
  for(const s of [-1,1]){const hx=x+s*2.1,hy=y+4.4,hw=2.2,hd=2.6;
   for(const [ax,ay,bx,by] of [[-1,-1,1,-1],[-1,1,1,1],[-1,-1,-1,1],[1,-1,1,1],[0,-1,0,1],[-1,0,1,0]]){const L=Math.hypot((bx-ax)*hw/2,(by-ay)*hd/2);
    box(PROP,hx+(ax+bx)*hw/4,hy+(ay+by)*hd/4,ax===bx?.14:L,ax===bx?L:.14,.18,0,HEDGE,did);}
   addT(hx,hy,.35,'k',did);}
  // pool with pool house (east), tennis court (west), gazebo in the back garden
  box(PROP,x+4.3,y+3.3,2,1.3,.04,0,[.82,.78,.7],did);box(NEON,x+4.3,y+3.3,1.5,.8,.02,0,[.05,.45,.55],did,.04);
  box(BODY,x+4.3,y+4.4,.9,.6,.55,0,C,did,0,{win:[.8,0,.4]});box(ROOF,x+4.3,y+4.4,1,.7,.3,0,RF,did,.55);
  box(PROP,x-4.2,y+3.6,1.5,2.5,.02,0,[.2,.42,.3],did);box(PROP,x-4.2,y+3.6,1.3,.02,.03,0,[.95,.95,.95],did,.02);
  for(const s of [-1,1])box(PROP,x-4.2+s*.65,y+3.6,.02,2.3,.03,0,[.95,.95,.95],did,.02);
  box(PROP,x-3.8,y-3,1,1,.08,0,[.82,.8,.76],did);for(const [ox,oy] of [[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])box(CYL,x-3.8+ox,y-3+oy,.05,.05,.6,0,[.92,.9,.86],did,.08);
  box(ROOF,x-3.8,y-3,1.05,1.05,.4,0,RF,did,.68);box(ROOF,x-3.8,y-3,1.05,1.05,.4,Math.PI/2,RF,did,.68);
  // trees lining the inside of the fence and an avenue in the back garden
  for(let k=.6;k<12;k+=1.1){addT(X1+k,Y1+.6,R(.55,.8),'o',did);if(k<4.4||k>7.6)addT(X1+.6,Y1+k*.85,R(.55,.8),'o',did),addT(X2-.6,Y1+k*.85,R(.55,.8),'o',did);}
  for(const s of [-1,1])for(let k=0;k<4;k++)addT(x+s*(1.4+k*.9),MY-1.9,R(.45,.6),'k',did);
  top=3.2;break;}
 case 'syndicate':{box(BODY,x,y,3.2,2.2,3.4,0,[.16,.22,.28],did,0,{win:[.6,1,.4]});box(PROP,x,y+1.35,3.6,.7,.3,0,[.3,.34,.38],did);
  for(let k=0;k<8;k++)box(CYL,x-1.4+k*.4,y+1.35,.14,.14,2.3,0,[.45,.55,.62],did,.3);
  box(ROOF,x,y+1.35,.7,3.4,.55,Math.PI/2,[.22,.28,.32],did,2.66);box(PROP,x,y+1.35,3.4,.7,.06,0,[.3,.34,.38],did,2.6);
  box(CYL,x,y-.1,1.7,1.7,.7,0,[.22,.3,.36],did,3.4);dome(x,y-.1,4.1,.88,0x9fe9ff,0x1e6f88);NCYL.push({x,y:y-.1,w:.24,dp:.24,h:.45,r:0,c:[.6,.95,1],did,y0:4.8});
  for(const s of [-1,1]){box(BODY,x+s*2.25,y,1.1,1.8,2.6,0,[.14,.2,.26],did,0,{win:[.55,1,.36]});outline(x+s*2.25,y,1.1,1.8,2.6,0,[.5,.95,1],did,.06);}
  outline(x,y,3.2,2.2,3.4,0,[.5,.95,1],did,.08);for(let k=0;k<8;k++)LAMPS.push({x:x-1.4+k*.4,y:y+1.75,h:.25,c:[.6,.95,1]});
  box(CYL,x,y-.1,.05,.05,1.4,0,[.7,.7,.75],did,5.25);BEAMS.push({x,y:y-.1,h:5.3,cols:[0x7fe8ff]});top=6.7;break;}
 case 'hospital':{const C=[.42,.46,.5];for(const s of [-1,1]){box(BODY,x+s*.85,y,.8,2,3,0,C,did,0,{win:[.8,1,.3]});outline(x+s*.85,y,.8,2,3,0,[.9,.95,1],did,.05);}
  box(BODY,x,y,.95,.8,3.4,0,C,did,0,{win:[.85,1,.3]});NCYL.push({x,y,w:.72,dp:.72,h:.02,r:0,c:[.2,.6,.3],did,y0:3.4});
  sign('H',x,y,3.44,.7,0,'#ffffff',{flat:1,h:.7,sq:1});sign("CHILDREN'S HOSPITAL",x,y+1.05,2.3,1.9,0,'#ff4d6d');
  LAMPS.push({x:x-.4,y:y+1.3,h:.4,c:[1,.3,.3]},{x:x+.4,y:y+1.3,h:.4,c:[.4,.6,1]});top=3.6;break;}
 case 'dollhouse':{box(BODY,x,y,1.3,1.1,1.4,0,[.1,.09,.11],did,0,{win:[.04,3,.3]});box(ROOF,x,y,1.2,1.4,.9,Math.PI/2,[.08,.07,.09],did,1.4);
  for(let k=0;k<4;k++)box(PROP,x-.45+k*.3,y+.57,.2,.03,.05,R(-.4,.4),[.25,.2,.16],did,R(.3,1.1));
  sign('DOLLHOUSE',x,y+.6,1.05,1.3,0,'#ff6fb0',{op:.16});top=2.3;break;}
 case 'mist':{box(BODY,x,y,1.5,1.3,.8,0,[.09,.09,.11],did,0,{win:[0,0,0]});SKEL.push({x,y,w:1.5,dp:1.3,h:2.3,r:0,c:[1,1,1],did});
  for(let q=0;q<5;q++)box(PROP,x+R(-1,1),y+R(-1,1),R(.3,.7),R(.2,.5),R(.08,.2),R(0,3),[.16,.15,.17],did);
  const hz=new THREE.Mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({map:glowTex([[0,'rgba(170,90,255,1)'],[1,'rgba(0,0,0,0)']],64),transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));
  hz.rotation.x=-Math.PI/2;hz.position.set(x-MW/2,.12,y-MH/2);scene.add(hz);top=2.3;break;}
 case 'kennels':{// an abandoned shopping mall, fenced off and quietly back in use; its front and old parking lot face Tin Yard Road
  const r=2.43,MX=x-.585,MY=y+.684,at=(u,v)=>L2W(MX,MY,r,u,v),Wd=4.2,Dp=2.6,H=1.25,CON=[.42,.4,.37],DRK=[.06,.06,.07],STL=[.3,.3,.32];
  {const [px,py]=at(0,0);box(BODY,px,py,Wd,Dp,H,r,CON,did,0,{win:[.05,3,.62]});box(PROP,px,py,Wd+.08,Dp+.08,.1,r,[.34,.32,.3],did,H);}
  // roof: collapsed holes, rusted ventilation units, the bare frame of the old glass atrium
  for(const [u,v,w,d] of [[-1.2,.3,.7,.5],[1.35,-.5,.5,.6],[.4,.75,.4,.35]]){const [px,py]=at(u,v);box(PROP,px,py,w,d,.01,r,DRK,did,H+.1);}
  for(let k=0;k<4;k++){const [px,py]=at(R(-1.8,1.8),R(-1,1));box(PROP,px,py,.3,.22,.18,r,[.35,.26,.2],did,H+.1);}
  {const aw=1.2,ad=.9;for(const [su,sv] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const [px,py]=at(su*aw/2,sv*ad/2);box(PROP,px,py,.05,.05,.38,r,STL,did,H+.1);}
   for(const sv of [-1,0,1]){const [px,py]=at(0,sv*ad/2);box(PROP,px,py,aw,.04,.04,r,STL,did,H+.46);}
   for(const su of [-1,-.33,.33,1]){const [px,py]=at(su*aw/2,0);box(PROP,px,py,.04,ad,.04,r,STL,did,H+.46);}}
  // facade: dark fascia with the ghost of the old name; two entrances – one boarded up, one quietly in use
  {const [px,py]=at(0,Dp/2+.02);box(PROP,px,py,Wd,.05,.28,r,[.22,.21,.2],did,.88);const [sx,sy]=at(0,Dp/2+.06);sign('MALL',sx,sy,1.02,1.4,r,'#9aa0a8',{op:.12});}
  for(const s of [-1,1]){const [px,py]=at(s*1.1,Dp/2+.18);box(BODY,px,py,.75,.36,.85,r,[.36,.35,.33],did,0,{win:[0,0,0]});const [dx,dy]=at(s*1.1,Dp/2+.37);
   if(s<0)box(PROP,dx,dy,.62,.03,.7,r,[.5,.42,.3],did,.05);else{box(NEON,dx,dy,.42,.02,.62,r,[.45,.08,.05],did,.05);LAMPS.push({x:dx,y:dy,h:.5,c:[1,.3,.15]});}}
  // cracked parking lot: faded bays, weeds, car wrecks, two dark vans, a generator with fuel drums, a dead pylon sign
  {const [px,py]=at(0,Dp/2+1.15);box(PROP,px,py,Wd+.6,1.5,.012,r,[.16,.16,.17],did);
   for(let u=-2.2;u<=2.2;u+=.36){const [qx,qy]=at(u,Dp/2+.85);box(PROP,qx,qy,.015,.42,.006,r,[.42,.42,.4],did,.012);}}
  for(let q=0;q<6;q++){const [px,py]=at(R(-2.3,2.3),Dp/2+R(.5,1.8));TREES.push({x:px,y:py,w:R(.2,.4),dp:R(.2,.4),h:R(.15,.3),r:0,c:n01(mix([30,62,28],[60,88,40],rand())),did,y0:0});}
  for(const [u,v,col] of [[-1.7,1.1,[.35,.18,.12]],[-.9,1.15,[.3,.28,.24]]]){const [px,py]=at(u,Dp/2+v);box(PROP,px,py,.17,.38,.12,r+R(-.3,.3),col,did);}
  for(const u of [1.1,1.6]){const [px,py]=at(u,Dp/2+1.1);box(PROP,px,py,.2,.48,.2,r,[.08,.08,.09],did);}
  {const [px,py]=at(2.2,Dp/2+.3);box(PROP,px,py,.36,.24,.22,r,[.25,.3,.22],did);box(CYL,px,py,.04,.04,.18,0,[.15,.15,.15],did,.22);
   for(let k=0;k<3;k++){const [qx,qy]=at(2.2+(k-1)*.14,Dp/2+.55);box(CYL,qx,qy,.1,.1,.16,0,[.5,.12,.08],did);}}
  {const [px,py]=at(-2.5,Dp/2+1.8);box(PROP,px,py,.12,.12,1.8,r,STL,did);box(PROP,px,py,.9,.08,.5,r,[.18,.18,.2],did,1.75);}
  // chain-link fence with a gate onto the road, floodlights over the lot, the guard tower
  {const fu=Wd/2+.45,fv0=-Dp/2-.35,fv1=Dp/2+2.05;
   const fence=(u0,v0,u1,v1)=>{const [ax,ay]=at(u0,v0),[bx,by]=at(u1,v1),L=Math.hypot(bx-ax,by-ay),rr=-Math.atan2(by-ay,bx-ax);
    SKEL.push({x:(ax+bx)/2,y:(ay+by)/2,w:L,dp:.04,h:.6,r:rr,c:[.7,.7,.7],did});box(PROP,(ax+bx)/2,(ay+by)/2,L,.02,.02,rr,[.5,.5,.52],did,.62);};
   fence(-fu,fv0,fu,fv0);fence(-fu,fv0,-fu,fv1);fence(fu,fv0,fu,fv1);fence(-fu,fv1,-.5,fv1);fence(.5,fv1,fu,fv1);
   for(const s of [-1,1]){const [px,py]=at(s*.5,fv1);box(PROP,px,py,.1,.1,.75,r,STL,did);}
   const [tx,ty]=at(fu-.3,fv1-.3);box(CYL,tx,ty,.1,.1,1.6,0,[.3,.3,.3],did);box(PROP,tx,ty,.5,.5,.4,r,[.2,.18,.16],did,1.6);box(ROOF,tx,ty,.6,.6,.2,r,[.15,.13,.12],did,2);
   LAMPS.push({x:tx,y:ty,h:1.85,c:[1,.55,.25]});
   for(const s of [-1,1]){const [px,py]=at(s*1.6,Dp/2+.25);box(CYL,px,py,.06,.06,1.7,0,[.28,.28,.3],did);box(NEON,px,py,.22,.1,.1,r,[1,.92,.78],did,1.7);LAMPS.push({x:px,y:py,h:1.8,c:[1,.92,.78]});}}
  top=H+.8;break;}
 case 'unveiling':{// an old factory hall that only looks abandoned: orange light leaks through dirty windows, roof gaps and the open loading door
  const r=.3,BR=[.36,.24,.18],RF=[.2,.17,.16],GLOW=[1,.45,.15],W=3.1,Dp=2.2,H=1.9,at=(u,v)=>L2W(x,y,r,u,v);
  box(BODY,x,y,W,Dp,H,r,BR,did,0,{win:[.55,3,.42]});
  for(let q=0;q<6;q++){const [px,py]=at(-W/2+(q+.5)*W/6,0);
   if(q===1||q===4)box(NEON,px,py,W/6*.9,Dp*.9,.015,r,GLOW.map(v=>v*.55),did,H+.005);else box(ROOF,px,py,W/6,Dp,.38,r,RF,did,H);}
  {const [px,py]=at(W*.33,-Dp*.25);box(CYL,px,py,.3,.3,1.1,0,[.44,.25,.18],did,H);box(CYL,px,py,.36,.36,.09,0,[.1,.09,.09],did,H+1.05);}
  {const [px,py]=at(0,Dp/2+.012);box(NEON,px,py,1,.02,1.05,r,GLOW,did,.02);const [lx,ly]=at(0,Dp/2-.3);LAMPS.push({x:lx,y:ly,h:.5,c:[1,.5,.2]});}
  for(const s of [-1,1]){const [px,py]=at(s*1.05,Dp/2+.9);box(CYL,px,py,.07,.07,1.9,0,[.28,.28,.3],did);box(NEON,px,py,.26,.12,.12,r,[1,.92,.75],did,1.9);LAMPS.push({x:px,y:py,h:2.02,c:[1,.9,.7]});
   const [bx,by]=at(s*1.6,Dp/2+.3);box(CYL,bx,by,.13,.13,.2,0,[.22,.16,.12],did);LAMPS.push({x:bx,y:by,h:.3,c:[1,.45,.1]});}
  for(let q=0;q<4;q++){const [px,py]=at(R(-1.4,1.4),Dp/2+R(1.25,1.75));box(PROP,px,py,.38,.17,.12,r+R(-.6,.6),pick([[.12,.12,.14],[.3,.06,.06],[.2,.2,.22]]),did);}
  top=H+.5;break;}
 default:{box(BODY,x,y,l.w||1.3,l.dp||1.3,top,0,n01(mix(hx(l.c||d.col),[14,16,28],.6)),did,0,{win:[.8,d.win[1],.3]});outline(x,y,l.w||1.3,l.dp||1.3,top,0,n01(mix(hx(d.col),[255,255,255],.25)),did,.09);}}
 l.top=top;RNG=RNG0;}
