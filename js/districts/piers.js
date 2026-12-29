'use strict';
// ---------------- THE PIERS: waterfront promenade, jetties, marina boats, pleasure pier ----------------
let PROM=null;
const HULL=[],SAIL=[];
// trace the real shoreline along the Piers and reserve a promenade strip just inland of it (before buildings are placed)
function promenadePre(){const pts=[];
 for(let s=0;;s+=.35){const p=along(PIER,s);if(!p||p[1]>MH-.8)break;const ox=p[3],oy=-p[2];let k0=null,was=false;
  for(let k=-4;k<6;k+=.08){const l=landAt(p[0]+ox*k,p[1]+oy*k);if(was&&!l){k0=k;break;}was=l;}
  if(k0!==null)pts.push([p[0]+ox*(k0-.62),p[1]+oy*(k0-.62)]);}
 PROM=pts.map((q,i)=>{let x=0,y=0,n=0;for(let j=Math.max(0,i-3);j<=Math.min(pts.length-1,i+3);j++){x+=pts[j][0];y+=pts[j][1];n++;}return[x/n,y/n];});
 for(let i=0;i<PROM.length-1;i++)EXC.push({s:[PROM[i][0],PROM[i][1],PROM[i+1][0],PROM[i+1][1]],r:.95});}
function hullGeo(){const s=new THREE.Shape();s.moveTo(-.5,-.38);s.lineTo(.12,-.5);s.quadraticCurveTo(.44,-.44,.5,0);s.quadraticCurveTo(.44,.44,.12,.5);s.lineTo(-.5,.38);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:8});g.rotateX(-Math.PI/2);g.computeVertexNormals();return g;}
// boats: ang = heading of the bow; types yacht / sail / speed
function boat(x,y,ang,type,L){if(landAt(x,y))return;const r=-ang,ux=Math.cos(ang),uy=Math.sin(ang),at=k=>[x+ux*L*k,y+uy*L*k];
 const hc=[[.94,.94,.96],[.94,.94,.96],[.94,.94,.96],[.12,.2,.38],[.65,.12,.14],[.1,.42,.48]];
 if(type==='yacht'){const W=L*.32;HULL.push({x,y,w:L,dp:W,h:.17,r,c:pick(hc.slice(0,3)),y0:-.02});
  box(PROP,...at(-.08),L*.46,W*.72,.13,r,[.97,.97,.99],PIERS,.15);box(PROP,...at(-.12),L*.24,W*.6,.09,r,[.93,.93,.95],PIERS,.28);
  box(NEON,...at(-.08),L*.47,W*.74,.025,r,[1,.86,.62],PIERS,.21);LAMPS.push({x,y,h:.42,c:[1,1,.95]});}
 else if(type==='sail'){const W=L*.3;HULL.push({x,y,w:L,dp:W,h:.12,r,c:pick(hc),y0:-.02});
  box(PROP,...at(-.1),L*.3,W*.6,.08,r,[.9,.88,.84],PIERS,.1);
  const [mx,my]=at(.08);box(CYL,mx,my,.022,.022,1.5,0,[.85,.85,.9],PIERS,.1);
  SAIL.push({x:mx,y:my,w:L*.62,dp:1,h:1.35,r,c:[.95,.95,.92],y0:.12});LAMPS.push({x:mx,y:my,h:1.62,c:[1,1,1]});}
 else{const W=L*.36;HULL.push({x,y,w:L,dp:W,h:.11,r,c:pick(hc),y0:-.02});
  box(PROP,...at(.02),.06,W*.7,.08,r,[.6,.75,.85],PIERS,.09);box(PROP,...at(-.25),L*.3,W*.65,.05,r,[.85,.82,.78],PIERS,.09);}}
function pavTex(){const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');g.fillStyle='#a49b8f';g.fillRect(0,0,128,128);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=`hsl(32,${8+hash(i,j)*10}%,${60+hash(j+3,i)*12}%)`;g.fillRect(i*16+1,j*16+1,14,14);}
 g.fillStyle='#8a8276';g.fillRect(0,0,128,9);g.fillStyle='#6f675d';g.fillRect(0,119,128,9);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;}
// a turning Ferris wheel facing along the pier
function ferris(x,y,nx,ny){const g=new THREE.Group();g.position.set(x-MW/2,.12,y-MH/2);g.rotation.y=Math.atan2(nx,ny);scene.add(g);
 const R0=1.5,HUB=1.85,steel=new THREE.MeshLambertMaterial({color:0xd8d4e0});
 for(const z of [-.22,.22])for(const sx of [-1,1]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,2.23,6),steel);leg.position.set(sx*.62,HUB/2,z);leg.rotation.z=sx*.59;leg.castShadow=true;g.add(leg);}
 const piv=new THREE.Group();piv.position.set(0,HUB,0);g.add(piv);
 piv.add(new THREE.Mesh(new THREE.TorusGeometry(R0,.03,6,72),new THREE.MeshBasicMaterial({color:0xff4fb0})));
 piv.add(new THREE.Mesh(new THREE.TorusGeometry(R0*.72,.02,6,60),new THREE.MeshBasicMaterial({color:0xb14bff})));
 const sp=[];for(let k=0;k<16;k++){const a=k/16*6.283;sp.push(0,0,0,Math.cos(a)*R0,Math.sin(a)*R0,0);}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));piv.add(new THREE.LineSegments(sg,new THREE.LineBasicMaterial({color:0xffb6e0})));
 const hub=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.5,12),steel);hub.rotation.x=Math.PI/2;piv.add(hub);
 const gond=[],gc=[0xff5a8a,0x4dc3ff,0xffd23f,0x8dff6a,0xc04dff,0xff8a3d];
 for(let k=0;k<12;k++){const a=k/12*6.283,hold=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(.2,.18,.2),new THREE.MeshLambertMaterial({color:gc[k%6],emissive:gc[k%6],emissiveIntensity:.3}));
  hold.position.set(Math.cos(a)*R0,Math.sin(a)*R0,0);m.position.y=-.12;hold.add(m);piv.add(hold);gond.push(hold);}
 const lp=new Float32Array(48*3),lc=new Float32Array(48*3);
 for(let k=0;k<48;k++){const a=k/48*6.283;lp.set([Math.cos(a)*R0,Math.sin(a)*R0,.04],k*3);lc.set(k%3===0?[1,1,1]:k%3===1?[1,.35,.75]:[.75,.4,1],k*3);}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(lp,3));lg.setAttribute('color',new THREE.BufferAttribute(lc,3));
 const lm=new THREE.PointsMaterial({size:.4,map:glowTex([[0,'rgba(255,255,255,1)'],[.3,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,0)']],32),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 piv.add(new THREE.Points(lg,lm));
 FRAMEHOOKS.push(t=>{piv.rotation.z=t*.12;gond.forEach(h=>h.rotation.z=-piv.rotation.z);lm.opacity=1-(DN.day||0)*.85;});}
function piersMarina(){const P=PROM;if(!P||P.length<4)return;
 const N=P.length,W=1.1,Y=.18,acc=[0],WOOD=[.32,.24,.17];
 const T=P.map((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return[dx/L,dy/L,dy/L,-dx/L];}); // tangent + seaward normal
 for(let i=1;i<N;i++)acc.push(acc[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 const total=acc[N-1],ptAt=s=>{let i=0;while(i<N-2&&acc[i+1]<s)i++;const t=clamp((s-acc[i])/((acc[i+1]-acc[i])||1),0,1);return[P[i][0]+(P[i+1][0]-P[i][0])*t,P[i][1]+(P[i+1][1]-P[i][1])*t,...T[i]];};
 const pd=(x,y)=>{let m=1e9;for(let i=0;i<N-1;i++)m=Math.min(m,segDist(x,y,P[i][0],P[i][1],P[i+1][0],P[i+1][1]));return m;};
 for(const L of [TREES,LAMPS])for(let i=L.length-1;i>=0;i--)if(pd(L[i].x,L[i].y)<.75)L.splice(i,1);
 // promenade deck (paved, raised on a stone seawall)
 const tp=[],tu=[],ti=[],wp=[],wi=[],at=(x,y,h)=>[x-MW/2,h,y-MH/2];
 for(let i=0;i<N;i++){const [x,y]=P[i],nx=T[i][2],ny=T[i][3],ox=x+nx*W/2,oy=y+ny*W/2,ix=x-nx*W/2,iy=y-ny*W/2;
  tp.push(...at(ox,oy,Y),...at(ix,iy,Y));tu.push(acc[i]/1.2,0,acc[i]/1.2,1);
  wp.push(...at(ox,oy,Y),...at(ox,oy,-.06),...at(ix,iy,Y),...at(ix,iy,-.01));
  if(i<N-1){const a=i*2,b=i*4;ti.push(a,a+2,a+1,a+1,a+2,a+3);wi.push(b,b+4,b+1,b+1,b+4,b+5,b+2,b+6,b+3,b+3,b+6,b+7);}}
 const mk=(pos,idx,uv,mat)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));if(uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.castShadow=true;scene.add(m);};
 const pvM=new THREE.MeshLambertMaterial({map:pavTex(),side:THREE.DoubleSide}),swM=new THREE.MeshLambertMaterial({color:0x6e665c,side:THREE.DoubleSide}),swC=swM.color.clone();
 mk(tp,ti,tu,pvM);mk(wp,wi,null,swM);
 VHOOKS.push(e=>{pvM.color.setScalar(.22+.78*e);swM.color.copy(swC).multiplyScalar(.3+.7*e);}); // dark at night, full colour by day
 // railing along the water, lamp posts, palms in planters, benches facing the sea
 let prev=null;
 for(let s=0;s<=total;s+=.3){const q=ptAt(s),rx=q[0]+q[4]*(W/2-.05),ry=q[1]+q[5]*(W/2-.05);box(CYL,rx,ry,.02,.02,.24,0,[.1,.1,.12],PIERS,Y);
  if(prev){const dx=rx-prev[0],dy=ry-prev[1];box(PROP,(rx+prev[0])/2,(ry+prev[1])/2,Math.hypot(dx,dy),.025,.025,-Math.atan2(dy,dx),[.12,.12,.14],PIERS,Y+.22);}prev=[rx,ry];}
 for(let s=.6;s<total;s+=2.2){const q=ptAt(s),lx=q[0]+q[4]*(W/2-.16),ly=q[1]+q[5]*(W/2-.16);
  box(CYL,lx,ly,.03,.03,.55,0,[.12,.12,.14],PIERS,Y);box(NEON,lx,ly,.08,.08,.08,0,[.42,.34,.26],PIERS,Y+.55);LAMPS.push({x:lx,y:ly,h:Y+.6,c:[.5,.38,.25]});}
 for(let s=1.2;s<total;s+=1.6){const q=ptAt(s),px=q[0]-q[4]*(W/2-.17),py=q[1]-q[5]*(W/2-.17);
  box(PROP,px,py,.3,.3,.12,0,[.4,.36,.32],PIERS,Y);box(CYL,px,py,.045,.045,.85,0,[.36,.28,.2],PIERS,Y+.1);TREES.push({x:px,y:py,w:.62,dp:.62,h:.17,r:rand()*6,c:[.12,.44,.2],did:PIERS,y0:Y+.92});
  box(PROP,q[0]-q[4]*.05+q[2]*.8,q[1]-q[5]*.05+q[3]*.8,.32,.09,.06,-Math.atan2(q[3],q[2]),[.42,.3,.2],PIERS,Y+.08);}
 // jetties on pilings: marinas with finger slips and moored boats, restaurant piers, one grand pleasure pier
 const jetty=(q,kind)=>{const [x0,y0,tx,ty,nx,ny]=q,sx=x0+nx*W/2,sy=y0+ny*W/2,L=kind==='grand'?6:kind==='rest'?R(2.2,2.8):R(2.6,3.6),
   JW=kind==='grand'?1:kind==='rest'?.55:.24,DY=.12,r=-Math.atan2(ny,nx),rt=-Math.atan2(ty,tx),ex=sx+nx*L,ey=sy+ny*L;
  if(landAt(ex,ey)||ey>MH-.4||landAt(sx+nx*L*.5,sy+ny*L*.5))return;
  box(PROP,sx+nx*L/2,sy+ny*L/2,L,JW,.05,r,WOOD,PIERS,DY);
  for(let k=.25;k<L;k+=.5)for(const sd of [-1,1])box(CYL,sx+nx*k+tx*sd*JW/2,sy+ny*k+ty*sd*JW/2,.05,.05,.3,0,[.2,.16,.12],PIERS,-.15);
  for(let k=.5,m=0;k<L;k+=1,m++){const sd=m%2?1:-1,lx=sx+nx*k+tx*sd*(JW/2-.04),ly=sy+ny*k+ty*sd*(JW/2-.04);
   box(CYL,lx,ly,.02,.02,.38,0,[.12,.12,.14],PIERS,DY+.05);LAMPS.push({x:lx,y:ly,h:DY+.45,c:kind==='marina'?[1,.85,.6]:pick(LP)});}
  if(kind==='marina')for(let k=.6;k<L-.2;k+=.8)for(const sd of [-1,1]){
   box(PROP,sx+nx*k+tx*sd*(JW/2+.27),sy+ny*k+ty*sd*(JW/2+.27),.54,.07,.04,rt,WOOD,PIERS,DY);
   const bk=k+.4;if(bk<L&&rand()<.75){const ty2=pick(['yacht','yacht','speed','sail','sail']),bl=ty2==='yacht'?R(1,1.3):ty2==='sail'?R(.9,1.1):R(.7,.9),o=JW/2+.12+bl/2;
    boat(sx+nx*bk+tx*sd*o,sy+ny*bk+ty*sd*o,Math.atan2(-sd*ty,-sd*tx),ty2,bl);}}
  if(kind==='rest'){const cx=ex-nx*.5,cy=ey-ny*.5;box(PROP,cx,cy,1.1,1.2,.05,r,WOOD,PIERS,DY);
   box(BODY,cx,cy,.8,.9,.5,r,[.5,.18,.3],PIERS,DY+.05,{win:[.9,2,.24]});box(ROOF,cx,cy,.85,.95,.3,r,[.25,.12,.16],PIERS,DY+.55);outline(cx,cy,.8,.9,DY+.55,r,pick(NC),PIERS,.04);
   for(let q2=0;q2<10;q2++){const a=q2/10*6.283;LAMPS.push({x:cx+Math.cos(a)*.62,y:cy+Math.sin(a)*.62,h:DY+.35,c:[1,.85,.55]});}}
  if(kind==='grand'){for(const sd of [-1,1])box(NEON,sx+nx*L/2+tx*sd*JW/2,sy+ny*L/2+ty*sd*JW/2,L,.03,.03,r,[1,.4,.8],PIERS,DY+.25);
   const ax=sx+nx*L*.45,ay=sy+ny*L*.45;box(BODY,ax,ay,1.4,.75,.6,r,[.35,.12,.3],PIERS,DY+.05,{win:[.9,2,.25]});box(ROOF,ax,ay,1.45,.8,.35,r,[.2,.1,.18],PIERS,DY+.65);
   outline(ax,ay,1.4,.75,DY+.65,r,[1,.45,.85],PIERS,.05);ferris(ex-nx*.9,ey-ny*.9,nx,ny);}};
 let gi=0,gb=1e9;P.forEach((q,i)=>{const d=Math.hypot(q[0]-120,q[1]-169);if(d<gb){gb=d;gi=i;}});const gs=acc[gi];
 let n=0;for(let s=1.2;s<total-.8;s+=R(2.3,3)){if(Math.abs(s-gs)<2.2)continue;jetty(ptAt(s),n++%3===1?'rest':'marina');}
 jetty(ptAt(gs),'grand');
 // yachts riding at anchor out in the bay
 for(let q=0;q<8;q++){const p=ptAt(R(2,total-2)),d=R(5.5,9),bx=p[0]+p[4]*d,by=p[1]+p[5]*d;if(by<MH-1&&!landAt(bx,by))boat(bx,by,R(0,6.28),'yacht',R(1.4,2));}
 inst(HULL,hullGeo(),new THREE.MeshLambertMaterial(),true);
 const sgeo=new THREE.BufferGeometry();sgeo.setAttribute('position',new THREE.Float32BufferAttribute([0,.12,0,-.9,.12,0,0,1,0,.04,.1,0,.55,.1,0,.04,.88,0],3));sgeo.computeVertexNormals();
 inst(SAIL,sgeo,new THREE.MeshLambertMaterial({side:THREE.DoubleSide,emissive:0x111111}),false);}
