'use strict';
// ---------------- LABELS ----------------
function mkLabel(kind,cls,html,pos,ids,fn,extra){const e=document.createElement('div');e.className='lab '+cls;e.innerHTML=html;e.style.display='none';e.onclick=fn;labelsEl.appendChild(e);LABELS.push(Object.assign({kind,el:e,pos,ids,shown:false},extra||{}));}
function buildLabels(){const W3=(x,y,h)=>new THREE.Vector3(x-MW/2,h,y-MH/2),OVR={out:[14,30],fingers:[185,108]};
 D.forEach((d,i)=>{const s=ST[i],o=OVR[d.key],x=o?o[0]:s.sx/s.n,y=o?o[1]:s.sy/s.n;
  if(d.sub)mkLabel('sub','s',`<i style="background:${d.col};color:${d.col}"></i>${d.name}`,W3(x,y,d.lh),[i],()=>selDistrict(i));
  else mkLabel('d','d',`<span class="n" style="background:${d.col};box-shadow:0 0 10px ${d.col}">${d.num}</span><span>${d.name}</span>`,W3(x,y,d.lh),[i],()=>selDistrict(i));});
 const c=centroidOf(ENC);mkLabel('enc','d',`<span class="n" style="background:#6f95ff">8</span><span>Latin Enclaves</span>`,W3(c.x,c.y-2.4,9),ENC,selEnc);
 FINGERS.forEach(F=>{const [x,y]=qb(F.p,1),[tx,ty]=qbt(F.p,1),L=Math.hypot(tx,ty);mkLabel('q','q',F.name,W3(x+tx/L*1.9,y+ty/L*1.9,.6),[FNG],()=>selDistrict(FNG));});
 LM.forEach(l=>{const d=D[ID[l.d]],cc=l.former?'#9aa0b8':d.col;mkLabel('lm','lm',`<i style="background:${cc};color:${cc}"></i>${l.name}${l.former?' <em>(former)</em>':''}${l.note?` <em>(${l.note})</em>`:''}`,l.pos,[ID[l.d]],()=>focusLM(l.id),{lm:l.id});});}
const pv=new THREE.Vector3();
function updLabels(){for(const L of LABELS){let vis;
  if(L.kind==='d'||L.kind==='enc')vis=showLabels;else if(L.kind==='sub')vis=showLabels&&(radius<250||SEL.has(L.ids[0]));
  else if(L.kind==='q')vis=showLabels&&(radius<190||SEL.has(FNG));else vis=showLM&&(radius<170||SEL.has(L.ids[0]));
  if(vis){pv.copy(L.pos).project(camera);if(pv.z>1||Math.abs(pv.x)>1.15||Math.abs(pv.y)>1.15)vis=false;}
  if(!vis){if(L.shown){L.el.style.display='none';L.shown=false;}continue;}
  if(!L.shown){L.el.style.display='';L.shown=true;}
  L.el.style.transform=`translate(${(pv.x*.5+.5)*VW}px,${(-pv.y*.5+.5)*VH}px) translate(-50%,-50%)`;}}
