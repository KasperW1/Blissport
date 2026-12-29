'use strict';
// ---------------- THE THREE VELVETS (custom model) ----------------
const VHOOKS=[]; // day/night callbacks for custom-material landmarks
function facadeTex(rows,cols,seed,lit,warm){const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,1024);
 const rh=1024/rows,cw=512/cols;
 for(let r=0;r<rows;r++){const y=1024-(r+1)*rh;g.fillStyle='rgba(255,190,120,.32)';g.fillRect(0,y+rh-2,512,2);
  for(let k=0;k<cols;k++){const h=hash(r*31+seed,k*17+seed*7);if(h<lit){g.fillStyle=h<lit*.15?'#ffe6c4':warm;g.globalAlpha=.5+.5*hash(k+seed,r+3);g.fillRect(k*cw+cw*.16,y+rh*.22,cw*.68,rh*.52);g.globalAlpha=1;}}}
 const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;}
// a point on a sail tower: t = height 0..1, th = angle around the (super-elliptic) cross-section
// Sail geometry: (cx,cy) is the foot of a straight vertical "mast" on the inner side; the sail billows outward
// from it with a teardrop cross-section, its outer edge sweeping in a convex curve that narrows toward the top.
function sailPt(cx,cy,phi,H,a0,b0,t,th,sc){sc=sc===undefined?1:sc;
 const dep=b0*(.3+.7*(1-Math.pow(t,1.7)))*sc,wid=a0*(.36+.64*(1-Math.pow(t,1.4)))*sc,c=Math.cos(th),s=Math.sin(th),
  r=dep*Math.pow((1+c)/2,.85),q=wid*Math.sign(s)*Math.pow(Math.abs(s),.8),nx=Math.cos(phi),ny=Math.sin(phi);
 return new THREE.Vector3(cx+nx*r-ny*q-MW/2,t*H,cy+ny*r+nx*q-MH/2);}
function sailGeo(cx,cy,phi,H,a0,b0){const NR=36,NS=40,pos=[],uv=[],idx=[];
 for(let j=0;j<=NR;j++)for(let i=0;i<=NS;i++){const v=sailPt(cx,cy,phi,H,a0,b0,j/NR,i/NS*Math.PI*2);pos.push(v.x,v.y,v.z);uv.push(i/NS,j/NR);}
 for(let j=0;j<NR;j++)for(let i=0;i<NS;i++){const a=j*(NS+1)+i,b=a+NS+1;idx.push(a,b,a+1,b,b+1,a+1);}
 const c0=pos.length/3,ct=sailPt(cx,cy,phi,H,a0,b0,1,0,0);pos.push(ct.x,ct.y,ct.z);uv.push(.5,1);
 for(let i=0;i<NS;i++){const a=NR*(NS+1)+i;idx.push(c0,a+1,a);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
function velvets(x,y,did){
 const H=11,Rt=.55,a0=.8,b0=1.5,BR=2.1,BH=1,DY=H/3,COLS=[0x4d7cff,0x8dff3a,0xc04dff];
 const W=(mx,h,my)=>new THREE.Vector3(mx-MW/2,h,my-MH/2);
 const add=(geo,mat,px,h,py)=>{const m=new THREE.Mesh(geo,mat);if(px!==undefined)m.position.copy(W(px,h,py));m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;};
 const DM=[],dm=(m,n,d,en,ed)=>{DM.push([m,new THREE.Color(n),new THREE.Color(d),en,ed]);return m;};
 const flat=m=>{m.rotation.x=-Math.PI/2;return m;},ring=(m)=>{m.rotation.x=Math.PI/2;return m;};
 // --- base hall: three lit storeys under a purple glass dome
 // daytime facade texture: white slabs, balcony railings, glass with mullions, curtains, vertical fins (aligned with the night window map)
 const fdTex=(rows,cols)=>{const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d'),rh=1024/rows,cw=512/cols;
  g.fillStyle='#f3f1f5';g.fillRect(0,0,512,1024);
  for(let r=0;r<rows;r++){const y=1024-(r+1)*rh,gr=g.createLinearGradient(0,y+rh*.2,0,y+rh*.76);gr.addColorStop(0,'#94aabf');gr.addColorStop(1,'#d0dce6');
   for(let k=0;k<cols;k++){g.fillStyle=gr;g.fillRect(k*cw+cw*.14,y+rh*.2,cw*.72,rh*.56);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(k*cw+cw*.485,y+rh*.2,Math.max(1,cw*.03),rh*.56);
    if(hash(r*7+k,k*3+r)<.18){g.fillStyle='rgba(236,229,216,.92)';g.fillRect(k*cw+cw*.14,y+rh*.2,cw*.72,rh*.56*(.35+.5*hash(k,r)));}}
   g.fillStyle='#d8d4de';g.fillRect(0,y+rh*.8,512,rh*.2);g.fillStyle='#b5b0bf';g.fillRect(0,y+rh*.8,512,Math.max(1,rh*.05));
   g.fillStyle='#ffffff';g.fillRect(0,y+rh*.85,512,Math.max(1,rh*.035));}
  for(let k=0;k<cols;k+=4){g.fillStyle='rgba(228,225,234,.95)';g.fillRect(k*cw-1.5,0,3,1024);}
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;};
 const TD=fdTex(36,26);TD.repeat.set(3,1);
 const bt=facadeTex(3,48,7,.85,'#ffcf8a');bt.repeat.set(3,1);const bd=fdTex(3,48);bd.repeat.set(3,1);
 const baseM=dm(new THREE.MeshLambertMaterial({color:0x221a30,map:bd,emissive:0xffffff,emissiveMap:bt}),0x221a30,0xffffff,1,.08);
 add(new THREE.CylinderGeometry(BR,BR+.05,BH,72,1,true),baseM,x,BH/2,y);
 ring(add(new THREE.TorusGeometry(BR+.03,.03,6,96),dm(new THREE.MeshBasicMaterial({color:0xc04dff}),0xc04dff,0x9a3ccc),x,BH,y));
 ring(add(new THREE.TorusGeometry(BR+.06,.02,6,96),new THREE.MeshBasicMaterial({color:0xffb070}),x,.05,y));
 const domeG2=new THREE.SphereGeometry(1,64,14,0,Math.PI*2,0,Math.PI/2);
 const dome=add(domeG2,dm(new THREE.MeshLambertMaterial({color:0x5a2fd0,emissive:0x3a1590,transparent:true,opacity:.9}),0x5a2fd0,0x9db4d6,1,.1),x,BH,y);dome.scale.set(BR,.78,BR);
 const ribs=new THREE.Mesh(new THREE.SphereGeometry(1,36,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0xe2c4ff,wireframe:true,transparent:true,opacity:.32}));
 ribs.position.copy(W(x,BH,y));ribs.scale.set(BR*1.006,.785,BR*1.006);scene.add(ribs);
 for(let q=0;q<36;q++){const a=q/36*6.283;LAMPS.push({x:x+Math.cos(a)*(BR-.08),y:y+Math.sin(a)*(BR-.08),h:BH+.06,c:[.85,.45,1]});}
 for(let q=0;q<12;q++){const a=q/12*6.283;LAMPS.push({x:x+Math.cos(a)*1.2,y:y+Math.sin(a)*1.2,h:BH+.62,c:[.95,.7,1]});}
 LAMPS.push({x,y,h:BH+.8,c:[1,.9,1]});
 box(NEON,x,y+BR+.02,.8,.03,.45,0,[1,.78,.45],did,.02);
 sign('THE THREE VELVETS',x,y+BR+.08,.62,2.3,0,'#ff4fb0');
 // --- three sail towers, 120° apart, with neon edge strips and tiered crowns
 for(let k=0;k<3;k++){const phi=-Math.PI/2+k*2*Math.PI/3,nx=Math.cos(phi),ny=Math.sin(phi),cx=x+nx*Rt,cy=y+ny*Rt,col=COLS[k];
  const ft=facadeTex(36,26,11+k*5,.62,'#ffc27a');ft.repeat.set(3,1);
  add(sailGeo(cx,cy,phi,H,a0,b0),dm(new THREE.MeshLambertMaterial({color:0x1d1828,map:TD,emissive:0xffffff,emissiveMap:ft,side:THREE.DoubleSide}),0x1d1828,0xffffff,1,.06));
  const sm=dm(new THREE.MeshBasicMaterial({color:col}),col,new THREE.Color(col).multiplyScalar(.75).getHex());
  // neon strips along both leading edges of the sail
  for(const sg of [-1,1]){const pts=[];for(let j=0;j<=28;j++)pts.push(sailPt(cx,cy,phi,H,a0,b0,j/28,sg*.42,1.03));
   add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,.045,6,false),sm);const p0=pts[0];LAMPS.push({x:p0.x+MW/2,y:p0.z+MH/2,h:.15,c:new THREE.Color(col).toArray()});}
  const pc=sailPt(cx,cy,phi,H,a0,b0,1,0,.5);BEAMS.push({x:pc.x+MW/2,y:pc.z+MH/2,h:H+.05,cols:[col]});
  // plaza: fountain in the gap after this tower, palms around the tower foot
  const ga=phi+Math.PI/3,fx=x+Math.cos(ga)*2.45,fy=y+Math.sin(ga)*2.45;
  box(CYL,fx,fy,.56,.56,.08,0,[.5,.5,.55],did);NCYL.push({x:fx,y:fy,w:.48,dp:.48,h:.02,r:0,c:[.2,.75,1],did,y0:.08});
  box(NEON,fx,fy,.04,.04,.38,0,[.75,.95,1],did,.08);LAMPS.push({x:fx,y:fy,h:.3,c:[.4,.85,1]});
  for(const da of [-.62,-.3,0,.3,.62]){const pa=phi+da,px=x+Math.cos(pa)*2.5,py=y+Math.sin(pa)*2.5;
   box(CYL,px,py,.045,.045,.72,0,[.36,.28,.2],did);TREES.push({x:px,y:py,w:.5,dp:.5,h:.16,r:rand()*6,c:[.1,.42,.2],did,y0:.7});LAMPS.push({x:px,y:py,h:.05,c:[1,.8,.5]});}}
 // --- the disk: saucer platform at 1/3 height with pools, hot tubs and a glass dome
 const prof=[[0,-.5],[.5,-.44],[1.1,-.28],[1.7,-.04],[1.78,.04],[1.7,.12],[1.1,.2],[0,.26]].map(p=>new THREE.Vector2(p[0],p[1]));
 add(new THREE.LatheGeometry(prof,72),dm(new THREE.MeshLambertMaterial({color:0x4b5a7a,emissive:0x0c1830,side:THREE.DoubleSide}),0x4b5a7a,0xb8c2d4,1,.2),x,DY,y);
 ring(add(new THREE.TorusGeometry(1.78,.032,6,96),new THREE.MeshBasicMaterial({color:0x9fe8ff}),x,DY+.04,y));
 const pool=new THREE.MeshBasicMaterial({color:0x2fd0ff}),tub=new THREE.MeshBasicMaterial({color:0x8ff0ff});
 for(let k=0;k<3;k++){const a=-Math.PI/2+k*2*Math.PI/3+Math.PI/3;
  flat(add(new THREE.CircleGeometry(.36,32),pool,x+Math.cos(a)*1.0,DY+.215,y+Math.sin(a)*1.0));
  for(const da of [-.32,.32])flat(add(new THREE.CircleGeometry(.11,20),tub,x+Math.cos(a+da)*1.45,DY+.17,y+Math.sin(a+da)*1.45));}
 const md=add(new THREE.SphereGeometry(.42,32,8,0,Math.PI*2,0,Math.PI/2),dm(new THREE.MeshLambertMaterial({color:0x5fd8ff,emissive:0x1a6a90,transparent:true,opacity:.85}),0x5fd8ff,0xa8d8ea,1,.15),x,DY+.25,y);md.scale.y=.55;
 for(let q=0;q<28;q++){const a=q/28*6.283;LAMPS.push({x:x+Math.cos(a)*1.62,y:y+Math.sin(a)*1.62,h:DY+.18,c:[1,.85,.6]},{x:x+Math.cos(a)*1.25,y:y+Math.sin(a)*1.25,h:DY-.32,c:[.6,.85,1]});}
 VHOOKS.push(e=>DM.forEach(([m,n,d,en,ed])=>{m.color.copy(n).lerp(d,e);if(m.isMeshLambertMaterial)m.emissiveIntensity=en+(ed-en)*e;}));
 return H+1.6;}
