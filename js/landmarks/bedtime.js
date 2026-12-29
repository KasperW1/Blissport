'use strict';
// ---------------- BEDTIME (URL) — a glowing storybook rotunda on the south side of the Piers ----------------
function bedTime(l,did){
 // pick the spot: a well-built-up part of the Piers, as far south as possible, clear of other landmarks
 const pi=BODY.filter(b=>b.did===did&&!b.ver);let best=null,bs=-1e9;
 for(const c of pi){if(c.y>MH-9)continue;let n=0; // stay well clear of the map's southern edgefor(const o of pi)if(Math.abs(o.x-c.x)<2.4&&Math.abs(o.y-c.y)<2.4)n++;if(n<6)continue;
  let pen=0;for(const q of LM){if(q===l)continue;const d=Math.hypot(q.x-c.x,q.y-c.y);if(d<5)pen+=(5-d)*20;}
  const s=c.y-pen+n*.05;if(s>bs){bs=s;best=c;}}
 let x=best?best.x:l.x,y=best?best.y:l.y;
 let cx=0,cy=0;pi.forEach(b=>{cx+=b.x;cy+=b.y;});cx/=pi.length||1;cy/=pi.length||1;
 let fx=x-cx,fy=y-cy;const fl=Math.hypot(fx,fy)||1;fx/=fl;fy/=fl;if(!pi.length){fx=0;fy=1;}
 // turn 90° to face the waterfront: of the two sideways directions, take the one with open water (no buildings) ahead
 const allB=BODY.filter(b=>!b.ver),open=(dx,dy)=>{let n=0;for(const b of allB){const ex=b.x-x,ey=b.y-y,d=Math.hypot(ex,ey);if(d<5&&ex*dx+ey*dy>.3*d)n++;}return n;};
 [fx,fy]=open(-fy,fx)<=open(fy,-fx)?[-fy,fx]:[fy,-fx];
 // slide forward until the front steps meet the promenade (walk toward the water until the buildings run out) — also pulls it off the road behind
 const hasB=(px,py)=>allB.some(b=>Math.abs(b.x-px)<.7&&Math.abs(b.y-py)<.7);
 let e=0;while(e<6&&hasB(x+fx*e,y+fy*e))e+=.1;
 if(e<6){x+=fx*(e-1.45);y+=fy*(e-1.45);}
 if(l.fix)[x,y,fx,fy]=l.fix; // the spot and facing it was given (fixed, so the generated city can't move it)
 l.x=x;l.y=y; // a short gap between the steps and the promenade
 const SC=.8,th=Math.atan2(fx,fy),cs=Math.cos(th),sn=Math.sin(th),MP=(lx,lz)=>({x:x+(lx*cs+lz*sn)*SC,y:y+(-lx*sn+lz*cs)*SC});
 // clear only the building's own footprint (in local, unscaled coords) — up to the steps, leaving the promenade untouched
 const inFoot=(px,py)=>{const X=(px-x)/SC,Y=(py-y)/SC,lx=X*cs-Y*sn,lz=X*sn+Y*cs;return Math.abs(lx)<2.15&&lz>-1.15&&lz<1.3;};
 civOnlyArea(inFoot);civOnlyMeshes(inFoot);
 const G=new THREE.Group();G.position.set(x-MW/2,-.035*SC,y-MH/2);G.rotation.y=th;G.scale.setScalar(SC);scene.add(G);
 const LAM=(c,e)=>new THREE.MeshLambertMaterial({color:c,emissive:e||0}),BAS=c=>new THREE.MeshBasicMaterial({color:c});
 const WALL=LAM(0xf3dcc4,0x6a3814),NAVY=LAM(0x1e2a6a,0x0a1036),GOLD=BAS(0xffd36a),GLOW=BAS(0xffcf8a),STONE=LAM(0xcdbfa8,0x1a1008);
 const add=(geo,mat,px,py,pz,sh)=>{const m=new THREE.Mesh(geo,mat);m.position.set(px,py,pz);if(sh)m.castShadow=true;G.add(m);return m;};
 const stars=[],globes=[];
 const tier=(ox,oz,r,y0,h,er)=>{add(new THREE.CylinderGeometry(r,r*1.04,h,40),WALL,ox,y0+h/2,oz,true);
  add(new THREE.CylinderGeometry(er*.9,er,.05,40),NAVY,ox,y0+h+.025,oz,true);
  const t=add(new THREE.TorusGeometry(er-.01,.011,6,48),GLOW,ox,y0+h,oz);t.rotation.x=Math.PI/2;
  const ns=Math.round(er*10);for(let k=0;k<ns;k++){const a=(k+.5)/ns*Math.PI*2;stars.push([ox+Math.cos(a)*er*.93,y0+h+.055,oz+Math.sin(a)*er*.93]);}
  const ng=Math.round(r*9);for(let k=0;k<ng;k++){const a=k/ng*Math.PI*2;globes.push([ox+Math.cos(a)*(r+.035),y0+h*.6,oz+Math.sin(a)*(r+.035),1]);}};
 const dome=(ox,oz,r,y0)=>{const d=add(new THREE.SphereGeometry(r,32,14,0,Math.PI*2,0,Math.PI/2),NAVY,ox,y0,oz,true);d.scale.y=.55;
  for(let k=0;k<Math.round(r*14);k++){const a=rand()*Math.PI*2,p=.25+rand()*1.1;stars.push([ox+Math.sin(p)*Math.cos(a)*r*1.01,y0+Math.cos(p)*r*.555,oz+Math.sin(p)*Math.sin(a)*r*1.01]);}
  add(new THREE.SphereGeometry(r*.08,12,8),GOLD,ox,y0+r*.55+r*.06,oz);};
 // no forecourt: the steps come straight down onto the promenade
 for(let k=0;k<3;k++)add(new THREE.BoxGeometry(.7-k*.1,.03,.12),STONE,0,.055+k*.03,1.18-k*.09);
 // central rotunda: three tiers and the starry dome
 tier(0,0,.95,.04,.34,1.1);tier(0,0,.82,.43,.3,.98);tier(0,0,.7,.78,.26,.84);dome(0,0,.8,1.09);
 // one tiered wing on each side, with its own little dome
 for(const s of [1,-1]){tier(s*1.3,-.25,.62,.04,.3,.74);tier(s*1.3,-.25,.52,.39,.24,.63);dome(s*1.3,-.25,.58,.68);}
 // entrance: cream arch, purple door with a gold crescent, a canopy
 add(new THREE.BoxGeometry(.52,.36,.08),WALL,0,.22,.95);
 const arch=add(new THREE.CylinderGeometry(.26,.26,.08,24,1,false,0,Math.PI),WALL,0,.4,.95);arch.rotation.set(Math.PI/2,0,Math.PI/2);
 add(new THREE.PlaneGeometry(.3,.28),LAM(0x4a2d8a,0x1a0c38),0,.18,.995);
 const cr=add(new THREE.TorusGeometry(.035,.009,6,20,Math.PI*1.25),GOLD,0,.22,1.0);cr.rotation.z=.6;
 add(new THREE.TorusGeometry(.27,.01,6,32,Math.PI),GLOW,0,.4,.995);
 // the Bedtime sign
 const sc=document.createElement('canvas');sc.width=512;sc.height=170;const g=sc.getContext('2d');
 g.fillStyle='#1e2462';g.beginPath();g.moveTo(40,30);g.arcTo(500,30,500,160,30);g.arcTo(500,160,12,160,30);g.arcTo(12,160,12,30,30);g.arcTo(12,30,500,30,30);g.fill();
 g.strokeStyle='#ffd36a';g.lineWidth=5;g.stroke();
 g.fillStyle='#ffd36a';g.beginPath();g.arc(256,26,22,0,Math.PI*2);g.fill();g.fillStyle='#1e2462';g.beginPath();g.arc(266,20,20,0,Math.PI*2);g.fill();
 g.font='bold 82px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffd88a';g.fillText('Bedtime',256,104);
 g.fillStyle='#fff3c0';for(const [sx,sy] of [[70,70],[440,70],[100,140],[412,140]]){g.beginPath();for(let k=0;k<8;k++){const r=k%2?3:10,a=k*Math.PI/4;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r);}g.fill();}
 add(new THREE.PlaneGeometry(.62,.21),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),transparent:true}),0,.55,1.13);
 // giant plushies: a purple teddy bear and a winged blue-lavender unicorn, both in purple bow ties with gold moons
 const plush=(ox,oz,uni)=>{const P=new THREE.Group();P.position.set(ox,.04,oz);P.scale.setScalar(1.25);G.add(P);
  const fur=LAM(uni?0x9fc4f0:0x9a6fd0,uni?0x1a2a40:0x24123a),fur2=LAM(uni?0xb89be8:0xe8d6c8,0x201820),blk=BAS(0x15101c),bow=LAM(0x5a2aa0,0x1a0830);
  const S=(r,m,px,py,pz,sx,sy,sz)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);s.position.set(px,py,pz);s.scale.set(sx||1,sy||1,sz||1);s.castShadow=true;P.add(s);return s;};
  S(.13,fur,0,.14,0,1,1.1,.95);S(.1,fur,0,.33,.01);
  for(const s of [1,-1]){S(.05,fur,s*.12,.17,.04,1,1.6,1);S(.06,uni?fur2:fur,s*.07,.05,.1,1,.9,1.4);S(.012,blk,s*.035,.36,.09);}
  if(uni){S(.06,fur2,0,.3,.08,.9,.8,1.3);S(.012,blk,0,.29,.155);
   for(let k=0;k<5;k++)S(.035,LAM(0x8a5ad8,0x200a40),0,.42-k*.035,-.04-k*.02);
   const h=new THREE.Mesh(new THREE.ConeGeometry(.018,.1,10),LAM(0xd9c2ff,0x403060));h.position.set(0,.47,.03);h.rotation.x=.25;P.add(h);
   for(const s of [1,-1]){const e=new THREE.Mesh(new THREE.ConeGeometry(.022,.06,8),fur);e.position.set(s*.06,.43,-.01);P.add(e);
    const w=new THREE.Mesh(new THREE.PlaneGeometry(.16,.12),new THREE.MeshBasicMaterial({color:0xcfe4ff,transparent:true,opacity:.55,side:THREE.DoubleSide}));w.position.set(s*.15,.22,-.08);w.rotation.y=s*.6;P.add(w);}}
  else{S(.045,fur2,0,.31,.085,1,.85,.7);S(.014,blk,0,.325,.115);for(const s of [1,-1])S(.035,fur,s*.075,.42,0);}
  for(const s of [1,-1]){const b=new THREE.Mesh(new THREE.ConeGeometry(.03,.06,4),bow);b.rotation.z=s*Math.PI/2;b.position.set(s*.03,.245,.105);P.add(b);}
  const m=new THREE.Mesh(new THREE.TorusGeometry(.016,.005,6,14,Math.PI*1.25),GOLD);m.position.set(0,.22,.12);m.rotation.z=.6;P.add(m);};
 plush(-.78,1.04,false);plush(.78,1.04,true);
 // crescent-moon sculptures, flower beds, globe lamp posts — all kept tight against the front wall
 for(const s of [1,-1]){add(new THREE.CylinderGeometry(.08,.09,.06,16),STONE,s*1.22,.07,.98);
  const mo=add(new THREE.TorusGeometry(.13,.04,10,28,Math.PI*1.2),LAM(0xf4eedd,0x6a6040),s*1.22,.24,.98);mo.rotation.z=s>0?2.4:-.5+Math.PI;
  const bed=add(new THREE.BoxGeometry(.75,.06,.2),LAM(0x2a4a2a),s*1.62,.07,1.05);bed.rotation.y=s*-.6;}
 const flw=new THREE.InstancedMesh(new THREE.SphereGeometry(.022,6,5),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x221030}),70),D=new THREE.Object3D(),FC=[0xb06ad8,0xff8fc8,0xffffff,0x8a5ad0];
 for(let k=0;k<70;k++){const s=k%2?1:-1,t=(rand()-.5)*.68,a=-s*.6;D.position.set(s*1.62+Math.cos(a)*t,.11,1.05-Math.sin(a)*t+(rand()-.5)*.14);D.updateMatrix();flw.setMatrixAt(k,D.matrix);flw.setColorAt(k,new THREE.Color(FC[k%4]));}G.add(flw);
 for(const [lx,lz] of [[-2.1,.4],[2.1,.4]]){add(new THREE.CylinderGeometry(.012,.016,.26,6),LAM(0x2a2230),lx,.17,lz);globes.push([lx,.32,lz,1.5]);
  const p=MP(lx,lz);LAMPS.push({x:p.x,y:p.y,h:.3,c:[1,.75,.45]});}
 for(const s of [1,-1])globes.push([s*.4,.1,1.22,1.3]);
 // stars and globe lamps as instanced batches
 const st=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.03,0),GOLD,stars.length);stars.forEach((p,k)=>{D.position.set(...p);D.scale.set(1,1,.45);D.rotation.set(0,Math.atan2(p[0],p[2]),0);D.updateMatrix();st.setMatrixAt(k,D.matrix);});G.add(st);
 const gb=new THREE.InstancedMesh(new THREE.SphereGeometry(.03,10,8),GLOW,globes.length);globes.forEach((p,k)=>{D.position.set(p[0],p[1],p[2]);D.scale.setScalar(p[3]);D.rotation.set(0,0,0);D.updateMatrix();gb.setMatrixAt(k,D.matrix);});G.add(gb);
 const c0=MP(0,0);LAMPS.push({x:c0.x,y:c0.y,h:.4,c:[1,.7,.4]});
 return 1.45;}
