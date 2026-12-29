'use strict';
// ---------------- QUALITY SETTINGS (Auto / Basic / Low / Medium / High) ----------------
// Auto picks a level from the device and steps down if the map can't keep up. ?quality=basic|low|medium|high|auto in the URL forces a mode.
// pr: sharpness, refl: 'all' | 'city' (without the forest) | false, forest: share of the wild trees drawn, lod: skip objects smaller than this many pixels, near: distance within which trees and columns keep their full shape,
// cap: draw less often while nothing moves, min: Auto steps down below this many fps
const QL={basic:{pr:.75,bloom:false,refl:false,shadow:0,flakes:5000,mist:false,forest:.5,lod:2,near:0,cap:true,min:0},
 low:{pr:1,bloom:true,glow:[4,8,16],refl:false,shadow:0,flakes:5000,mist:false,forest:.65,lod:1.3,near:30,cap:true,min:24},
 medium:{pr:1.25,bloom:true,refl:'city',shadow:2048,flakes:12000,mist:true,forest:1,lod:.8,near:70,min:24},
 high:{pr:1.75,bloom:true,refl:'all',shadow:4096,flakes:26000,mist:true,forest:1,lod:.5,near:140,min:28}};
const LV=['basic','low','medium','high'];
const Q=(()=>{const tablet=/iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,touch=tablet||matchMedia('(pointer:coarse)').matches,
  phone=touch&&Math.min(screen.width,screen.height)<=600,mem=navigator.deviceMemory||8;
 const dev=phone?'low':touch||mem<=4?'medium':'high',p=(new URLSearchParams(location.search).get('quality')||'').toLowerCase();
 return{mode:LV.includes(p)?p:'auto',dev,cur:null,q:QL[dev],acc:0,dts:[],last:performance.now(),since:0};})();
// toolbar button + small-screen toolbar styling
const qBtn=document.createElement('button');qBtn.dataset.act='quality';qBtn.title='Graphics quality (click to change)';$('toolbar').appendChild(qBtn);
{const st=document.createElement('style');st.textContent='@media (max-width:760px){#toolbar{left:10px;right:10px;transform:none;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}#toolbar::-webkit-scrollbar{display:none}#toolbar button{flex:none}}';document.head.appendChild(st);}
// water reflections can be switched off: the sea then shows its own colour without the mirror pass
const _renderRefl=renderRefl,BLACK=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1,THREE.RGBAFormat);BLACK.needsUpdate=true;
renderRefl=function(t){if(!water)return;const u=water.material.uniforms;if(Q.q.refl){if(REFL.rt)u.tR.value=REFL.rt.texture;_renderRefl(t);}else{u.t.value=t;u.tR.value=BLACK;}};
function applyQuality(level){const q=Object.assign({},QL[level]);q.shadow=Math.min(q.shadow,renderer.capabilities.maxTextureSize);Q.cur=level;Q.q=q;LOQ.value=q.cap?1:0;post.div=q.glow||[2,4,8];
 Q.since=Q.acc=0;Q.dts=[];
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,q.pr));resize();
 post.on=q.bloom&&post.want;document.querySelector('#toolbar [data-act="glow"]').classList.toggle('on',post.on);
 const sh=q.shadow>0;
 if(sh!==renderer.shadowMap.enabled){renderer.shadowMap.enabled=sh;scene.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true);});DN.applied=false;}
 if(sh&&moon.shadow.mapSize.x!==q.shadow){moon.shadow.mapSize.set(q.shadow,q.shadow);if(moon.shadow.map){moon.shadow.map.dispose();moon.shadow.map=null;}}
 renderer.shadowMap.needsUpdate=true;
 qBtn.textContent='⚙ '+(Q.mode==='auto'?'Auto · '+level[0].toUpperCase()+level.slice(1):level[0].toUpperCase()+level.slice(1));}
qBtn.addEventListener('click',()=>{const order=['auto',...LV];Q.mode=order[(order.indexOf(Q.mode)+1)%order.length];applyQuality(Q.mode==='auto'?Q.dev:Q.mode);});
// per-frame: snowflake count, Greenway mist, and the Auto frame-rate watchdog
FRAMEHOOKS.push(()=>{
 if(SNW.pts)SNW.pts.geometry.setDrawRange(0,Q.q.flakes);
 if(Q.mist===undefined){const g=scene.children.find(o=>o.isGroup&&o.children.some(c=>c.isPoints&&c.material.size===.32));Q.mist=g?g.children.filter(c=>c.isMesh):[];}
 for(const m of Q.mist)m.visible=Q.q.mist;
 // watchdog: after a settling-in period, take the median of 4 s of frames (so one-off hitches don't count); capped levels only count while something moves (they idle on purpose)
 const now=performance.now(),dt=now-Q.last;Q.last=now;if(Q.mode!=='auto'||document.hidden||dt>2000)return;
 if(!Q.since)Q.since=now;if(now-Q.since<5000||(Q.q.cap&&!busy))return;Q.acc+=dt;Q.dts.push(dt);
 if(Q.acc>4000){const fps=1000/Q.dts.sort((a,b)=>a-b)[Q.dts.length>>1],i=LV.indexOf(Q.cur);Q.acc=0;Q.dts=[];if(fps<Q.q.min&&i>0)applyQuality(LV[i-1]);}});
applyQuality(Q.mode==='auto'?Q.dev:Q.mode);

resize();
