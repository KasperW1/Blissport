'use strict';
const clock=new THREE.Clock();let frame=0,FS=1,lastR=0,lastAct=performance.now();
// FS = time since the last draw in 60ths of a second, so motion runs at the same speed on every screen.
// Low and Basic: ~30 fps, ~15 fps when nothing is moving, to save battery
let busy=true;
['pointerdown','pointermove','wheel','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{lastAct=performance.now();},{passive:true}));
function loop(now){requestAnimationFrame(loop);now=now||performance.now();
 busy=now-lastAct<3000||fly||autoRot||ptrs.size||NAV.keys.size||NAV.hold||DN.day!==DN.target||SNW.v!==SNW.target;
 if(Q.q.cap&&now-lastR<(busy?33:66)-3)return;
 FS=lastR?clamp((now-lastR)/16.667,.1,6):1;
 lastR=now;frame++;const t=clock.getElapsedTime();
 if(autoRot&&!ptrs.size)theta+=.0016*FS;
 if(fly){const k=1-Math.pow(.925,FS);target.lerp(fly.t,k);radius+=(fly.r-radius)*k;if(fly.th!=null){theta+=(fly.th-theta)*k;phi+=(fly.ph-phi)*k;}
  if(target.distanceTo(fly.t)<.03&&Math.abs(radius-fly.r)<.05)fly=null;}
 SPOTS.forEach(s=>s.p.rotation.y=t*s.s+s.o);
 if(beacMat)beacMat.opacity=.15+.85*Math.pow(.5+.5*Math.sin(t*2.6),8);
 updCam();if(hover&&hoverDirty&&frame%3===0&&!ptrs.size){hoverDirty=false;doHover();}
 render();updLabels();needle.style.transform=`rotate(${theta}rad)`;}
