'use strict';
// ---------------- SELECTION / OVERLAY ----------------
const ENC=[ID.lr,ID.lv,ID.lp];
function centroidOf(ids){let n=0,sx=0,sy=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ids.forEach(i=>{const s=ST[i];n+=s.n;sx+=s.sx;sy+=s.sy;x0=Math.min(x0,s.x0);y0=Math.min(y0,s.y0);x1=Math.max(x1,s.x1);y1=Math.max(y1,s.y1);});
 return{x:sx/n,y:sy/n,r:clamp(Math.max(x1-x0,y1-y0)*1.9,30,250)};}
function drawOverlay(){const im=oc.createImageData(DW,DH),p=new Uint32Array(im.data.buffer),N=DW*DH;
 if(SEL.size){const first=[...SEL][0],c=hx(SEL.size>1&&!SEL.has(ID.lr)?GROUPS[D[first].g].col:D[first].col),on=new Uint8Array(D.length);SEL.forEach(i=>on[i]=1);
  const px=(r,g,b,a)=>(a<<24|b<<16|g<<8|r)>>>0,EDGE=px(255,255,255,235),FILL=px(c[0],c[1],c[2],40),DARK=px(2,2,8,150),NB=[-1,1,-DW,DW,-2,2,-2*DW,2*DW];
  for(let i=0;i<N;i++){if(!landH[i])continue;if(!on[dgrid[i]]){p[i]=DARK;continue;}
   let e=false;for(let k=0;k<8;k++){const j=i+NB[k];if(j<0||j>=N||!landH[j]||!on[dgrid[j]]){e=true;break;}}p[i]=e?EDGE:FILL;}}
 oc.putImageData(im,0,0);otex.needsUpdate=true;}
function flyTo(x,y,r,th,ph){fly={t:new THREE.Vector3(x-MW/2,0,y-MH/2),r,th,ph};}
function select(ids,o){o=o||{};SEL=new Set(ids);drawOverlay();CITYSEL.value.forEach((v,i,A)=>A[i]=!SEL.size||SEL.has(i)?1:0);sync();
 if(o.fly!==false&&ids.length){const c=centroidOf(ids);flyTo(c.x,c.y,c.r);}}
function sync(){
 legend.querySelectorAll('[data-id]').forEach(e=>e.classList.toggle('on',SEL.has(+e.dataset.id)));
 const encOn=ENC.every(i=>SEL.has(i));legend.querySelectorAll('[data-sel]').forEach(e=>e.classList.toggle('on',encOn));
 LABELS.forEach(L=>{const on=SEL.size&&L.ids.some(i=>SEL.has(i));L.el.classList.toggle('dim',!!SEL.size&&!on);L.el.classList.toggle('on',!!on&&(L.kind==='d'||L.kind==='enc'));});}
const selDistrict=id=>{select([id]);infoDistrict(id);};
const selGroup=g=>{select(D.map((d,i)=>d.g===g?i:-1).filter(i=>i>=0));infoGroup(g);};
const selEnc=()=>{select(ENC);infoEnc();};
function focusLM(lid){const l=LM.find(x=>x.id===lid),id=ID[l.d];select([id],{fly:false});infoDistrict(id);flyTo(l.x,l.y,26);
 const L=LABELS.find(x=>x.lm===lid);if(L){L.el.classList.remove('pulse');void L.el.offsetWidth;L.el.classList.add('pulse');}}
