'use strict';
// ---------------- CONTROLS ----------------
const ptrs=new Map(),ray=new THREE.Raycaster(),ndc=new THREE.Vector2();let mode=null,moved=0,pinch0=0,mid0=null,hover=null,hoverDirty=false;
function updCam(){const sp=Math.sin(phi);camera.position.set(target.x+radius*sp*Math.sin(theta),radius*Math.cos(phi),target.z+radius*sp*Math.cos(theta));camera.lookAt(target);}
function pan(dx,dy){const k=radius*.0016,ct=Math.cos(theta),st=Math.sin(theta);target.x=clamp(target.x+(-dx*ct-dy*st)*k,-190,140);target.z=clamp(target.z+(dx*st-dy*ct)*k,-144,110);}
// hover: a cheap ground-plane hit + the district map; click (precise): also tests the buildings, so clicking a tower picks its own district
const GPL=new THREE.Plane(new THREE.Vector3(0,1,0),0),HP=new THREE.Vector3();
function pickAt(cx,cy,precise){const r=el.getBoundingClientRect();ndc.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera);
 let p=null,onB=false;if(precise){const h=ray.intersectObject(bodyM,false)[0];if(h){p=h.point;onB=true;}}
 if(!p){if(!ray.ray.intersectPlane(GPL,HP))return null;p=HP;}
 const mx=p.x+MW/2,my=p.z+MH/2;if(mx<0||my<0||mx>=MW||my>=MH)return null;
 if(!onB&&!landAt(mx,my))return null;const d=distAt(mx,my);return d>=0?d:null;}
el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});fly=null;tip.style.opacity=0;
 if(ptrs.size===1){moved=0;mode=(e.button===2||e.shiftKey||e.ctrlKey||e.metaKey)?'pan':'rot';el.style.cursor='grabbing';}
 else if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y);mid0={x:(a.x+b.x)/2,y:(a.y+b.y)/2};mode='pinch';}});
el.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);
 if(!p){if(e.pointerType==='mouse'){hover={x:e.clientX,y:e.clientY};hoverDirty=true;}return;}
 const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
 if(mode==='rot'){theta-=dx*.0055;phi=clamp(phi-dy*.0055,.12,1.38);}else if(mode==='pan')pan(dx,dy);
 else if(mode==='pinch'&&ptrs.size===2){const [a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};if(pinch0>0&&d>0)radius=clamp(radius*pinch0/d,18,RMAX);pinch0=d;pan(m.x-mid0.x,m.y-mid0.y);mid0=m;moved+=10;}});
function up(e){if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);
 if(!ptrs.size){if(mode!=='pinch'&&moved<6&&e.type==='pointerup'){const d=pickAt(e.clientX,e.clientY,true);if(d===null){select([]);infoDefault();}else selDistrict(d);}mode=null;el.style.cursor='grab';}
 else{mode='rot';moved=99;}}
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
el.addEventListener('pointerleave',()=>{tip.style.opacity=0;hover=null;});
el.addEventListener('contextmenu',e=>e.preventDefault());
// ---- navigation for trackpads, keyboards and on-screen buttons
const NAV={keys:new Set(),hold:null,tp:false,hinted:false};
const HINT_DEF=$('hint').textContent,HINT_TP='Trackpad mode: two-finger scroll to pan · pinch to zoom · ⌥/Alt + scroll to rotate & tilt · click-drag to orbit';
el.addEventListener('wheel',e=>{e.preventDefault();fly=null;
 if(e.ctrlKey){radius=clamp(radius*Math.exp(e.deltaY*.012),18,RMAX);return;}            // trackpad pinch (Chrome, Edge, Firefox)
 if(NAV.tp){if(e.altKey){theta-=e.deltaX*.004;phi=clamp(phi-e.deltaY*.004,.12,1.38);}else pan(-e.deltaX*.9,-e.deltaY*.9);return;}
 if(!NAV.hinted&&Math.abs(e.deltaX)>2){NAV.hinted=true;$('hint').textContent='Using a trackpad? Turn on TRACKPAD mode in the panel at the bottom right for two-finger panning.';}
 const dy=e.deltaMode===1?e.deltaY*33:e.deltaY;radius=clamp(radius*Math.exp(dy*.0011),18,RMAX);},{passive:false});
// Safari trackpad pinch / rotate gestures
let gS=1,gR=0;
el.addEventListener('gesturestart',e=>{e.preventDefault();gS=1;gR=0;fly=null;});
el.addEventListener('gesturechange',e=>{e.preventDefault();radius=clamp(radius*gS/e.scale,18,RMAX);gS=e.scale;theta-=(e.rotation-gR)*Math.PI/180;gR=e.rotation;});
el.addEventListener('gestureend',e=>e.preventDefault());
// continuous actions (keyboard + held buttons)
const ACT={up:(k=1)=>pan(0,4*k),down:(k=1)=>pan(0,-4*k),left:(k=1)=>pan(4*k,0),right:(k=1)=>pan(-4*k,0),zin:(k=1)=>radius=clamp(radius*.978**k,18,RMAX),zout:(k=1)=>radius=clamp(radius/.978**k,18,RMAX),
 rl:(k=1)=>theta+=.022*k,rr:(k=1)=>theta-=.022*k,tu:(k=1)=>phi=clamp(phi-.014*k,.12,1.38),td:(k=1)=>phi=clamp(phi+.014*k,.12,1.38)};
const KM={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right','+':'zin','=':'zin','-':'zout','_':'zout',q:'rl',e:'rr',r:'tu',f:'td'};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();if(!KM[k])return;NAV.keys.add(k);fly=null;if(k.startsWith('arrow'))e.preventDefault();});
addEventListener('keyup',e=>NAV.keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>NAV.keys.clear());
FRAMEHOOKS.push(()=>{NAV.keys.forEach(k=>ACT[KM[k]](FS));if(NAV.hold)ACT[NAV.hold](FS);});
const navEl=$('nav');
navEl.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-n]');if(!b)return;e.preventDefault();const n=b.dataset.n;
 if(n==='tp'){NAV.tp=!NAV.tp;b.classList.toggle('on',NAV.tp);$('hint').textContent=NAV.tp?HINT_TP:HINT_DEF;return;}
 fly=null;for(let i=0;i<6;i++)ACT[n]();NAV.hold=n;b.classList.add('hold');b.setPointerCapture(e.pointerId);});
const navRel=()=>{NAV.hold=null;navEl.querySelectorAll('.hold').forEach(b=>b.classList.remove('hold'));};
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>navEl.addEventListener(ev,navRel));
// ---- collapsible side panels & clean view
const tabL=$('tabL'),tabR=$('tabR');
function setPanel(side,open){wrap.classList.toggle(side==='L'?'noL':'noR',!open);
 if(side==='L'){tabL.textContent=open?'‹':'☰ Districts ›';tabL.title=open?'Hide districts panel':'Show districts panel';}
 else{tabR.textContent=open?'›':'‹ ⓘ Info';tabR.title=open?'Hide info panel':'Show info panel';tabR.classList.remove('ping');}}
tabL.onclick=()=>setPanel('L',wrap.classList.contains('noL'));
tabR.onclick=()=>setPanel('R',wrap.classList.contains('noR'));
new MutationObserver(()=>{if(wrap.classList.contains('noR')){tabR.classList.remove('ping');void tabR.offsetWidth;tabR.classList.add('ping');}}).observe(info,{childList:true});
function setClean(on){wrap.classList.toggle('clean',on);if(on)tip.style.opacity=0;}
$('showUI').onclick=()=>setClean(false);
$('toolbar').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.act==='ui')setClean(true);});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();
 if(k==='h')setClean(!wrap.classList.contains('clean'));else if(k==='escape'&&wrap.classList.contains('clean'))setClean(false);});
addEventListener('keydown',e=>{if(e.key==='Escape'){select([]);infoDefault();}});
function doHover(){const d=pickAt(hover.x,hover.y);if(d===null){tip.style.opacity=0;el.style.cursor='grab';return;}const g=GROUPS[D[d].g];
 tip.innerHTML=`<b>${D[d].sub?D[d].short:D[d].num} · ${D[d].name}</b><span style="color:${g.col}">${g.name}</span>`;tip.style.transform=`translate(${hover.x+16}px,${hover.y+16}px)`;tip.style.opacity=1;el.style.cursor='pointer';}
const homeR=()=>VW/VH<1?370:236;
$('toolbar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.act;
 if(a==='reset')flyTo(116,104,homeR(),Math.round(theta/(2*Math.PI))*2*Math.PI,.92);
 else if(a==='rotate'){autoRot=!autoRot;b.classList.toggle('on',autoRot);}
 else if(a==='glow'){post.on=post.want=!post.on;b.classList.toggle('on',post.on);}
 else if(a==='beams'){post.beams=post.beams===false;b.classList.toggle('on',post.beams);SPOTS.forEach(s=>{if(!s.lh)s.p.visible=post.beams&&DN.day<.5;});}
 else if(a==='labels'){showLabels=!showLabels;b.classList.toggle('on',showLabels);}
 else if(a==='lm'){showLM=!showLM;b.classList.toggle('on',showLM);}});
function resize(){VW=wrap.clientWidth;VH=wrap.clientHeight;renderer.setSize(VW,VH);camera.aspect=VW/VH;camera.updateProjectionMatrix();sizePost();}
addEventListener('resize',resize);
