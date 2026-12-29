'use strict';
// ---------------- MAP DATA (land, districts) ----------------
let land,dgrid,landH,bdr,ADJ,ST;
const landAt=(mx,my)=>{const x=Math.floor(mx*S),y=Math.floor(my*S);return x>=0&&y>=0&&x<PW&&y<PH&&land[y*PW+x]===1;};
const distAt=(mx,my)=>{const x=Math.floor(mx*DS),y=Math.floor(my*DS);return(x>=0&&y>=0&&x<DW&&y<DH)?dgrid[y*DW+x]:-1;};
function noisy(P){const out=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(L)),nx=-dy/L,ny=dx/L;
 for(let k=0;k<n;k++){const t=k/n,x=a[0]+dx*t,y=a[1]+dy*t,o=(fbm(x*.11+3,y*.11+9)-.5)*4.8+(vnoise(x*.65,y*.65)-.5)*1.4;out.push([x+nx*o,y+ny*o]);}}
 out.push(P[P.length-1]);return out;}
// district tweaks on top of the classifier: land of district 'from' within r (± a little noise) of the box x0..x1 × y0..y1 becomes district 'to'
const DEXP=[{to:'lv',from:'canals',x0:123,y0:86.7,x1:131,y1:90.5,r:2}]; // Little Venice round the Villa de Venere
function expandDistricts(){for(const E of DEXP){const to=ID[E.to],from=ID[E.from],m=E.r+1;
 for(let gy=Math.max(0,Math.floor((E.y0-m)*DS));gy<Math.min(DH,Math.ceil((E.y1+m)*DS));gy++)for(let gx=Math.max(0,Math.floor((E.x0-m)*DS));gx<Math.min(DW,Math.ceil((E.x1+m)*DS));gx++){
  const i=gy*DW+gx,x=(gx+.5)/DS,y=(gy+.5)/DS;if(dgrid[i]!==from||!landH[i])continue;
  if(Math.hypot(Math.max(E.x0-x,0,x-E.x1),Math.max(E.y0-y,0,y-E.y1))<E.r+(fbm(x*.6+3,y*.6+7)-.5)*1.2)dgrid[i]=to;}}}
function buildMaps(){
 // pre-built land mask + district map (see PRE-BUILT ASSETS below); otherwise everything is drawn and classified live
 if(BAKED.land){land=BAKED.land;dgrid=BAKED.dist;landH=new Uint8Array(DW*DH);for(let gy=0;gy<DH;gy++)for(let gx=0;gx<DW;gx++)landH[gy*DW+gx]=land[(gy*2+1)*PW+gx*2+1];}else{
 const mc=document.createElement('canvas');mc.width=PW;mc.height=PH;const m=mc.getContext('2d');
 m.fillStyle='#000';m.fillRect(0,0,PW,PH);m.fillStyle='#fff';
 m.beginPath();m.moveTo(-2*S,-2*S);for(const p of noisy(COAST))m.lineTo(p[0]*S,p[1]*S);m.lineTo(-2*S,(MH+3)*S);m.closePath();m.fill();
 FINGERS.forEach((F,fi)=>{for(let t=0;t<=1.0001;t+=.008){const [x,y]=qb(F.p,t),r=(F.r[0]+(F.r[1]-F.r[0])*t)*(1+(vnoise(x*.45+fi*7,y*.45)-.5)*.42);m.beginPath();m.arc(x*S,y*S,r*S,0,7);m.fill();}});
 ISLETS.forEach(i=>{m.beginPath();m.arc(i[0]*S,i[1]*S,i[2]*S,0,7);m.fill();});
 m.strokeStyle='#000';m.lineWidth=1.05*S;m.lineCap='round';m.lineJoin='round';
 CANALS.forEach(C=>{m.beginPath();C.forEach((p,i)=>i?m.lineTo(p[0]*S,p[1]*S):m.moveTo(p[0]*S,p[1]*S));m.stroke();});
 m.lineWidth=.55*S;RII.forEach(C=>{m.beginPath();C.forEach((p,i)=>i?m.lineTo(p[0]*S,p[1]*S):m.moveTo(p[0]*S,p[1]*S));m.stroke();}); // Little Venice's narrow side canals
 const md=m.getImageData(0,0,PW,PH).data;land=new Uint8Array(PW*PH);for(let i=0;i<PW*PH;i++)land[i]=md[i*4]>127?1:0;
 dgrid=new Int8Array(DW*DH);landH=new Uint8Array(DW*DH);
 for(let gy=0;gy<DH;gy++)for(let gx=0;gx<DW;gx++){const i=gy*DW+gx;dgrid[i]=classify((gx+.5)/DS,(gy+.5)/DS);landH[i]=land[(gy*2+1)*PW+gx*2+1];}}
 expandDistricts();
 bdr=new Uint8Array(DW*DH);ADJ=D.map(()=>new Set());ST=D.map(()=>({n:0,sx:0,sy:0,x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}));
 for(let gy=0;gy<DH;gy++)for(let gx=0;gx<DW;gx++){const i=gy*DW+gx;if(!landH[i])continue;const d=dgrid[i],s=ST[d],x=(gx+.5)/DS,y=(gy+.5)/DS;
  s.n++;s.sx+=x;s.sy+=y;if(x<s.x0)s.x0=x;if(x>s.x1)s.x1=x;if(y<s.y0)s.y0=y;if(y>s.y1)s.y1=y;
  const chk=j=>{if(landH[j]&&dgrid[j]!==d){const e=dgrid[j];ADJ[d].add(e);ADJ[e].add(d);if(D[d].g!==D[e].g){bdr[i]=2;bdr[j]=2;}else if(!bdr[i])bdr[i]=1;}};
  if(gx<DW-1)chk(i+1);if(gy<DH-1)chk(i+DW);}
}
