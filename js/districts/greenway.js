'use strict';
// ---------------- GREENWAY: tree tunnels, green lamps, fairy lights, ivy, drifting mist ----------------
const FRAMEHOOKS=[]; // per-frame animation callbacks
function greenwayPlus(){
 const id=ID.greenway,d=D[id],st=ST[id],[s,a,sw]=d.st,ca=Math.cos(a),sa=Math.sin(a),hw=sw/2,TR=[.2,.15,.1],FAIRY=[];
 const toXY=(u,v)=>gI(GP[id],u,v);
 const inG=(x,y)=>landAt(x,y)&&distAt(x,y)===id&&roadDist(x,y)>.45&&(((x-MEN.x)/4.8)**2+((y-MEN.y)/4.4)**2)>1,MEN=LM.find(l=>l.id==='menagerie');
 const G=()=>n01(mix([34,140,70],[14,84,40],rand())),IV=()=>n01(mix([14,46,20],[40,96,36],rand()));
 let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
 for(const c of [[st.x0,st.y0],[st.x1,st.y0],[st.x0,st.y1],[st.x1,st.y1]]){const u=c[0]*ca+c[1]*sa,v=-c[0]*sa+c[1]*ca;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v);}
 const tree=(x,y)=>{const th=R(.9,1.5);box(CYL,x,y,.07,.07,th,0,TR,id);
  for(let k=0;k<2;k++)TREES.push({x:x+R(-.2,.2),y:y+R(-.2,.2),w:R(.75,1.1),dp:R(.75,1.1),h:R(.45,.65),r:rand()*6,c:G(),did:id,y0:th-.3+k*.2});
  if(rand()<.35){const L=R(.3,.7);box(PROP,x+R(-.25,.25),y+R(-.25,.25),.025,.025,L,0,IV(),id,th-L);}};
 const lamp=(x,y)=>{box(CYL,x,y,.03,.03,.75,0,[.08,.1,.09],id);box(NEON,x,y,.1,.1,.07,0,[.35,1,.55],id,.75);LAMPS.push({x,y,h:.74,c:[.3,1,.55]});};
 // walk every street centreline; trees and lamps line both edges, half the streets become full canopy tunnels
 for(const dir of [0,1]){const A0=dir?v0:u0,A1=dir?v1:u1,B0=dir?u0:v0,B1=dir?u1:v1;
  const ac=dir?[-sa,ca]:[ca,sa],al=dir?[ca,sa]:[-sa,ca];
  for(let i=Math.floor(A0/s);i<=Math.ceil(A1/s);i++){const c=i*s+hw,tunnel=hash(i*13+dir*7,id)<.5;let n=0;
   for(let t=B0;t<=B1;t+=.45,n++){const [x,y]=dir?toXY(t,c):toXY(c,t);if(!inG(x,y))continue;
    const side=(((n/2)|0)%2?1:-1)*(hw-.04),ex=x+ac[0]*side,ey=y+ac[1]*side;
    if(n%2===0)tree(ex,ey);else if(n%3===1)lamp(ex,ey);else TREES.push({x:ex,y:ey,w:R(.3,.45),dp:R(.3,.45),h:R(.22,.35),r:rand()*6,c:G(),did:id,y0:0});
    if(tunnel){if(n%2===1)TREES.push({x,y,w:R(.95,1.3),dp:R(.95,1.3),h:R(.4,.55),r:rand()*6,c:G(),did:id,y0:R(1.25,1.55)});
     for(let k=0;k<3;k++){const o=k*.15,z=Math.sin((n*3+k)*1.1)*.1;FAIRY.push([x+al[0]*o+ac[0]*z,y+al[1]*o+ac[1]*z,1.02+.08*Math.sin((n*3+k)*.9)]);}}}}}
 // ivy and hanging vines on every Greenway building
 BODY.filter(b=>b.did===id&&b.h>.6).forEach(b=>{
  for(let q=0;q<10;q++){const f=rand()*4|0,sz=R(.12,.26),z=b.h*Math.pow(rand(),.8);let ox,oz;
   if(f<2){ox=R(-b.w/2,b.w/2);oz=(f?1:-1)*(b.dp/2+.03);}else{ox=(f===2?-1:1)*(b.w/2+.03);oz=R(-b.dp/2,b.dp/2);}
   const [px,py]=L2W(b.x,b.y,b.r,ox,oz);TREES.push({x:px,y:py,w:sz,dp:sz,h:sz*.8,r:rand()*6,c:IV(),did:id,y0:Math.max(0,z-sz*.4)});}
  for(let q=0;q<3;q++){const L=R(.2,.6),[px,py]=L2W(b.x,b.y,b.r,R(-b.w/2,b.w/2),(rand()<.5?1:-1)*(b.dp/2+.02));box(PROP,px,py,.025,.025,L,b.r,IV(),id,b.h-L);}});
 // fairy lights strung under the canopy tunnels (kept in a group so day/night lamp switching stays separate)
 const grp=new THREE.Group();scene.add(grp);
 const fp=new Float32Array(FAIRY.length*3),fc=new Float32Array(FAIRY.length*3);
 FAIRY.forEach((f,i)=>{fp.set([f[0]-MW/2,f[2],f[1]-MH/2],i*3);const w=rand();fc.set(w<.6?[.4,1,.6]:w<.85?[1,.9,.65]:[.8,1,.9],i*3);});
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));fg.setAttribute('color',new THREE.BufferAttribute(fc,3));
 const fm=new THREE.PointsMaterial({size:.32,map:glowTex([[0,'rgba(255,255,255,1)'],[.3,'rgba(255,255,255,.5)'],[1,'rgba(255,255,255,0)']],32),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 grp.add(new THREE.Points(fg,fm));
 // slow-drifting green-tinted mist layers through the whole neighbourhood
 const mt=glowTex([[0,'rgba(150,185,160,1)'],[1,'rgba(150,185,160,0)']],64),MIST=[];
 for(let q=0;q<70;q++){const x=R(st.x0,st.x1),y=R(st.y0,st.y1);if(distAt(x,y)!==id)continue;const sz=R(2.5,4.5);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(sz,sz),new THREE.MeshBasicMaterial({map:mt,transparent:true,opacity:0,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.set(x-MW/2,R(.25,1.1),y-MH/2);grp.add(m);MIST.push({m,x:m.position.x,z:m.position.z,o:R(.1,.18),p:rand()*6.28,sp:R(.05,.12)});}
 FRAMEHOOKS.push(t=>{const dy=DN.day||0,nt=1-.5*dy;fm.opacity=(1-dy)*(.8+.2*Math.sin(t*2.7));
  MIST.forEach(k=>{k.m.position.x=k.x+Math.sin(t*k.sp+k.p)*.7;k.m.position.z=k.z+Math.cos(t*k.sp*.8+k.p)*.5;k.m.material.opacity=k.o*nt*(.75+.25*Math.sin(t*.3+k.p));});});}
