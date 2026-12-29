'use strict';
// ---------------- DAY / NIGHT ----------------
const DN={day:0,target:0,ready:false,applied:false,gU:{value:0},sU:{value:0}};
function buildDayTexture(){if(BAKED.day)return BAKED.day;
 const cv=document.createElement('canvas');cv.width=PW;cv.height=PH;const c=cv.getContext('2d');
 const img=c.createImageData(PW,PH),P=img.data,CON=[214,212,206];
 const DD=D.map(d=>{const col=hx(d.col),[s,a,sw]=d.st;return{ca:Math.cos(a),sa:Math.sin(a),s,swr:sw/s,fill:mix(col,CON,.8),
  street:d.key==='greenway'?[150,160,140]:d.key==='out'?[150,138,112]:d.g==='DEAD'?[96,92,88]:[86,90,100],b1:mix(col,[60,60,70],.25),b2:mix(hx(GROUPS[d.g].col),[30,30,40],.35)};});
 const FP=[[118,150,82],[140,160,90],[170,160,100],[104,140,96],[150,170,104],[128,136,80]],GRN=ID.greenway;
 const L=(x,y)=>x>=0&&y>=0&&x<PW&&y<PH&&land[y*PW+x]===1;
 for(let y=0;y<PH;y++){const my=(y+.5)/S,row=(y>>1)*DW;
  for(let x=0;x<PW;x++){const i=y*PW+x,o=i*4,mx=(x+.5)/S;let col;
   if(!land[i]){const sh=(L(x-1,y)||L(x+1,y)||L(x,y-1)||L(x,y+1))?2:(L(x-6,y)||L(x+6,y)||L(x,y-6)||L(x,y+6))?1:0;col=sh===2?[200,190,160]:sh===1?[70,140,170]:[40,96,140];}
   else{const ci=row+(x>>1),d=dgrid[ci],q=DD[d];
    if(bdr[ci])col=bdr[ci]===2?q.b2:q.b1;
    else{const u=mx*q.ca+my*q.sa,v=-mx*q.sa+my*q.ca,fu=u/q.s,fv=v/q.s,iu=Math.floor(fu),iv=Math.floor(fv);
     if(d===OUT){const fx=Math.floor(mx/5.3+vnoise(mx*.1,my*.1)),fy=Math.floor(my/4.1),hh=hash(fx+99,fy+7),b=FP[(hh*FP.length)|0],sv=(mx*.7+my*.7*(hh>.5?1:-1))*2.6,k=(sv-Math.floor(sv))<.3?1.08:1;col=[b[0]*k,b[1]*k,b[2]*k];}
     else if(d===NICK){col=mix([92,138,70],[112,150,78],vnoise(mx*1.4,my*1.4));}
     else if(d===GRN){col=mix([70,140,70],[110,180,96],vnoise(mx*2.4,my*2.4));}
     else{const k=.9+hash(iu+d*977,iv+d*131)*.2;col=[q.fill[0]*k,q.fill[1]*k,q.fill[2]*k];}}}
   P[o]=col[0];P[o+1]=col[1];P[o+2]=col[2];P[o+3]=255;}}
 c.putImageData(img,0,0);
 const circ=(x,y,r,f,s)=>{c.beginPath();c.arc(x*S,y*S,r*S,0,7);c.fillStyle=f;c.fill();c.lineWidth=2.5;c.strokeStyle=s;c.stroke();};
 circ(...LMXY('syndicate'),2.7,'#cfd6dc','#8fa3b0');circ(...LMXY('velvets'),2.8,'#e0c9d4','#b07a95');circ(...LMXY('unveiling'),2,'#9a8a7c','#7a6a5c');
 c.save();c.translate(AP(-.41,-1.55)[0]*S,AP(-.41,-1.55)[1]*S);c.rotate(-.26);c.fillStyle='#4a4e58';c.fillRect(-5*S,-.55*S,10*S,1.1*S);c.fillStyle='#6a6e78';c.fillRect(-1.7*S,.55*S,3.4*S,1.7*S);
 c.fillStyle='#f4f4f4';for(let k=-4.4;k<4.4;k+=.9)c.fillRect(k*S,-.03*S,.4*S,.06*S);c.restore();
 c.strokeStyle='#c76a92';c.lineWidth=.42*S;c.lineCap='round';c.beginPath();c.moveTo(BHS[0][0]*S,BHS[0][1]*S);c.lineTo(BHS[1][0]*S,BHS[1][1]*S);c.stroke();
 return cv;}
const WATER_FS2=`uniform sampler2D tR,tM;uniform float t,uDay;uniform vec3 uFogC;uniform float uFogN,uFogF;varying vec4 vR;varying vec2 vUv;varying vec3 vW;varying float vFD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec4 m=texture2D(tM,vUv);float a=1.-smoothstep(.35,.65,m.r);if(a<.01)discard;
 vec2 p=vW.xz;vec2 d=vec2(n(p*.8+vec2(t*.3,t*.17)),n(p*.8-vec2(t*.21,t*.33)))-.5;d+=.5*(vec2(n(p*2.6+t*.55),n(p*2.3-t*.47))-.5);
 vec4 q=vR;q.x+=d.x*.025*q.w;q.y+=d.y*.07*q.w;vec3 r=texture2DProj(tR,q).rgb;
 float sh=m.g;vec3 v=normalize(cameraPosition-vW);float fr=.35+.65*pow(1.-clamp(v.y,0.,1.),3.);
 vec3 base=mix(mix(vec3(.008,.018,.045),vec3(.02,.05,.1),sh),mix(vec3(.03,.15,.26),vec3(.09,.3,.4),sh),uDay);
 vec3 c=base+r*fr*mix(1.05,.6,uDay);
 c+=mix(vec3(.2,.4,.6),vec3(.8,.88,.92),uDay)*smoothstep(.8,1.,sh)*(.3+.7*n(p*5.+t*.8))*mix(.35,.55,uDay);
 c+=mix(vec3(.55,.65,1.),vec3(1.,.97,.9),uDay)*pow(n(p*7.+vec2(t*.9,-t*.7)),22.)*mix(1.4,2.4,uDay);
 c=mix(c,uFogC,smoothstep(uFogN,uFogF,vFD));gl_FragColor=vec4(c,a);}`;
function initDN(){DN.ready=true;
 // sky with a day gradient blended in
 const sky=scene.children.find(o=>o.isMesh&&o.material.isShaderMaterial&&o.material.side===THREE.BackSide);
 sky.material=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{uDay:DN.sU},
  vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uDay;varying vec3 vP;void main(){float h=vP.y;vec3 n=mix(vec3(.21,.06,.2),vec3(.05,.03,.11),smoothstep(-.04,.2,h));n=mix(n,vec3(.006,.007,.025),smoothstep(.2,.75,h));vec3 d=mix(vec3(.86,.9,.95),vec3(.55,.74,.95),smoothstep(-.02,.25,h));d=mix(d,vec3(.22,.46,.86),smoothstep(.25,.85,h));gl_FragColor=vec4(mix(n,d,uDay),1.);}'});
 // ground: blend night texture with a daytime map
 const dayTex=new THREE.CanvasTexture(buildDayTexture());dayTex.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const gm=slab.material[2];DN.ground=gm;
 gm.onBeforeCompile=s=>{s.uniforms.uDay=DN.gU;s.uniforms.tDay={value:dayTex};
  s.fragmentShader='uniform float uDay;uniform sampler2D tDay;\n'+s.fragmentShader.replace('#include <map_fragment>','vec2 uc=clamp(vUv,0.,1.);vec4 tn=texture2D(map,uc),td=texture2D(tDay,uc)*.62;'+
  // outskirts (and the land beyond the old map edge): natural forest floor instead of farm fields
  '{vec4 dq=texture2D(tDist,uc);float oob=float(vUv.x<0.||vUv.x>1.||vUv.y<0.||vUv.y>1.);'+
  'float isO=max(oob,(1.-step(.5,abs(floor(dq.r*255.+.5)-'+OUT+'.)))*(1.-step(.5,dq.g)));'+
  'if(isO>.5){vec2 q=vec2(vUv.x*240.,(1.-vUv.y)*180.);float n=vn(q*.35)*.6+vn(q*1.7)*.4,m=vn(q*.08+7.);'+
  'vec3 fl=mix(vec3(.18,.27,.14),vec3(.32,.33,.19),n);fl=mix(fl,vec3(.34,.29,.2),smoothstep(.6,.85,m)*.6);'+
  'tn=vec4(fl*.06,1.);td=vec4(fl*.62,1.);}'+
  // Saint-Nicholas-Of-Myra: mown lawns (its streets are meshes on top)
  'float isN=(1.-step(.5,abs(floor(dq.r*255.+.5)-'+NICK+'.)))*(1.-step(.5,dq.g));'+
  'if(isN>.5){vec2 q=vec2(vUv.x*240.,(1.-vUv.y)*180.);float n=vn(q*.9)*.5+vn(q*3.1)*.5,m=vn(q*.12+3.);'+
  'vec3 lw=mix(vec3(.31,.47,.2),vec3(.39,.53,.23),n);lw=mix(lw,vec3(.45,.48,.27),smoothstep(.65,.9,m)*.45);'+
  'tn=vec4(lw*.05,1.);td=vec4(lw*.62,1.);}}'+
  'diffuseColor*=mix(tn,td,uDay);');streetShader(s);};
 gm.extensions={derivatives:true};
 gm.needsUpdate=true;
 water.material.fragmentShader=WATER_FS2;water.material.uniforms.uDay={value:0};water.material.needsUpdate=true;
 DN.hemi=scene.children.find(o=>o.isHemisphereLight);DN.pl=scene.children.filter(o=>o.isPointLight).map(l=>[l,l.intensity]);
 DN.stars=scene.children.find(o=>o.isPoints&&o.material.sizeAttenuation===false);
 DN.lamps=scene.children.find(o=>o.isPoints&&o.material!==beacMat&&o.material.sizeAttenuation!==false);
 DN.add=scene.children.filter(o=>o.isMesh&&o.material&&o.material.blending===THREE.AdditiveBlending).map(m=>[m,m.material.opacity]);
 const C=(h)=>new THREE.Color(h);Object.assign(DN,{fogN:C(0x200c2c),fogD:C(0xc6d8ea),hN:[C(0x4a5cff),C(0x1a0c24)],hD:[C(0xdbe8ff),C(0x8a7a66)],mN:C(0x9db0ff),mD:C(0xfff1dc)});
 // per-instance daytime colours (lighter, weathered versions of the night palette)
 const P=new Map([[BODY,[2.2,.55]],[PROP,[2.2,.45]],[ROOF,[2.6,.35]],[CYL,[2,.4]],[TREES,[2.3,0]],[HIPE,[2.6,.35]]]),grey=[.74,.73,.72];
 paintCity();
 P.forEach((k,L)=>L.forEach(b=>{b.cn=(b.pn||b.c).slice();const s=b.cn.map(v=>Math.min(1,v*k[0]));b.cd=b.pal?b.pal.slice():mix(s,grey,k[1]);}));
 DIMS.forEach(([m,dim])=>cityColours(m,dim));
 $('toolbar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.act!=='day')return;
  DN.target=DN.target?0:1;b.textContent=DN.target?'☾ Night':'☀ Day';});}
function applyDay(d){const e=d*d*(3-2*d),L=(a,b)=>a+(b-a)*e;
 DN.sU.value=e;DN.gU.value=e;water.material.uniforms.uDay.value=e;DN.ground.emissiveIntensity=1-e;
 scene.fog.color.copy(DN.fogN).lerp(DN.fogD,e);scene.fog.near=L(420,520);scene.fog.far=L(880,1440);
 DN.hemi.color.copy(DN.hN[0]).lerp(DN.hD[0],e);DN.hemi.groundColor.copy(DN.hN[1]).lerp(DN.hD[1],e);DN.hemi.intensity=L(.34,.62);
 moon.color.copy(DN.mN).lerp(DN.mD,e);moon.intensity=L(.5,1);moon.position.set(L(120,-110)+SHC[0],L(220,190),L(-90,100)+SHC[1]);if(frame%3===0||d===0||d===1)renderer.shadowMap.needsUpdate=true; // during the fade every third frame is plenty
 DN.pl.forEach(([l,i])=>l.intensity=i*L(1,.06));
 DN.stars.material.opacity=.7*(1-e);DN.lamps.material.opacity=1-e;
 DN.add.forEach(([m,o])=>m.material.opacity=o*(m.position.y<.2?1-e:L(1,.4)));
 SPOTS.forEach(s=>s.p.visible=e<.5&&(s.lh||post.beams!==false));
 const ws=bodyM.material.userData.shader;if(ws)ws.uniforms.uWin.value=1.3*L(1,.1);
 post.bright.uniforms.th.value=L(.6,.95);VHOOKS.forEach(f=>f(e));DIMS[4][0].material.color.setScalar(L(1,.8));
 document.querySelector('#title .eyebrow').textContent=e>.5?'CITY ATLAS · BY DAY':'CITY ATLAS · AFTER DARK';
 document.querySelector('#title .sub').textContent=e>.5?'Interactive 3D day map':'Interactive 3D night map';}
function dayStep(){if(!DN.ready)initDN();
 if(DN.applied&&DN.day===DN.target)return;
 DN.day+=clamp(DN.target-DN.day,-.022*FS,.022*FS);DN.applied=true;applyDay(DN.day);}
