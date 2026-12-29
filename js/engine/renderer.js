'use strict';
// ---------------- RENDERER / NIGHT SCENE ----------------
const $=s=>document.getElementById(s);
const wrap=$('wrap'),labelsEl=$('labels'),info=$('info'),legend=$('legend'),tip=$('tip'),needle=$('needle');
const renderer=new THREE.WebGLRenderer({antialias:!matchMedia('(pointer:coarse)').matches,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));renderer.setClearColor(0x05040c);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
wrap.insertBefore(renderer.domElement,wrap.firstChild);
const el=renderer.domElement;
el.addEventListener('webglcontextlost',()=>mapFailed('The map was paused','Your device needed the memory for something else. Try again to reopen Blissport.'));
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x200c2c,420,880);
const camera=new THREE.PerspectiveCamera(42,1,.5,3000);
scene.add(new THREE.HemisphereLight(0x4a5cff,0x1a0c24,.34));
const moon=new THREE.DirectionalLight(0x9db0ff,.5);const SHC=[-30,-22]; // shadow centre: middle of the map plus the hills past its west and north edges (moving the target with the moon keeps the light direction)
moon.position.set(120+SHC[0],220,-90+SHC[1]);moon.target.position.set(SHC[0],0,SHC[1]);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);
Object.assign(moon.shadow.camera,{left:-190,right:190,top:190,bottom:-190,near:10,far:700});moon.shadow.bias=-.0006;moon.shadow.camera.updateProjectionMatrix();scene.add(moon,moon.target);
// district light spill: x,y,height,color,intensity,distance
[[104,132,14,0xff3da5,2.3,96],[110,107,6,0x39e07a,1.6,44],[58,92,18,0x3de0ff,1.2,72],[70,67,10,0x7fe0ff,.8,48],[180,112,8,0xffae3d,1.3,60],[132,156,8,0xff6fd0,1.3,60],[76,144,8,0xb54dff,1,60],[40,144,6,0xff7a2e,.5,52]]
 .forEach(p=>{const l=new THREE.PointLight(p[3],p[4],p[5]);l.position.set(p[0]-MW/2,p[2],p[1]-MH/2);scene.add(l);});
// sky dome + stars
scene.add(new THREE.Mesh(new THREE.SphereGeometry(900,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 vP;void main(){float h=vP.y;vec3 c=mix(vec3(.21,.06,.2),vec3(.05,.03,.11),smoothstep(-.04,.2,h));c=mix(c,vec3(.006,.007,.025),smoothstep(.2,.75,h));gl_FragColor=vec4(c,1.);}'})));
{const n=1400,p=new Float32Array(n*3);for(let i=0;i<n;i++){const u=rand()*6.283,v=.1+rand()*.9,cv=Math.sqrt(1-v*v);p.set([Math.cos(u)*cv*850,v*850,Math.sin(u)*cv*850],i*3);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xcfd8ff,size:1.4,sizeAttenuation:false,transparent:true,opacity:.7,fog:false,depthWrite:false})));}

// ---------------- BLOOM POST-PROCESS ----------------
const post={on:true,want:true,L:[],div:[2,4,8]}; // div: glow buffer sizes, as fractions of the screen
(()=>{const V='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const mk=(f,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:V,fragmentShader:f,depthTest:false,depthWrite:false});
 post.bright=mk('uniform sampler2D t;uniform float th;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th+.25,l),1.);}',{t:{value:null},th:{value:.6}});
 post.blur=mk('uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227027;vec2 a=d*1.384615,b=d*3.230769;c+=(texture2D(t,vUv+a).rgb+texture2D(t,vUv-a).rgb)*.316216;c+=(texture2D(t,vUv+b).rgb+texture2D(t,vUv-b).rgb)*.07027;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
 post.comp=mk('uniform sampler2D s,b1,b2,b3;varying vec2 vUv;void main(){vec3 c=texture2D(s,vUv).rgb+texture2D(b1,vUv).rgb*.85+texture2D(b2,vUv).rgb*.75+texture2D(b3,vUv).rgb*.65;vec2 q=vUv-.5;c*=1.-dot(q,q)*.65;gl_FragColor=vec4(c,1.);}',{s:{value:null},b1:{value:null},b2:{value:null},b3:{value:null}});
 post.q=new THREE.Scene();post.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);post.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),post.bright);post.quad.frustumCulled=false;post.q.add(post.quad);})();
function sizePost(){const v=renderer.getDrawingBufferSize(new THREE.Vector2()),w=v.x,h=v.y;
 if(post.rs)post.rs.dispose();post.L.forEach(l=>{l.a.dispose();l.b.dispose();});
 const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat};
 post.rs=renderer.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget?new THREE.WebGLMultisampleRenderTarget(w,h,o):new THREE.WebGLRenderTarget(w,h,o);
 post.L=post.div.map(k=>{const lw=Math.max(1,Math.round(w/k)),lh=Math.max(1,Math.round(h/k));return{w:lw,h:lh,a:new THREE.WebGLRenderTarget(lw,lh,o),b:new THREE.WebGLRenderTarget(lw,lh,o)};});}
function pass(m,t){post.quad.material=m;renderer.setRenderTarget(t);renderer.render(post.q,post.cam);}
