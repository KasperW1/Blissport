'use strict';
// water: mask (R = land, G = shore proximity) + planar reflection shader
function buildMask(){const W2=PW/2,H2=PH/2,cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const g=cv.getContext('2d'),im=g.createImageData(W2,H2),p=im.data;
 const L=(x,y)=>x>=0&&y>=0&&x<PW&&y<PH&&land[y*PW+x]===1;
 for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const fx=x*2,fy=y*2,o=(y*W2+x)*4,l=L(fx,fy)?255:0;let s=0;
  if(!l)for(const r of [2,5,9,14])if(L(fx-r,fy)||L(fx+r,fy)||L(fx,fy-r)||L(fx,fy+r)){s=1-(r-2)/14;break;}
  p[o]=l;p[o+1]=s*255;p[o+2]=0;p[o+3]=255;}
 g.putImageData(im,0,0);return new THREE.CanvasTexture(cv);}
const WATER_VS='uniform mat4 tMat;varying vec4 vR;varying vec2 vUv;varying vec3 vW;varying float vFD;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=tMat*w;vec4 mv=viewMatrix*w;vFD=-mv.z;gl_Position=projectionMatrix*mv;}';
const WATER_FS=`uniform sampler2D tR,tM;uniform float t;uniform vec3 uFogC;uniform float uFogN,uFogF;varying vec4 vR;varying vec2 vUv;varying vec3 vW;varying float vFD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec4 m=texture2D(tM,vUv);float a=1.-smoothstep(.35,.65,m.r);if(a<.01)discard;
 vec2 p=vW.xz;vec2 d=vec2(n(p*.8+vec2(t*.3,t*.17)),n(p*.8-vec2(t*.21,t*.33)))-.5;d+=.5*(vec2(n(p*2.6+t*.55),n(p*2.3-t*.47))-.5);
 vec4 q=vR;q.x+=d.x*.025*q.w;q.y+=d.y*.07*q.w;vec3 r=texture2DProj(tR,q).rgb;
 float sh=m.g;vec3 v=normalize(cameraPosition-vW);float fr=.35+.65*pow(1.-clamp(v.y,0.,1.),3.);
 vec3 c=mix(vec3(.008,.018,.045),vec3(.02,.05,.1),sh)+r*fr*1.05;
 c+=vec3(.2,.4,.6)*smoothstep(.8,1.,sh)*(.3+.7*n(p*5.+t*.8))*.35;
 c+=vec3(.55,.65,1.)*pow(n(p*7.+vec2(t*.9,-t*.7)),22.)*1.4;
 c=mix(c,uFogC,smoothstep(uFogN,uFogF,vFD));gl_FragColor=vec4(c,a);}`;
let water=null;
const REFL={rt:null,v:new THREE.Vector2(),cam:new THREE.PerspectiveCamera(),bias:new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),hide:[],forest:[],near:[],tiles:null,fr:new THREE.Frustum(),pm:new THREE.Matrix4()};
// Small details only show in the water when they stand near it. Puts a list's near-water items first and returns how many there are,
// so the mirror pass can draw just those.
function nearWaterFirst(L,reach){const C=4,X0=-64,Y0=-48,W=(MW-X0)/C,H=(MH-Y0)/C,wet=new Uint8Array(W*H),r=Math.ceil(reach/C);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)for(let j=0;j<C&&!wet[y*W+x];j+=.25)for(let i=0;i<C;i+=.25)
  if(!landAt(clamp(X0+x*C+i,0,MW-.01),clamp(Y0+y*C+j,0,MH-.01))){wet[y*W+x]=1;break;}
 const near=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(wet[y*W+x])for(let j=Math.max(0,y-r);j<=Math.min(H-1,y+r);j++)near.fill(1,j*W+Math.max(0,x-r),j*W+Math.min(W-1,x+r)+1);
 const isNear=b=>{const x=Math.floor((b.x-X0)/C),y=Math.floor((b.y-Y0)/C);return x<0||y<0||x>=W||y>=H||near[y*W+x]===1;},a=[],z=[];
 L.forEach(b=>(isNear(b)?a:z).push(b));a.concat(z).forEach((b,i)=>L[i]=b);return a.length;}
// is any water on screen? checks the view against 8×8-unit tiles that contain some
function waterInView(){if(!REFL.tiles){REFL.tiles=[];const T=8;for(let y=-48;y<MH;y+=T)for(let x=-64;x<MW;x+=T){let wet=false;
   for(let j=0;j<T&&!wet;j+=.25)for(let i=0;i<T;i+=.25)if(!landAt(clamp(x+i,0,MW-.01),clamp(y+j,0,MH-.01))){wet=true;break;}
   if(wet)REFL.tiles.push(new THREE.Box3(new THREE.Vector3(x-MW/2,0,y-MH/2),new THREE.Vector3(x+T-MW/2,.1,y+T-MH/2)));}}
 camera.updateMatrixWorld();REFL.fr.setFromProjectionMatrix(REFL.pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 return REFL.tiles.some(b=>REFL.fr.intersectsBox(b));}
function renderRefl(t){if(!water)return;const u=water.material.uniforms;u.t.value=t;if(!waterInView())return;
 renderer.getDrawingBufferSize(REFL.v);const w=Math.max(1,REFL.v.x>>1),h=Math.max(1,REFL.v.y>>1);
 if(!REFL.rt||REFL.rt.width!==w||REFL.rt.height!==h){if(REFL.rt)REFL.rt.dispose();REFL.rt=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});u.tR.value=REFL.rt.texture;}
 const c=REFL.cam,WY=water.position.y;c.fov=camera.fov;c.aspect=camera.aspect;c.near=camera.near;c.far=camera.far;c.updateProjectionMatrix();
 c.position.set(camera.position.x,2*WY-camera.position.y,camera.position.z);c.up.set(0,-1,0);c.lookAt(target.x,2*WY-target.y,target.z);c.updateMatrixWorld();
 u.tMat.value.copy(REFL.bias).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
 const hide=Q.q.refl==='city'?REFL.hide.concat(REFL.forest):REFL.hide; // Medium leaves the forest out of the mirror image
 hide.forEach(o=>o.visible=false);REFL.near.forEach(([m,n])=>m.count=n);renderer.setRenderTarget(REFL.rt);renderer.render(scene,c);
 hide.forEach(o=>o.visible=true);REFL.near.forEach(([m])=>m.count=m.userData.list.length);}
