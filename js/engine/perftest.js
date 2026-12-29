'use strict';
// ---------------- PERFORMANCE TEST: open the map with ?perf ----------------
// Orbits the city while switching parts off one by one, then lists how fast each combination ran. Meant for a screenshot from a phone or tablet.
if(new URLSearchParams(location.search).has('perf'))addEventListener('blissport-ready',async()=>{
 const wait=ms=>new Promise(r=>setTimeout(r,ms)),out=document.createElement('pre');
 out.style.cssText='position:absolute;z-index:40;left:8px;top:8px;margin:0;padding:12px;max-width:calc(100% - 16px);white-space:pre-wrap;background:#05040c;color:#fff;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;border-radius:10px';
 wrap.appendChild(out);const gl=renderer.getContext(),x=gl.getExtension('WEBGL_debug_renderer_info'),lines=[];
 const say=s=>{lines.push(s);out.textContent=lines.join('\n');};
 say('BLISSPORT TEST (about 40 seconds)');say((x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)));
 say(`screen ${innerWidth}×${innerHeight} @${devicePixelRatio}, auto level: ${Q.dev}`);say('');say('                fps  slow  cpu');
 const run=async(name,on,off)=>{if(on)on();await wait(700);const d=[];let cpu=0,last=0;const r0=render;render=()=>{const t=performance.now();r0();cpu+=performance.now()-t;};
  await new Promise(done=>{const t0=performance.now(),f=t=>{lastAct=performance.now();if(last)d.push(t-last);last=t;performance.now()-t0<2600?requestAnimationFrame(f):done();};requestAnimationFrame(f);});
  render=r0;if(off)off();d.sort((a,b)=>a-b);const at=q=>d[Math.min(d.length-1,Math.floor(d.length*q))]||0;
  say(name.padEnd(15)+(1000/at(.5)).toFixed(0).padStart(4)+(1000/at(.95)).toFixed(0).padStart(6)+(cpu/Math.max(1,d.length)).toFixed(1).padStart(6));};
 const level=l=>()=>{Q.mode=l;applyQuality(l);},hide=(f)=>[()=>{f(false);},()=>{f(true);}];
 await wait(5000);autoRot=true;
 for(const l of ['basic','low','medium'])await run(l,level(l));
 level('low')();
 await run('low, close up',()=>{radius=40;},()=>{radius=homeR();});
 await run('- glow',()=>{post.on=false;},()=>{post.on=true;});
 await run('- labels, menus',()=>{labelsEl.style.display='none';wrap.classList.add('clean');},()=>{labelsEl.style.display='';wrap.classList.remove('clean');});
 const vis=(test,m)=>v=>LOD.tiles.forEach(t=>{if(test(t))t.m.material.visible=v;});
 await run('- trees',...hide(vis(t=>t.forest)));
 await run('- small objects',...hide(vis(t=>!t.forest&&t.kind!=='body')));
 await run('- buildings',...hide(vis(t=>t.kind==='body')));
 await run('- ground',...hide(v=>{DN.ground.visible=v;}));
 await run('- water',...hide(v=>{water.material.visible=v;}));
 await run('half sharpness',()=>{renderer.setPixelRatio(.5);resize();},()=>applyQuality('low'));
 autoRot=false;const i=renderer.info.render;say('');say('Done! Please take a screenshot.');
});
