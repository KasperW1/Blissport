'use strict';
// ---------------- SAINT-NICHOLAS-OF-MYRA: the suburbs north of the city ----------------
// A typical American suburb, laid out street by street instead of on the city's block grid:
//  · collector roads curving parallel to the city's edge, tied together by connectors; the country roads run straight through
//  · a school with its football field, track and ball diamond, strip malls and a big-box store on their parking lots, gas stations,
//    parks with ponds and playgrounds, and a water tower, all on the collectors
//  · cul-de-sacs and crescent loops off the collectors; homes line every street and ring every cul-de-sac: ranches and two-storey
//    colonials with attached garages, driveways, front walks, lawns, fenced backyards, some pools, yard trees
// Streets are meshes (sidewalks, asphalt, dashed centre lines on the collectors). Its parts carry their own day and night colours
// (own: the city's palettes leave them alone). It draws from its own random stream.
function hipRoofR(x,y,W,L,H,a,c,did,y0,ex){L=Math.max(L,W);const k=(L-W)/2,ux=Math.cos(a),uy=Math.sin(a),rr=Math.PI/2-a; // ridge along angle a
 if(k>.001)box(ROOF,x,y,W,L-W,H,rr,c,did,y0,ex);
 for(const s of [-1,1])box(HIPE,x+ux*s*k,y+uy*s*k,W,W,H,s>0?rr:rr+Math.PI,c,did,y0,ex);}
function suburbs(id){
 const st=ST[id];if(!st.n)return;
 const sr=mulberry(18031999),SR=(a,b)=>a+(b-a)*sr(),pk=a=>a[(sr()*a.length)|0],inS=(x,y)=>landAt(x,y)&&distAt(x,y)===id;
 const night=c=>c.map(v=>v*.25),B=(L,x,y,w,dp,h,r,day,y0,ex)=>box(L,x,y,w,dp,h,r,night(day),id,y0,Object.assign({own:1,pal:day,pn:night(day)},ex||{}));
 const hipB=(x,y,W,L,H,a,day,y0)=>hipRoofR(x,y,W,L,H,a,night(day),id,y0,{own:1,pal:day,pn:night(day)});
 // ---- occupancy grid (.25-unit cells): 1 road, 2 taken
 const G0x=st.x0-4,G0y=st.y0-4,GR=.25,GW=Math.ceil((st.x1-st.x0+8)/GR),GH=Math.ceil((st.y1-st.y0+8)/GR),OG=new Uint8Array(GW*GH);
 const cells=(x,y,r,f)=>{const gx0=Math.max(0,Math.floor((x-r-G0x)/GR)),gx1=Math.min(GW-1,Math.floor((x+r-G0x)/GR)),gy0=Math.max(0,Math.floor((y-r-G0y)/GR)),gy1=Math.min(GH-1,Math.floor((y+r-G0y)/GR));
  for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++)if(f(gy*GW+gx,G0x+(gx+.5)*GR,G0y+(gy+.5)*GR)===false)return false;return true;};
 const markC=(x,y,r,v)=>cells(x,y,r,(i,cx,cy)=>{if((cx-x)**2+(cy-y)**2<=r*r&&OG[i]<v)OG[i]=v;}),
  freeC=(x,y,r)=>cells(x,y,r,(i,cx,cy)=>!((cx-x)**2+(cy-y)**2<=r*r&&OG[i]));
 // free of roads and lots, ignoring the cells near the given junction points (a side street may touch the road it leaves)
 const freeX=(x,y,r,J)=>{const ir=(r+.15)**2,r3=Math.max(0,r-1.1)**2;return cells(x,y,r,(i,cx,cy)=>{const d2=(cx-x)**2+(cy-y)**2;return!(d2<=(OG[i]===3?r3:r*r)&&OG[i]&&J.every(p=>(cx-p[0])**2+(cy-p[1])**2>ir));});};
 const rectDo=(cx,cy,ux,uy,hu,hf,fn)=>cells(cx,cy,Math.hypot(hu,hf)+GR,(i,x,y)=>{const dx=x-cx,dy=y-cy;if(Math.abs(dx*ux+dy*uy)<=hu&&Math.abs(-dx*uy+dy*ux)<=hf)return fn(i);}),
  markR=(cx,cy,ux,uy,hu,hf,v)=>rectDo(cx,cy,ux,uy,hu,hf,i=>{if(OG[i]<v)OG[i]=v;}),
  freeR=(cx,cy,ux,uy,hu,hf)=>rectDo(cx,cy,ux,uy,hu,hf,i=>!OG[i])&&[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]].every(([a,b])=>inS(cx+ux*hu*a*.95-uy*hf*b*.95,cy+uy*hu*a*.95+ux*hf*b*.95));
 // the country roads and the city's arterials keep their verges
 const inBox=(x,y)=>x>G0x&&y>G0y&&x<G0x+GW*GR&&y<G0y+GH*GR;
 for(const pts of countryRoads())for(let k=0;k<pts.length;k+=2)if(inBox(pts[k][0],pts[k][1]))markC(pts[k][0],pts[k][1],.95,3);
 for(const a of ARTS)for(let i=0;i<a.p.length-1;i++){const [x0,y0]=a.p[i],[x1,y1]=a.p[i+1],L=Math.hypot(x1-x0,y1-y0);for(let t=0;t<=L;t+=.5){const x=x0+(x1-x0)*t/L,y=y0+(y1-y0)*t/L;if(inBox(x,y))markC(x,y,a.w/2+.8,3);}}
 // ---- polyline helpers
 const lenOf=P=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;};
 const smooth=(P,w)=>P.map((p,i)=>{let sx=0,sy=0,n=0;for(let k=-w;k<=w;k++){const q=P[i+k];if(q){sx+=q[0];sy+=q[1];n++;}}return[sx/n,sy/n];});
 const resample=(P,step)=>{const C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=C[C.length-1],out=[];let j=1;
  for(let d=0;d<=L+1e-6;d+=step){while(j<P.length-1&&C[j]<d)j++;const t=(d-C[j-1])/((C[j]-C[j-1])||1);out.push([P[j-1][0]+(P[j][0]-P[j-1][0])*t,P[j-1][1]+(P[j][1]-P[j-1][1])*t]);}
  if(L-(out.length-1)*step>step*.3)out.push(P[P.length-1].slice());return out;};
 const tan=(P,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/L,(b[1]-a[1])/L];};
 const STREETS=[],BULBS=[];
 const addStreet=(P,hw,kind)=>{const S={P,hw,kind};STREETS.push(S);P.forEach(p=>markC(p[0],p[1],hw+.2,1));return S;};
 // ---- collectors: curving roads at set depths from the city's edge
 const YB={};for(let x=Math.floor(st.x0);x<=Math.ceil(st.x1);x++){let b=null;for(let y=st.y1;y>=st.y0;y-=.25)if(inS(x+.5,y)){b=y;break;}if(b!==null)YB[x]=b;}
 const yb=x=>{const xi=Math.floor(x);let sm=0,n=0;for(let k=-6;k<=6;k++){const v=YB[xi+k];if(v!==undefined){sm+=v;n++;}}return n?sm/n:null;};
 const COLS=[];
 // (the deeper ones only exist where the band is deep, toward the coast)
 [2.8,10.6,18.4,26.2,34,41.8,49.6].forEach((d,ci)=>{let run=[];const flush=()=>{if(run.length>1&&lenOf(run)>5){const P=resample(smooth(run,3),.25);COLS.push({P,ci});addStreet(P,.21,'col');}run=[];};
  for(let x=st.x0;x<=st.x1;x+=.4){const b=yb(x);if(b===null){flush();continue;}const y=b-d+.9*Math.sin(x*.075+d);if(inS(x,y)&&inS(x,y-.7)&&inS(x,y+.7))run.push([x,y]);else flush();}flush();});
 // connectors north–south between the collectors
 for(let xc=st.x0+14;xc<st.x1-6;xc+=SR(18,24)){const b=yb(xc);if(b===null)continue;let run=[];const flush=()=>{if(run.length>1&&lenOf(run)>4)addStreet(resample(smooth(run,2),.25),.19,'con');run=[];};
  for(let y=b-2.6;y>st.y0;y-=.4){const x=xc+1.3*Math.sin(y*.14+xc);if(inS(x,y)&&inS(x-.7,y)&&inS(x+.7,y))run.push([x,y]);else flush();}flush();}
 // ---- civic and commercial lots on the collectors (claimed before the side streets)
 const frontage=(ci,tx,side,W,Dp)=>{const cands=COLS.filter(c=>c.ci===ci);
  for(const dx of [0,1.5,-1.5,3,-3,4.5,-4.5,6,-6,8,-8,10,-10])for(const c of cands){const P=c.P;let k=-1,bd=1e9;
   for(let i=3;i<P.length-3;i++){const dd=Math.abs(P[i][0]-(tx+dx));if(dd<bd){bd=dd;k=i;}}if(k<0||bd>.4)continue;
   const [ux,uy]=tan(P,k);let nx=-uy,ny=ux;if(Math.sign(ny)!==side){nx=-nx;ny=-ny;}
   const off=.21+.34+Dp/2,cx=P[k][0]+nx*off,cy=P[k][1]+ny*off;
   if(freeR(cx,cy,ux,uy,W/2+.15,Dp/2+.1)){markR(cx,cy,ux,uy,W/2+.12,Dp/2+.06,2);return{cx,cy,ux,uy,fx:-nx,fy:-ny,D2:Dp/2};}}
  return null;};
 const frame=A=>{const r=-Math.atan2(A.uy,A.ux),P=(u,v)=>[A.cx+A.ux*u+A.fx*(A.D2-v),A.cy+A.uy*u+A.fy*(A.D2-v)];return{r,P};}; // u along the road, v back from the road
 const ASPH=[.24,.24,.26],PAINT=[.86,.86,.82],GRASS=[.3,.52,.24];
 const lot=(P,r,u0,u1,v0,v1,dx)=>{const [x,y]=P((u0+u1)/2,(v0+v1)/2);B(PROP,x,y,u1-u0,v1-v0,.008,r,ASPH,.004);
  for(let u=u0+.15;u<u1-.1;u+=dx)for(const v of [v0+(v1-v0)*.28,v0+(v1-v0)*.72]){const [px,py]=P(u,v);B(PROP,px,py,.012,(v1-v0)*.3,.002,r,PAINT,.013);}
  for(let u=u0+.5;u<u1;u+=1.1){const [px,py]=P(u,(v0+v1)/2);B(CYL,px,py,.02,.02,.45,0,[.5,.5,.52],0);LAMPS.push({x:px,y:py,h:.47,c:[1,.9,.75]});}};
 const school=A=>{const {r,P}=frame(A),BR=[.66,.44,.34],FL=[.78,.78,.76],TRK=[.62,.3,.24];
  {const [x,y]=P(-1.1,.75);B(BODY,x,y,2.1,.8,.36,r,BR,0,{win:[.5,1,.18]});B(PROP,x,y,2.14,.84,.03,r,FL,.36);}
  {const [x,y]=P(-1.85,1.5);B(BODY,x,y,.62,.9,.32,r,BR,0,{win:[.5,1,.16]});B(PROP,x,y,.66,.94,.03,r,FL,.32);}
  {const [x,y]=P(-.5,.16),[fx,fy]=P(-.43,.16);B(CYL,x,y,.025,.025,.72,0,[.88,.88,.88],0);B(PROP,fx,fy,.12,.008,.08,r,[.75,.15,.15],.6);}
  lot(P,r,.25,2.2,.15,1.15,.2);
  {const [x,y]=P(-.75,2.3);B(PROP,x,y,1.5,1.12,.006,r,TRK,.003);for(const sd of [-1,1]){const [ex,ey]=P(-.75+sd*.75,2.3);B(CYL,ex,ey,1.12,1.12,.006,0,TRK,.003);}
   B(PROP,x,y,1.5,.82,.008,r,GRASS,.006);for(const sd of [-1,1]){const [ex,ey]=P(-.75+sd*.75,2.3);B(CYL,ex,ey,.82,.82,.008,0,GRASS,.006);}
   for(let k=-6;k<=6;k++){const [lx,ly]=P(-.75+k*.11,2.3);B(PROP,lx,ly,.008,.6,.002,r,PAINT,.015);}
   const [bx,by]=P(-.75,1.62);B(PROP,bx,by,1.2,.16,.1,r,[.6,.62,.66],0);
   for(const [a,b] of [[-1.65,1.75],[.15,1.75],[-1.65,2.85],[.15,2.85]]){const [px,py]=P(a,b);B(CYL,px,py,.03,.03,.78,0,[.6,.6,.62],0);LAMPS.push({x:px,y:py,h:.8,c:[.9,.95,1]});}}
  {const [x,y]=P(1.3,2.2);B(CYL,x,y,1.5,1.5,.006,0,[.32,.56,.26],.003);const [dx,dy]=P(1.3,2.55);B(PROP,dx,dy,.44,.44,.008,r+Math.PI/4,[.66,.48,.32],.006);
   const [hx,hy]=P(1.3,2.82);B(PROP,hx,hy,.6,.04,.12,r,[.5,.5,.52],0);}};
 const stripMall=A=>{const {r,P}=frame(A),SC=[[1,.3,.3],[.3,.7,1],[1,.8,.3],[.4,1,.5],[1,.45,.8],[.9,.9,1]];
  {const [x,y]=P(0,1.6);B(BODY,x,y,3.2,.7,.32,r,[.84,.78,.68],0,{win:[.85,1,.32]});B(PROP,x,y,3.26,.76,.03,r,[.7,.68,.64],.32);
   const [cx,cy]=P(0,1.2);B(PROP,cx,cy,3.2,.12,.03,r,[.45,.32,.25],.24);
   for(let k=0;k<6;k++){const [sx,sy]=P(-1.35+k*.54,1.245);box(NEON,sx,sy,.34,.012,.06,r,pk(SC),id,.25);}}
  lot(P,r,-1.65,1.65,.05,1.12,.22);
  {const [x,y]=P(1.55,.06);B(CYL,x,y,.03,.03,.5,0,[.4,.4,.42],0);box(NEON,x,y,.34,.05,.18,r,pk(SC),id,.5);}};
 const bigBox=A=>{const {r,P}=frame(A);
  {const [x,y]=P(0,2.25);B(BODY,x,y,3,1.4,.48,r,[.74,.76,.78],0,{win:[.25,1,.48]});B(PROP,x,y,3.04,1.44,.03,r,[.68,.69,.7],.48);
   const [sx,sy]=P(0,1.545);box(NEON,sx,sy,1.2,.012,.12,r,[1,.25,.2],id,.3);const [ex,ey]=P(0,1.56);B(PROP,ex,ey,.6,.03,.22,r,[.85,.86,.88],0);}
  lot(P,r,-1.7,1.7,.05,1.45,.22);
  {const [x,y]=P(-1.6,.06);B(CYL,x,y,.03,.03,.6,0,[.4,.4,.42],0);box(NEON,x,y,.4,.05,.2,r,[1,.25,.2],id,.6);}};
 const gas=A=>{const {r,P}=frame(A);
  {const [x,y]=P(-.2,.45);B(PROP,x,y,1,.6,.05,r,[.94,.94,.94],.32);box(NEON,x,y,1.02,.62,.02,r,[1,.25,.25],id,.33);
   for(const [a,b] of [[-.6,.2],[.2,.2],[-.6,.7],[.2,.7]]){const [px,py]=P(a,b);B(CYL,px,py,.035,.035,.32,0,[.85,.85,.85],0);}
   for(const a of [-.45,-.2,.05]){const [px,py]=P(a,.45);B(PROP,px,py,.06,.1,.1,r,[.85,.2,.2],0);}
   LAMPS.push({x,y,h:.3,c:[.95,.98,1]});lot(P,r,-.75,.35,.05,.85,9);}
  {const [x,y]=P(.5,1.05);B(BODY,x,y,.6,.36,.24,r,[.9,.88,.84],0,{win:[.9,1,.24]});B(PROP,x,y,.64,.4,.03,r,[.85,.2,.2],.24);}
  {const [x,y]=P(.68,.06);B(CYL,x,y,.03,.03,.55,0,[.4,.4,.42],0);box(NEON,x,y,.24,.05,.24,r,[1,.3,.25],id,.55);}};
 const park=A=>{const {r,P}=frame(A);
  {const [x,y]=P(0,1.3);B(PROP,x,y,3.3,2.5,.004,r,[.36,.56,.28],.002);}
  {const [x,y]=P(-.6,1.45);B(CYL,x,y,1.3,.9,.006,0,[.16,.34,.48],.004);for(let k=0;k<20;k++){const t=k/20*6.283,[px,py]=P(-.6+Math.cos(t)*.85,1.45+Math.sin(t)*.6);B(PROP,px,py,.16,.05,.006,r-t,[.82,.78,.7],.006);}}
  {const [x,y]=P(1,.85);B(PROP,x,y,.75,.55,.008,r,[.82,.74,.55],.004);
   for(const [a,b,c] of [[.8,.75,[.9,.25,.2]],[1.15,.95,[.2,.5,.9]],[1.05,.7,[.95,.8,.2]]]){const [px,py]=P(a,b);B(PROP,px,py,.1,.1,.12,r,c,0);}
   const [sx,sy]=P(.9,1.02);B(PROP,sx,sy,.24,.04,.03,r,[.9,.6,.2],.1);}
  for(let k=0;k<12;k++){const u=SR(-1.6,1.6),v=sr()<.5?SR(.1,.4):SR(2.2,2.5),[x,y]=P(u,v),sz=SR(.36,.5);TREES.push({x,y,w:sz,dp:sz,h:sz*1.2,r:sr()*6,c:n01(mix([16,48,22],[32,70,28],sr())),did:id,y0:.04});}
  for(const u of [-1.2,.2]){const [px,py]=P(u,.25);B(PROP,px,py,.14,.05,.04,r,[.45,.32,.22],0);B(CYL,...P(u+.25,.25),.02,.02,.38,0,[.3,.3,.32],0);LAMPS.push({x:P(u+.25,.25)[0],y:P(u+.25,.25)[1],h:.4,c:[1,.85,.6]});}};
 const waterTower=A=>{const {r,P}=frame(A),[x,y]=P(0,.6),WT=[.86,.9,.94];
  for(const [a,b] of [[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])B(CYL,x+a,y+b,.05,.05,2.1,0,[.7,.74,.78],0);
  B(CYL,x,y,.08,.08,2.1,0,[.7,.74,.78],0);B(CYL,x,y,.62,.62,.04,0,[.6,.64,.68],1.2);
  B(CYL,x,y,.96,.96,.5,0,WT,2.1);B(CYL,x,y,.72,.72,.12,0,WT,2.6);B(CYL,x,y,.36,.36,.1,0,WT,2.72);BEAC.push({x,y,h:2.88,did:id});
  // the town's name painted on the tank, facing the city
  const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='bold 62px "Arial Black",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#1f3f7a';g.fillText('ST. NICHOLAS',256,66);const t=new THREE.CanvasTexture(c);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,.225),new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.3}));m.position.set(x-MW/2,2.35,y+.485-MH/2);scene.add(m);
  LAMPS.push({x,y:y+.7,h:.2,c:[.9,.95,1]});};
 const civic=[[school,1,100,-1,4.6,3.2],[bigBox,0,132,-1,3.6,3],[stripMall,0,64,-1,3.4,2],[stripMall,0,158,-1,3.4,2],[stripMall,1,118,1,3.4,2],
  [gas,0,86,-1,1.6,1.3],[gas,1,172,1,1.6,1.3],[park,2,80,1,3.4,2.6],[park,2,124,-1,3.4,2.6],[park,1,148,1,3.4,2.6],[park,3,96,-1,3.4,2.6],[waterTower,3,112,-1,1.2,1.2]];
 for(const [fn,ci,tx,side,W,Dp] of civic){let A=frontage(ci,tx,side,W,Dp);if(!A)A=frontage(ci,tx,-side,W,Dp);if(!A&&ci>0)A=frontage(ci-1,tx,side,W,Dp);if(A)fn(A);}
 // ---- side streets: cul-de-sacs and crescents off the collectors and connectors
 const cul=(p,nx,ny,hw0)=>{const Lm=SR(2.8,4.6);let h=Math.atan2(ny,nx)+SR(-.3,.3),x=p[0],y=p[1],len=0;const pts=[[x,y]];
  while(len<Lm){h+=SR(-.09,.09);x+=Math.cos(h)*.25;y+=Math.sin(h)*.25;len+=.25;if(!inS(x,y)||!freeX(x,y,2.15,[p]))break;pts.push([x,y]);}
  while(pts.length>7){const e=pts[pts.length-1];if(freeX(e[0],e[1],2.05,[p])&&inS(e[0],e[1]))break;pts.pop();}
  if(pts.length<10)return false;const e=pts[pts.length-1],a=pts[pts.length-3];
  addStreet(pts,.17,'loc');BULBS.push({x:e[0],y:e[1],h:Math.atan2(e[1]-a[1],e[0]-a[0])});markC(e[0],e[1],.78,1);return true;};
 const cres=(P,i,nx,ny)=>{const j=i+Math.round(SR(3.4,4.4)/.25);if(j>P.length-5)return false;const A=SR(3,3.5),p0=P[i],p3=P[j];
  const C=[p0,[p0[0]+nx*A*.6,p0[1]+ny*A*.6],[p0[0]+nx*A+(p3[0]-p0[0])*.15,p0[1]+ny*A+(p3[1]-p0[1])*.15],[p3[0]+nx*A-(p3[0]-p0[0])*.15,p3[1]+ny*A-(p3[1]-p0[1])*.15],[p3[0]+nx*A*.6,p3[1]+ny*A*.6],p3];
  const cv=new THREE.CatmullRomCurve3(C.map(q=>new THREE.Vector3(q[0],0,q[1]))),pts=resample(cv.getSpacedPoints(60).map(v=>[v.x,v.z]),.25),L=lenOf(pts);
  let d=0;for(let k=1;k<pts.length;k++){d+=.25;if(d<.8||d>L-.8)continue;if(!inS(pts[k][0],pts[k][1])||!freeX(pts[k][0],pts[k][1],2,[p0,p3]))return false;}
  addStreet(pts,.17,'loc');return true;};
 for(const S of STREETS.slice()){const P=S.P;for(let i=Math.round(1.2/.25);i<P.length-Math.round(1.2/.25);i+=Math.round(SR(2.9,3.5)/.25)){const [ux,uy]=tan(P,i);
   for(const sd of (sr()<.5?[1,-1]:[-1,1])){if(sr()<.08)continue;const nx=-uy*sd,ny=ux*sd;if(sr()<.3&&cres(P,i,nx,ny))continue;cul(P[i],nx,ny,S.hw);}}}
 for(const S of STREETS.slice()){if(S.kind!=='loc'||S.P.length<20)continue;const P=S.P;for(let i=6;i<P.length-6;i+=Math.round(SR(2.9,3.5)/.25)){const [ux,uy]=tan(P,i);
   for(const sd of [1,-1])if(sr()<.5)cul(P[i],-uy*sd,ux*sd,S.hw);}}
 // ---- homes
 const SIDING=[[.95,.94,.91],[.92,.89,.81],[.94,.89,.69],[.83,.84,.85],[.73,.78,.67],[.74,.8,.85],[.85,.78,.63],[.58,.65,.73],[.9,.9,.9],[.8,.76,.7]],
  ROOFC=[[.3,.3,.32],[.36,.33,.3],[.24,.25,.28],[.42,.36,.3],[.35,.37,.4],[.29,.26,.23]],DOORS=[[.55,.12,.12],[.12,.18,.35],[.1,.1,.1],[.15,.3,.2],[.9,.9,.88]],
  FENCE=[[.55,.45,.35],[.93,.93,.9],[.48,.4,.32]],CONC=[.79,.78,.75];
 const home=(hx,hy,ux,uy,fx,fy,o)=>{const r=-Math.atan2(uy,ux),a=Math.atan2(uy,ux),brick=sr()<.12,sd=brick?[.6,.34,.27]:pk(SIDING),rf=pk(ROOFC),h=o.two?SR(.5,.56):SR(.28,.33),rh=o.two?SR(.2,.24):SR(.17,.21);
  B(BODY,hx,hy,o.w,o.d,h,r,sd,0,{win:[.55,0,o.two?.25:.24]});
  if(sr()<.55)B(ROOF,hx,hy,o.d+.1,o.w+.1,rh,r+Math.PI/2,rf,h);else hipB(hx,hy,o.d+.1,o.w+.1,rh,a,rf,h);
  const gx=hx+ux*o.gs*(o.w/2+.165)+fx*(o.d/2-.22),gy=hy+uy*o.gs*(o.w/2+.165)+fy*(o.d/2-.22);
  B(BODY,gx,gy,.33,.44,.26,r,sd,0,{win:[0,0,0]});B(ROOF,gx,gy,.37,.48,.14,r,rf,.26);
  B(PROP,gx+fx*.222,gy+fy*.222,.25,.012,.17,r,[.93,.93,.9],0);
  const dl=o.SB+.03;B(PROP,gx+fx*(.22+dl/2),gy+fy*(.22+dl/2),.27,dl,.01,r,CONC,0);
  const dx=hx+fx*(o.d/2+.006)-ux*o.gs*o.w*.18,dy=hy+fy*(o.d/2+.006)-uy*o.gs*o.w*.18;B(PROP,dx,dy,.09,.012,.15,r,pk(DOORS),0);
  B(PROP,dx+fx*(o.SB/2),dy+fy*(o.SB/2),.07,o.SB,.008,r,CONC,0);
  if(sr()<.65){const fc=pk(FENCE),bx=hx-fx*(o.d/2+o.Y-.01)+ux*o.gs*.17,by=hy-fy*(o.d/2+o.Y-.01)+uy*o.gs*.17,W=o.w+.34;
   B(PROP,bx,by,W,.018,.1,r,fc,0);for(const sg of [-1,1]){const sx=hx+ux*(o.gs*.17+sg*W/2)-fx*(o.d/2+o.Y/2),sy=hy+uy*(o.gs*.17+sg*W/2)-fy*(o.d/2+o.Y/2);B(PROP,sx,sy,.018,o.Y,.1,r,fc,0);}}
  if(sr()<.22){const px=hx-fx*(o.d/2+o.Y*.5)-ux*o.gs*SR(0,.1),py=hy-fy*(o.d/2+o.Y*.5)-uy*o.gs*SR(0,.1);B(PROP,px,py,.36,.24,.012,r,[.88,.88,.86],.002);box(NEON,px,py,.3,.18,.012,r,[.3,.72,.9],id,.006);}
  else if(sr()<.12){const px=hx-fx*(o.d/2+o.Y*.6)+ux*o.gs*.3,py=hy-fy*(o.d/2+o.Y*.6)+uy*o.gs*.3;B(BODY,px,py,.18,.15,.14,r,pk(SIDING),0,{win:[0,0,0]});B(ROOF,px,py,.2,.18,.07,r,rf,.14);}
  const tc=()=>n01(mix([16,48,22],[32,70,28],sr()));
  if(sr()<.55){const z=SR(.32,.46),tx=hx+fx*(o.d/2+o.SB*.55)-ux*o.gs*(o.w/2-.05),ty=hy+fy*(o.d/2+o.SB*.55)-uy*o.gs*(o.w/2-.05);TREES.push({x:tx,y:ty,w:z,dp:z,h:z*1.15,r:sr()*6,c:tc(),did:id,y0:.04});}
  if(sr()<.5){const z=SR(.36,.54),tx=hx-fx*(o.d/2+o.Y*.72)+ux*SR(-.3,.3),ty=hy-fy*(o.d/2+o.Y*.72)+uy*SR(-.3,.3);TREES.push({x:tx,y:ty,w:z,dp:z,h:z*1.15,r:sr()*6,c:tc(),did:id,y0:.04});}};
 // a lot: the house faces the street (f), garage to one side, backyard behind; it must fit on free suburban land
 const tryHome=(hx0,hy0,ux,uy,nx,ny,hw,o)=>{const hx=hx0+nx*(hw+o.SB+o.d/2),hy=hy0+ny*(hw+o.SB+o.d/2);
  const lu=(o.w+.34)/2+.04,lv=(o.d+o.Y)/2+.04,lcx=hx+ux*o.gs*.17+nx*(o.Y/2),lcy=hy+uy*o.gs*.17+ny*(o.Y/2);
  if(!freeR(lcx,lcy,ux,uy,lu,lv))return false;markR(lcx,lcy,ux,uy,lu,lv+.02,2);home(hx,hy,ux,uy,-nx,-ny,o);return true;};
 const pickHome=()=>{const two=sr()<.45;return{two,w:two?SR(.6,.7):SR(.74,.86),d:two?SR(.46,.52):SR(.46,.54),SB:SR(.28,.36),Y:SR(.42,.58),gs:sr()<.5?1:-1};};
 let homes=0;
 // around each cul-de-sac bulb first (pie lots), then along every street on both sides
 for(const b of BULBS)for(const da of [-1.75,-.9,0,.9,1.75]){const t=b.h+da+SR(-.08,.08),nx=Math.cos(t),ny=Math.sin(t),o=pickHome();o.w=Math.min(o.w,.72);
  if(tryHome(b.x,b.y,-ny,nx,nx,ny,.55,o))homes++;}
 for(const S of STREETS)for(const sd of [-1,1]){const P=S.P,L=(P.length-1)*.25;let t=S.kind==='loc'?.75:SR(.3,.6);
  while(t<L-.4){const i=Math.round(t/.25),[ux,uy]=tan(P,i),o=pickHome();if(tryHome(P[i][0],P[i][1],ux,uy,-uy*sd,ux*sd,S.hw,o)){homes++;t+=o.w+.34+SR(.1,.22);}else t+=.25;}}
 // homes also face the country roads where they cross the suburb (set back past the verge)
 for(const pts of countryRoads()){const P=pts.filter(p=>inBox(p[0],p[1]));if(P.length<8)continue;
  for(const sd of [-1,1]){let t=.5;while(t<(P.length-1)*.25-.4){const i=Math.round(t/.25);if(!inS(P[i][0],P[i][1])){t+=.25;continue;}const [ux,uy]=tan(P,i),o=pickHome();
   if(tryHome(P[i][0],P[i][1],ux,uy,-uy*sd,ux*sd,.68,o)){homes++;t+=o.w+.34+SR(.1,.22);}else t+=.25;}}}
 // ---- open ground left between the lots: small groves, now and then a retention pond
 for(let q=0,n=0;q<9000&&n<170;q++){const x=SR(st.x0,st.x1),y=SR(st.y0,st.y1);if(!inS(x,y)||!freeC(x,y,1.05))continue;n++;
  if(sr()<.14&&freeC(x,y,1.5)){B(CYL,x,y,1.5,1.0,.006,0,[.4,.56,.3],.002);B(CYL,x,y,1.2,.75,.008,0,[.14,.3,.4],.004);markC(x,y,1.2,2);continue;}
  const k=4+(sr()*6|0);for(let j=0;j<k;j++){const a=SR(0,6.283),rr=SR(0,.8),z=SR(.36,.56);TREES.push({x:x+Math.cos(a)*rr,y:y+Math.sin(a)*rr,w:z,dp:z,h:z*1.2,r:sr()*6,c:n01(mix([14,44,20],[30,66,26],sr())),did:id,y0:.04});}
  markC(x,y,1,2);}
 // ---- street lights
 for(const S of STREETS){const P=S.P;let k=0;for(let i=4;i<P.length-2;i+=14){const [ux,uy]=tan(P,i),sd=(k++%2)?1:-1,x=P[i][0]-uy*sd*(S.hw+.14),y=P[i][1]+ux*sd*(S.hw+.14);
   B(CYL,x,y,.02,.02,.4,0,[.3,.3,.32],0);LAMPS.push({x,y,h:.43,c:[1,.85,.6]});}}
 // ---- the street meshes: sidewalks, asphalt (with cul-de-sac bulbs), dashed centre lines on the collectors
 const SWp=[],SWi=[],ASp=[],ASi=[],CLp=[],CLi=[];
 const rib=(Ar,Ix,P,hw,yy)=>{const b0=Ar.length/3;P.forEach((q,k)=>{const [ux,uy]=tan(P,k);Ar.push(q[0]-uy*hw-MW/2,yy,q[1]+ux*hw-MH/2,q[0]+uy*hw-MW/2,yy,q[1]-ux*hw-MH/2);});
  for(let k=0;k<P.length-1;k++){const a=b0+k*2;Ix.push(a,a+2,a+1,a+1,a+2,a+3);}};
 const fan=(Ar,Ix,x,y,rr,yy)=>{const b0=Ar.length/3;Ar.push(x-MW/2,yy,y-MH/2);for(let k=0;k<=24;k++){const t=k/24*6.283;Ar.push(x+Math.cos(t)*rr-MW/2,yy,y+Math.sin(t)*rr-MH/2);}for(let k=0;k<24;k++)Ix.push(b0,b0+k+2,b0+k+1);}; // same facing as the ribbons (up)
 for(const S of STREETS){rib(SWp,SWi,S.P,S.hw+.11,.01);rib(ASp,ASi,S.P,S.hw,.016);if(S.kind==='col')for(let k=0;k+2<S.P.length;k+=3)rib(CLp,CLi,[S.P[k],S.P[k+1]],.012,.02);}
 for(const b of BULBS){fan(SWp,SWi,b.x,b.y,.66,.01);fan(ASp,ASi,b.x,b.y,.55,.016);}
 const mk=(Ar,Ix,col,off)=>{if(!Ar.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(Ar,3));
  const nr=new Float32Array(Ar.length);for(let i=1;i<nr.length;i+=3)nr[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setIndex(Ix);
  const m=new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:off,polygonOffsetUnits:off}),me=new THREE.Mesh(g,m);me.receiveShadow=true;scene.add(me);
  const c0=m.color.clone();VHOOKS.push(e=>m.color.copy(c0).multiplyScalar(.3+.7*e));};
 mk(SWp,SWi,0xbdbab2,-2);mk(ASp,ASi,0x4a4b50,-3);mk(CLp,CLi,0xd9b23c,-4);
}
