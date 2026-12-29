'use strict';
// Gantry cranes, cargo ships, the lighthouse
function gantry(cx,cy,nx,ny,did){const r=-Math.atan2(ny,nx),C=[.75,.22,.1],ux=-ny,uy=nx;
 for(const a of [-.35,.35])for(const b of [-.3,.45])box(PROP,cx+ux*a+nx*b,cy+uy*a+ny*b,.08,.08,2.3,r,C,did);
 box(PROP,cx+nx*.075,cy+ny*.075,.85,.8,.1,r,C,did,2.25);box(PROP,cx+nx*.6,cy+ny*.6,3.4,.16,.14,r,C,did,2.45);box(PROP,cx-nx*.55,cy-ny*.55,.55,.5,.38,r,[.6,.6,.62],did,2.3);
 BEAC.push({x:cx+nx*2.25,y:cy+ny*2.25,h:2.65,did});LAMPS.push({x:cx+nx*1.4,y:cy+ny*1.4,h:2.3,c:[1,.9,.7]},{x:cx,y:cy,h:2.4,c:[1,.85,.6]});}
function ship(x,y,a,L,W){const ux=Math.cos(a),uy=Math.sin(a);box(PROP,x,y,L,W,.36,-a,[.1,.12,.18],FNG);box(PROP,x,y,L*1.004,W*1.02,.05,-a,[.45,.1,.1],FNG,.04);
 const n=Math.floor(L/.5)-2;for(let k=0;k<n;k++){const o=-L/2+.45+k*.5,st=rand()<.6?2:1;for(let s=0;s<st;s++)box(PROP,x+ux*o,y+uy*o,.44,W*.8,.22,-a,pick(CPAL),FNG,.36+s*.22);}
 box(BODY,x+ux*(L/2-.3),y+uy*(L/2-.3),.4,W*.75,.6,-a,[.5,.5,.55],FNG,.36,{win:[.85,0,.18]});
 LAMPS.push({x:x-ux*L/2,y:y-uy*L/2,h:.5,c:[1,.95,.9]},{x:x+ux*(L/2-.3),y:y+uy*(L/2-.3),h:1.1,c:[1,.3,.3]});}
function beamMat(col,a){return new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(col)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
 vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 c;varying float vY;void main(){gl_FragColor=vec4(c,pow(1.-vY,1.7)*${a.toFixed(3)});}`});}
function lighthouse(){const [x,y]=qb(FINGERS[2].p,.97);
 box(CYL,x,y,.55,.55,2.4,0,[.85,.85,.88],FNG);box(CYL,x,y,.57,.57,.35,0,[.6,.1,.1],FNG,.8);box(CYL,x,y,.57,.57,.35,0,[.6,.1,.1],FNG,1.6);
 NCYL.push({x,y,w:.42,dp:.42,h:.38,r:0,c:[1,.92,.7],did:FNG,y0:2.4});box(CYL,x,y,.5,.5,.18,0,[.2,.2,.22],FNG,2.78);
 const piv=new THREE.Object3D();piv.position.set(x-MW/2,2.6,y-MH/2);
 [0,Math.PI].forEach(o=>{const g=new THREE.CylinderGeometry(1.6,.1,24,16,1,true);g.translate(0,12,0);const m=new THREE.Mesh(g,beamMat(0xfff0c0,.16));m.rotation.z=Math.PI/2-.03;const p=new THREE.Object3D();p.rotation.y=o;p.add(m);piv.add(p);});
 scene.add(piv);SPOTS.push({p:piv,s:.9,o:0,lh:1});LAMPS.push({x,y,h:2.6,c:[1,.95,.75]});}
function harbourPlus(){
 FINGERS.forEach(F=>{for(const sd of [-1,1]){const t=.55,[x,y]=qb(F.p,t),[tx,ty]=qbt(F.p,t),L=Math.hypot(tx,ty),ux=tx/L,uy=ty/L,nx=-uy*sd,ny=ux*sd,r0=F.r[0]+(F.r[1]-F.r[0])*t,cx=x+nx*(r0+.5),cy=y+ny*(r0+.5);
   let ok=true;for(let k=-1.8;k<=1.8;k+=.45)for(const o of [-.4,.4])if(landAt(cx+ux*k+nx*o,cy+uy*k+ny*o))ok=false;
   if(ok)ship(cx,cy,Math.atan2(uy,ux),3.4,.68);}
  for(const t of [.25,.5,.8]){const [x,y]=qb(F.p,t);box(CYL,x,y,.06,.06,1.9,0,[.35,.35,.38],FNG);LAMPS.push({x,y,h:1.95,c:[1,.92,.75]});}});
 lighthouse();cargoDocks();}
