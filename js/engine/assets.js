'use strict';
// ---------------- PRE-BUILT ASSETS ----------------
// The ground layer (land mask, district map, night & day ground textures) can be loaded from files in assets/ instead of being generated.
// File names carry a fingerprint of everything that shapes them; if the layout code or data changes, the fingerprint changes,
// old files are simply ignored and the map generates everything live until new files are baked.
// To (re)bake: open the map with ?bake in the address — it builds live, then downloads the 4 files to upload into assets/.
const BAKED={};
function layoutFP(){const src=[classify,nickAt,expandDistricts,noisy,buildMaps,buildTexture,buildDayTexture,fbm,vnoise,hash,hx,mix].map(f=>f.toString().replace(/\r/g,'')).join('|')+
  JSON.stringify([S,DS,D.map(d=>[d.key,d.seeds,d.w,d.st,d.col,d.g]),Object.values(GROUPS).map(g=>g.col),COAST,PIER,FINGERS,ISLETS,CANALS,RII,BHS,DEXP,NICK_EDGE,['syndicate','velvets','unveiling','airport'].map(LMXY)]);
 let h=2166136261;for(let i=0;i<src.length;i++){h^=src.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
const ASSET=(n,fp)=>'assets/'+n+'-'+fp+(n.startsWith('ground')?'.jpg':'.png');
function loadBaked(fp){const L=n=>new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=ASSET(n,fp);});
 return Promise.all(['land','districts','ground-night','ground-day'].map(L)).then(([la,di,gn,gd])=>{
  if(!la||!di||!gn||!gd||la.width!==PW||la.height!==PH||di.width!==DW||di.height!==DH)return;
  const px=im=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);return g.getImageData(0,0,c.width,c.height).data;};
  // opened straight from disk (file://), the browser won't let the page read pixels of local images: generate live instead
  let a,b;try{a=px(la);b=px(di);}catch(e){console.info('Blissport: pre-built assets could not be read here (page opened as a local file?) — ground generated live. Serve the folder over http to use them.');return;}
  BAKED.land=new Uint8Array(PW*PH);for(let i=0;i<PW*PH;i++)BAKED.land[i]=a[i*4]>127?1:0;
  BAKED.dist=new Int8Array(DW*DH);for(let i=0;i<DW*DH;i++)BAKED.dist[i]=Math.round(b[i*4]/12); // ids stored ×12 so small colour shifts can't change them
  BAKED.night=gn;BAKED.day=gd;});}
function bakeAssets(fp){
 const dl=(cv,n,type,q)=>new Promise(res=>cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=ASSET(n,fp).slice(7);document.body.appendChild(a);a.click();a.remove();setTimeout(res,600);},type,q));
 const img=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h);for(let i=0;i<w*h;i++){const v=f(i);im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255;}g.putImageData(im,0,0);return c;};
 return dl(img(PW,PH,i=>land[i]?255:0),'land','image/png')
  .then(()=>dl(img(DW,DH,i=>dgrid[i]*12),'districts','image/png'))
  .then(()=>dl(buildTexture(),'ground-night','image/jpeg',.9))
  .then(()=>dl(buildDayTexture(),'ground-day','image/jpeg',.9));}
