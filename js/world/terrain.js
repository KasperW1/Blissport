'use strict';
// ---------------- COUNTRY ROADS: hand-routed winding roads from the city's edge out through the hills ----------------
const SPINES=[
  [[18,122.8],[9,118],[-2,111],[-14,104],[-30,99],[-44,95],[-59,92]],
  [[20,81.2],[14,73],[16,63],[25,59.6],[36,60],[49,59.2],[56,50],[62,43.2],[74,39],[85,33],[90,18],[94,2],[102,-16],[110,-43]],
  [[105.2,43.2],[102,33],[95,24],[90,18]],
  [[-2,111],[-9,96],[-7,81],[4,68],[14,63.6]],
  [[16,63],[10,50],[6,34],[-2,18],[-12,8],[-28,-4],[-48,-24],[-59,-36]],
  [[158,53],[161,40],[168,26],[176,12],[180,-4],[178,-24],[172,-43]],
  [[22,139],[11,145],[0,154],[-14,163],[-32,170],[-59,175]],
  [[9.4,47],[0,49.6],[-9,51.3],[-16,51.6]]]; // the lane to the Lion's Estate
let ROADPTS=null;
function countryRoads(){if(ROADPTS)return ROADPTS;
 ROADPTS=SPINES.map((sp,si)=>{const cv=new THREE.CatmullRomCurve3(sp.map(p=>new THREE.Vector3(p[0],0,p[1]))),n=Math.ceil(cv.getLength()/.25),raw=cv.getSpacedPoints(n),pts=[];
  raw.forEach((v,k)=>{const a=raw[Math.max(0,k-1)],b=raw[Math.min(n,k+1)],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1,s=k*.25,
   w=(Math.sin(s*.55+si*2.1)*.35+Math.sin(s*1.7+si)*.12)*Math.min(1,k/8,(n-k)/8);pts.push([v.x-dz/L*w,v.z+dx/L*w]);});return pts;});return ROADPTS;}
// ---------------- OUTSKIRTS TERRAIN: rolling hills + dense mixed forest ----------------
let pineM=null; // the pine forest, as one instanced mesh
// Triangles for a GW×GH height grid. Level 8×8 blocks (the whole city floor) become a simple fan; the rest keeps full detail.
// A fan keeps every grid point along an edge it shares with a detailed block, so no cracks can open between them.
function terrainIndex(GW,GH,isFlat){const B=8,NX=(GW-1)/B,NY=(GH-1)/B,at=(x,y)=>y*GW+x,F=new Uint8Array(NX*NY),I=[];
 for(let by=0;by<NY;by++)for(let bx=0;bx<NX;bx++){let ok=1;for(let y=0;y<=B&&ok;y++)for(let x=0;x<=B;x++)if(!isFlat(at(bx*B+x,by*B+y))){ok=0;break;}F[by*NX+bx]=ok;}
 const flat=(bx,by)=>bx<0||by<0||bx>=NX||by>=NY||F[by*NX+bx]===1;
 for(let by=0;by<NY;by++)for(let bx=0;bx<NX;bx++){const x0=bx*B,y0=by*B;
  if(!F[by*NX+bx]){for(let y=y0;y<y0+B;y++)for(let x=x0;x<x0+B;x++){const a=at(x,y),b=a+GW,d=a+1,c=b+1;I.push(a,b,d,b,c,d);}continue;}
  const mid=at(x0+B/2,y0+B/2),side=(px,py,dx,dy,whole)=>{const s=whole?B:1;for(let k=0;k<B;k+=s)I.push(mid,at(px+dx*k,py+dy*k),at(px+dx*(k+s),py+dy*(k+s)));};
  side(x0,y0,0,1,flat(bx-1,by));side(x0,y0+B,1,0,flat(bx,by+1));side(x0+B,y0+B,0,-1,flat(bx+1,by));side(x0+B,y0,-1,0,flat(bx,by-1));}
 return I;}
function terrain(){
 // the terrain extends past the original map on the land sides (west & north) so hills can rise and fall gently
 const X0=-60,Y0=-44,X1=MW,Y1=MH,GW=(X1-X0)*2+1,GH=(Y1-Y0)*2+1,N=GW*GH,INF=1e9,dc=new Float32Array(N),dw=new Float32Array(N);let HF=new Float32Array(N);
 const inMap=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH,landX=(x,y)=>inMap(x,y)?landAt(x,y):!(y<0&&x>194);
 // distance (in half-units) to the nearest city cell and to the nearest water
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const i=gy*GW+gx,x=Math.min(X0+gx*.5,MW-.01),y=Math.min(Y0+gy*.5,MH-.01),l=landX(x,y);dw[i]=l?INF:0;dc[i]=(inMap(x,y)&&l&&distAt(x,y)!==OUT)?0:INF;}
 const dt=a=>{for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const i=gy*GW+gx;let v=a[i];if(gx>0)v=Math.min(v,a[i-1]+1);if(gy>0){v=Math.min(v,a[i-GW]+1);if(gx>0)v=Math.min(v,a[i-GW-1]+1.414);if(gx<GW-1)v=Math.min(v,a[i-GW+1]+1.414);}a[i]=v;}
  for(let gy=GH-1;gy>=0;gy--)for(let gx=GW-1;gx>=0;gx--){const i=gy*GW+gx;let v=a[i];if(gx<GW-1)v=Math.min(v,a[i+1]+1);if(gy<GH-1){v=Math.min(v,a[i+GW]+1);if(gx<GW-1)v=Math.min(v,a[i+GW+1]+1.414);if(gx>0)v=Math.min(v,a[i+GW-1]+1.414);}a[i]=v;}};
 dt(dc);dt(dw);
 const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
 // long, gentle ramps: rise over ~15 units from the city, slope to the shore over ~9 units, flatten at the outer edges
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const i=gy*GW+gx,x=X0+gx*.5,y=Y0+gy*.5,dcu=dc[i]*.5,dwu=dw[i]*.5,edge=Math.min(x-X0,y-Y0,X1-x,Y1-y);
  const n1=fbm(x*.045+11,y*.045+4),n2=vnoise(x*.12+5,y*.12+9),rg=1-Math.abs(2*vnoise(x*.07+21,y*.07+2)-1);
  const A=(.6+5*n1*n1+n2+1.6*rg*rg)*(.55+.45*ss(0,25,dcu));
  HF[i]=A*ss(1,16,dcu)*ss(.5,9,dwu)*ss(0,8,edge);}
 for(let pass=0;pass<2;pass++){const T2=new Float32Array(N);
  for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const i=gy*GW+gx;if(dc[i]===0||dw[i]===0)continue;let s=0,n=0;
   for(let oy=-1;oy<=1;oy++)for(let ox=-1;ox<=1;ox++){const xx=gx+ox,yy=gy+oy;if(xx<0||yy<0||xx>=GW||yy>=GH)continue;s+=HF[yy*GW+xx];n++;}T2[i]=s/n;}
  HF=T2;}
 const hAt=(x,y)=>{const fx=clamp((x-X0)*2,0,GW-1.001),fy=clamp((y-Y0)*2,0,GH-1.001),ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,i=iy*GW+ix;return(HF[i]*(1-tx)+HF[i+1]*tx)*(1-ty)+(HF[i+GW]*(1-tx)+HF[i+GW+1]*tx)*ty;};
 // ---- country roads: hand-routed winding roads from the city's edge out through the hills (replace the straight rural grid)
 D[OUT].st=[1000,.15,-600]; // pushes the old rural street lines far off the map, so the ground shader draws none
 const ROADS=[],RG=new Set(),ck=(x,y)=>Math.round(x*2)+','+Math.round(y*2);
 countryRoads().forEach(pts=>{ROADS.push(pts);pts.forEach(p=>{for(let oy=-2;oy<=2;oy++)for(let ox=-2;ox<=2;ox++)RG.add(ck(p[0]+ox*.5,p[1]+oy*.5));});});
 // houses (and their gardens) standing in a road's path give way to the road
 const LION=LM.find(l=>l.id==='lion'),DRAG=LM.find(l=>l.id==='dragon'),keepLM=b=>b.lvl||Math.hypot(b.x-LION.x,b.y-LION.y)<9.5||(DRAG&&Math.hypot(b.x-DRAG.x,b.y-DRAG.y)<8);
 for(const L of [BODY,ROOF,NEON,CYL,PROP,TREES,LAMPS])for(let i=L.length-1;i>=0;i--){const b=L[i];if(keepLM(b)||!RG.has(ck(b.x,b.y)))continue;if(L===LAMPS?distAt(b.x,b.y)===OUT:b.did===OUT)L.splice(i,1);}
 // ---- cut a gentle bench for the roads, then level a flat pad under every house and the two great estates
 const flat=(px,py,r1,r2,h0)=>{const gx0=Math.max(0,Math.floor((px-r2-X0)*2)),gx1=Math.min(GW-1,Math.ceil((px+r2-X0)*2)),gy0=Math.max(0,Math.floor((py-r2-Y0)*2)),gy1=Math.min(GH-1,Math.ceil((py+r2-Y0)*2));
  for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const i=gy*GW+gx,d=Math.hypot(X0+gx*.5-px,Y0+gy*.5-py);if(d>=r2)continue;HF[i]+=(h0-HF[i])*(d<=r1?1:1-ss(r1,r2,d));}};
 ROADS.forEach(pts=>pts.forEach((p,k)=>{if(k%2===0)flat(p[0],p[1],.45,1.5,hAt(p[0],p[1]));}));
 const pads=[];BODY.forEach(b=>{if(b.did===OUT&&!keepLM(b))pads.push([b.x,b.y,2.1,3.8]);});
 const NP=pads.length;pads.push([LION.x,LION.y+1,9.8,12.5],[LION.x,LION.y+6.6,2,4]);if(DRAG)pads.push([DRAG.x,DRAG.y+.6,8.2,11],[DRAG.x,DRAG.y+6.3,2,4]);
 if(DRAG&&DRAG.pads)DRAG.pads.forEach(p=>pads.push(p)); // the Dragon's grove path and clearing
 pads.forEach(pd=>flat(pd[0],pd[1],pd[2],pd[3],hAt(pd[0],pd[1])));
 // ---- country road ribbons draped on the finished terrain (worn asphalt, faded centre dashes, white edge lines; dark at night)
 const rtx=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const g=c.getContext('2d');g.fillStyle='#4a4a4e';g.fillRect(0,0,64,256);
  for(let i=0;i<600;i++){const l=hash(i,3)>.5?255:0;g.fillStyle=`rgba(${l},${l},${l},.06)`;g.fillRect(hash(i,7)*64,hash(i,9)*256,2,2);}
  g.fillStyle='#d8d4c8';g.fillRect(3,0,2,256);g.fillRect(59,0,2,256);g.fillStyle='#c9a032';g.fillRect(31,0,2,128);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;})();
 const rp=[],ru=[],ri=[];
 ROADS.forEach(pts=>{const b0=rp.length/3;
  pts.forEach((q,k)=>{const a=pts[Math.max(0,k-1)],b=pts[Math.min(pts.length-1,k+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*.27,ny=dx/L*.27;
   for(const s of [-1,1]){const x=q[0]+nx*s,y=q[1]+ny*s;rp.push(x-MW/2,hAt(x,y)+.04,y-MH/2);ru.push(s<0?0:1,k*.25/1.6);}});
  for(let k=0;k<pts.length-1;k++){const a=b0+k*2;ri.push(a,a+2,a+1,a+1,a+2,a+3);}
  const p0=pts[0];LAMPS.push({x:p0[0],y:p0[1],h:.6,c:[1,.75,.45]});});
 const rgeo=new THREE.BufferGeometry();rgeo.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));rgeo.setAttribute('uv',new THREE.Float32BufferAttribute(ru,2));rgeo.setIndex(ri);rgeo.computeVertexNormals();
 const rmat=new THREE.MeshLambertMaterial({map:rtx,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const rmesh=new THREE.Mesh(rgeo,rmat);rmesh.receiveShadow=true;scene.add(rmesh);VHOOKS.push(e=>rmat.color.setScalar(.3+.7*e));
 // ---- winding driveways: an S-curve from each house (and the estate gates) to the nearest point on a country road
 const RP=[];ROADS.forEach(pts=>pts.forEach(p=>RP.push(p)));
 const DRV=[],DG=new Set(RG);
 const drive=(hx,hy,off)=>{let ex=0,ey=0,bd=1e9;for(const p of RP){const d=(p[0]-hx)**2+(p[1]-hy)**2;if(d<bd){bd=d;ex=p[0];ey=p[1];}}
  const L0=Math.sqrt(bd);if(L0<off+.4||L0>16)return;
  const sx=hx+(ex-hx)/L0*off,sy=hy+(ey-hy)/L0*off,L=Math.hypot(ex-sx,ey-sy),nx=-(ey-sy)/L,ny=(ex-sx)/L,w1=R(-.4,.4)*L,w2=R(-.4,.4)*L;
  const P=[[sx,sy],[sx+(ex-sx)*.33+nx*w1,sy+(ey-sy)*.33+ny*w1],[sx+(ex-sx)*.66+nx*w2,sy+(ey-sy)*.66+ny*w2],[ex,ey]],pts=[],n=Math.max(8,Math.ceil(L*4));
  for(let k=0;k<=n;k++){const t=k/n,q=1-t,x=q*q*q*P[0][0]+3*q*q*t*P[1][0]+3*q*t*t*P[2][0]+t*t*t*P[3][0],y=q*q*q*P[0][1]+3*q*q*t*P[1][1]+3*q*t*t*P[2][1]+t*t*t*P[3][1];
   pts.push([x,y]);for(let oy=-1;oy<=1;oy++)for(let ox=-1;ox<=1;ox++)DG.add(ck(x+ox*.5,y+oy*.5));}
  DRV.push(pts);};
 pads.forEach((pd,i)=>{if(i<NP)drive(pd[0],pd[1],1.1);});drive(LION.x,LION.y+5.8,0);if(DRAG)drive(DRAG.x,DRAG.y+6.5,0);
 // dense forest: noise-driven density, pines more likely higher up, clearings left for fields, roads and estates kept free
 const estates=BODY.filter(b=>b.did===OUT&&!b.lvl).map(b=>[b.x,b.y]),[s0,a0,sw0]=D[OUT].st,ca=Math.cos(a0),sa=Math.sin(a0),CONES=[];
 const onRoad=(x,y)=>{const u=x*ca+y*sa,v=-x*sa+y*ca,du=((u%s0)+s0)%s0,dv=((v%s0)+s0)%s0;return du<sw0+.22||dv<sw0+.22||du>s0-.22||dv>s0-.22;};
 for(let q=0;q<208000;q++){const x=R(X0,X1),y=R(Y0,Y1);if(inMap(x,y)?(distAt(x,y)!==OUT||!landAt(x,y)):!landX(x,y))continue;
  const f=fbm(x*.07+3,y*.07+17),dens=f<.2?.12:1;if(rand()>dens)continue; // wooded almost everywhere, a few small meadows
  if(onRoad(x,y)||roadDist(x,y)<.4||excluded(x,y)||DG.has(ck(x,y))||estates.some(e=>(e[0]-x)**2+(e[1]-y)**2<2.6))continue;
  if(rand()<.35+Math.min(.5,hAt(x,y)/10)){const s=R(.28,.5);CONES.push({x,y,w:s*2,dp:s*2,h:s*R(3.2,4.6)+.1,r:rand()*6,c:n01(mix([18,54,32],[34,84,44],rand())),did:OUT,y0:.04});}
  else{const s=R(.5,.9);TREES.push({x,y,w:s,dp:s,h:s*1.25,r:rand()*6,c:n01(mix([34,82,40],[72,112,48],rand())),did:OUT,y0:.15,wild:1});}}
 // lift everything standing in the outskirts onto the terrain (parts of one building share a footing height)
 const foot=(x,y)=>Math.min(hAt(x,y),hAt(x+1.2,y),hAt(x-1.2,y),hAt(x,y+1.2),hAt(x,y-1.2));
 for(const L of [BODY,PROP,ROOF,CYL,NEON,NCYL,SKEL,HIPE])L.forEach(b=>{if(b.lvl)return;const h=foot(b.x,b.y);if(h>0)b.y0=(b.y0||0)+h-.03;});
 for(const L of [TREES,CONES])L.forEach(b=>{if(b.lvl)return;const h=hAt(b.x,b.y);if(h>0)b.y0+=h-.05;});
 for(const L of [LAMPS,BEAC])L.forEach(b=>{if(b.lvl)return;const h=hAt(b.x,b.y);if(h>0)b.h+=h;});
 LM.forEach(l=>{if(l.lvl)return;const h=foot(l.x,l.y);if(h>0)l.top+=h;});D[OUT].lh=hAt(14,30)+4;
 // URL level sites (Villa de Venere): in URL the site is levelled into the hillside at the ground's own average height (cut above, fill below)
 // and graded back into the hills over a short rim; CIV keeps its terrain. CIV things standing in the site, or on ground that moved, show in CIV only.
 let HFU=null;const DCIV=new Set();
 if(LEVELS.length){HFU=HF.slice();
  DRV.forEach((pts,di)=>{if(LEVELS.some(V=>pts.some(p=>p[0]>V.x0-.5&&p[0]<V.x1+.5&&p[1]>V.y0-.5&&p[1]<V.y1+.5)))DCIV.add(di);});
  const hU=(x,y)=>{const fx=clamp((x-X0)*2,0,GW-1.001),fy=clamp((y-Y0)*2,0,GH-1.001),ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,i=iy*GW+ix;return(HFU[i]*(1-tx)+HFU[i+1]*tx)*(1-ty)+(HFU[i+GW]*(1-tx)+HFU[i+GW+1]*tx)*ty;},
   near=P=>(x,y)=>{let m=1e9;for(const p of P){const q=(p[0]-x)**2+(p[1]-y)**2;if(q<m)m=q;}return Math.sqrt(m);},roadD=near(RP),driveD=near(DRV.filter((p,di)=>!DCIV.has(di)).flat());
  for(const V of LEVELS){const rim=(x,y)=>Math.hypot(Math.max(V.x0-x,0,x-V.x1),Math.max(V.y0-y,0,y-V.y1)),site=(x,y,m)=>x>V.x0-m&&x<V.x1+m&&y>V.y0-m&&y<V.y1+m;
   let sh=0,sn=0;for(let y=V.y0;y<=V.y1;y+=.5)for(let x=V.x0;x<=V.x1;x+=.5){sh+=hAt(x,y);sn++;}V.h0=sh/sn;
   for(let gy=Math.max(0,Math.floor((V.y0-V.m2-Y0)*2));gy<=Math.min(GH-1,Math.ceil((V.y1+V.m2-Y0)*2));gy++)
    for(let gx=Math.max(0,Math.floor((V.x0-V.m2-X0)*2));gx<=Math.min(GW-1,Math.ceil((V.x1+V.m2-X0)*2));gx++){const i=gy*GW+gx,x=X0+gx*.5,y=Y0+gy*.5,d=rim(x,y);
     if(d>=V.m2||dc[i]===0)continue;const f=d<=V.m1?1:(1-ss(V.m1,V.m2,d))*ss(1,2.2,Math.min(roadD(x,y),driveD(x,y))); // roads and driveways keep their grade
     HFU[i]+=(V.h0-HFU[i])*f;}
   const moved=(x,y)=>site(x,y,.5)||(rim(x,y)<V.m2&&Math.abs(hU(x,y)-hAt(x,y))>.12);
   civOnlyArea(moved);CONES.forEach(b=>{if(!b.ver&&moved(b.x,b.y))b.ver='civ';});
   // the villa itself stands on the levelled ground
   for(const L of [BODY,PROP,ROOF,CYL,NEON,NCYL,SKEL,TREES,HIPE])L.forEach(b=>{if(b.lvl===V)b.y0=(b.y0||0)+V.h0;});
   for(const L of [LAMPS,BEAC])L.forEach(b=>{if(b.lvl===V)b.h+=V.h0;});(V.objs||[]).forEach(o=>o.position.y+=V.h0);LM.forEach(l=>{if(l.lvl===V)l.top+=V.h0;});
   const T={road:(x,y)=>{let m=1e9,q=null;for(const p of RP){const d=(p[0]-x)**2+(p[1]-y)**2;if(d<m){m=d;q=p;}}return q;},
    clear:test=>{civOnlyArea(test);CONES.forEach(b=>{if(!b.ver&&test(b.x,b.y))b.ver='civ';});}};
   if(V.after)versioned('url',()=>V.after(hU,(x,y)=>!site(x,y,.5)&&moved(x,y)&&distAt(x,y)===OUT&&roadD(x,y)>1.2&&driveD(x,y)>.8,V,T));}}
 // clear garden trees off the driveways, then lay the driveway ribbons (draped on the terrain) with lamp posts
 for(let i=TREES.length-1;i>=0;i--)if(TREES[i].did===OUT&&DG.has(ck(TREES[i].x,TREES[i].y)))TREES.splice(i,1);
 const DP0=[],DI0=[],cpos=[],cidx=[]; // c…: CIV-only driveways (see DCIV)
 DRV.forEach((pts,di)=>{const civ=DCIV.has(di),dpos=civ?cpos:DP0,didx=civ?cidx:DI0,b0=dpos.length/3;
  pts.forEach((q,k)=>{const a=pts[Math.max(0,k-1)],b=pts[Math.min(pts.length-1,k+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*.12,ny=dx/L*.12;
   for(const s of [-1,1]){const x=q[0]+nx*s,y=q[1]+ny*s;dpos.push(x-MW/2,hAt(x,y)+.03,y-MH/2);}});
  for(let k=0;k<pts.length-1;k++){const a=b0+k*2;didx.push(a,a+2,a+1,a+1,a+2,a+3);}
  for(let k=2;k<pts.length-1;k+=5){const a=pts[k-1],b=pts[k+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,s=(k/5|0)%2?1:-1,x=pts[k][0]-dy/L*.2*s,y=pts[k][1]+dx/L*.2*s,h=hAt(x,y);
   CYL.push({x,y,w:.03,dp:.03,h:.42,r:0,c:[.22,.22,.24],did:OUT,y0:h});LAMPS.push({x,y,h:h+.44,c:[1,.8,.5]});if(civ){CYL[CYL.length-1].ver='civ';LAMPS[LAMPS.length-1].ver='civ';}}});
 const dmat=new THREE.MeshLambertMaterial({color:0x8a8272,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 for(const [P,I] of [[DP0,DI0],[cpos,cidx]]){if(!P.length)continue;const dgeo=new THREE.BufferGeometry();dgeo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));dgeo.setIndex(I);dgeo.computeVertexNormals();
  const dmesh=new THREE.Mesh(dgeo,dmat);dmesh.receiveShadow=true;if(P===cpos)dmesh.userData.ver='civ';scene.add(dmesh);}
 // the terrain mesh replaces the flat top of the map slab and uses the same ground material (streets, day/night)
 // uv = original map coordinates (beyond 0..1 in the new land strips; the ground shader fills those with fields)
 const g=new THREE.PlaneGeometry(X1-X0,Y1-Y0,GW-1,GH-1);g.rotateX(-Math.PI/2);const p=g.attributes.position,uv=g.attributes.uv;
 for(let i=0;i<N;i++){p.setY(i,HF[i]);const gx=i%GW,gy=(i/GW)|0;uv.setXY(i,(X0+gx*.5)/MW,1-(Y0+gy*.5)/MH);}g.setIndex(terrainIndex(GW,GH,i=>HF[i]===0&&(!HFU||HFU[i]===0)));g.computeVertexNormals();
 slab.geometry.dispose();slab.geometry=new THREE.BoxGeometry(X1-X0,2.4,Y1-Y0);slab.geometry.groups=slab.geometry.groups.filter(q=>q.materialIndex!==2);
 slab.position.set((X0+X1)/2-MW/2,-1.2,(Y0+Y1)/2-MH/2);
 const edgeL=scene.children.find(o=>o.isLineSegments&&o.geometry.type==='EdgesGeometry');
 if(edgeL){edgeL.geometry.dispose();edgeL.geometry=new THREE.EdgesGeometry(slab.geometry);edgeL.position.copy(slab.position);}
 const T=new THREE.Mesh(g,slab.material[2]);T.position.y=1.2;T.receiveShadow=true;T.castShadow=true;slab.add(T);
 if(HFU)VER.terrain={T,civ:HF,url:HFU,cur:'civ'}; // applyVersion swaps the heights
 // the sea plane grows with the map (its land/water mask simply continues past the old edge)
 let wDone=false;FRAMEHOOKS.push(()=>{if(wDone||!water)return;wDone=true;const wg=new THREE.PlaneGeometry(X1-X0,Y1-Y0,1,1),wu=wg.attributes.uv;
  wu.setXY(0,X0/MW,1-Y0/MH);wu.setXY(1,X1/MW,1-Y0/MH);wu.setXY(2,X0/MW,1-Y1/MH);wu.setXY(3,X1/MW,1-Y1/MH);
  water.geometry.dispose();water.geometry=wg;water.position.x=(X0+X1)/2-MW/2;water.position.z=(Y0+Y1)/2-MH/2;});
 slab.raycast=(r,out)=>{const tmp=[];T.raycast(r,tmp);tmp.forEach(t=>{t.object=slab;out.push(t);});};
 // pine trees
 const cg=new THREE.ConeGeometry(.5,1,7,1,true);cg.setIndex([...cg.index.array].filter((v,i)=>i%6>2));cg.translate(0,.5,0); // sides only: no base, no zero-size triangles at the tip
 const cm=new THREE.InstancedMesh(cg,new THREE.MeshLambertMaterial({emissive:0x050f08}),Math.max(1,CONES.length)),o=new THREE.Object3D(),c=new THREE.Color();cm.count=CONES.length;
 CONES.forEach((b,i)=>{o.position.set(b.x-MW/2,b.y0,b.y-MH/2);o.rotation.set(0,b.r,0);o.scale.set(b.w,b.h,b.dp);o.updateMatrix();cm.setMatrixAt(i,o.matrix);cm.setColorAt(i,c.setRGB(b.c[0],b.c[1],b.c[2]));});
 if(!CONES.length)cm.setColorAt(0,c.set(0));
 cm.instanceMatrix.needsUpdate=true;cm.castShadow=true;cm.receiveShadow=true;cm.frustumCulled=false;cm.userData.list=CONES;scene.add(cm);pineM=cm;}
