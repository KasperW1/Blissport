'use strict';
// window shader: lit/dark windows per floor on every facade, keyed by instance position
function winMaterial(){const m=new THREE.MeshLambertMaterial({color:0xffffff});
 m.onBeforeCompile=s=>{s.uniforms.uWin={value:1.3};
  s.vertexShader='attribute vec3 aWin;varying vec4 vWin;varying vec3 vWinP;varying vec3 vSeed;varying float vWD;\n'+s.vertexShader
   .replace('#include <begin_vertex>',`#include <begin_vertex>
vec3 sc=vec3(1.);vSeed=vec3(0.);
#ifdef USE_INSTANCING
sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vSeed=instanceMatrix[3].xyz;
#endif
vWin=vec4(abs(normal.x)>.5?position.z*sc.z:position.x*sc.x,position.y*sc.y,abs(normal.y),dot(normal,vec3(1.,2.,3.)));vWinP=aWin;`)
   .replace('#include <project_vertex>','#include <project_vertex>\nvWD=-mvPosition.z;');
  s.fragmentShader='uniform float uWin;varying vec4 vWin;varying vec3 vWinP;varying vec3 vSeed;varying float vWD;\nfloat wh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+s.fragmentShader
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(vWin.z<.5&&vWinP.z>0.){vec2 g=vec2(vWin.x/(vWinP.z*.82),vWin.y/vWinP.z);vec2 c=floor(g),f=fract(g);
 float m=step(.2,f.x)*step(f.x,.8)*step(.24,f.y)*step(f.y,.74);
 float lit=step(1.-vWinP.x,wh(c+vSeed.xz*.731+vec2(vWin.w*17.3,vSeed.y)));
 float r2=wh(c*1.7+vSeed.zx);
 vec3 col=vWinP.y<.5?vec3(1.,.74,.42):vWinP.y<1.5?mix(vec3(.62,.82,1.),vec3(1.,.9,.7),step(.75,r2)):vWinP.y<2.5?mix(vec3(1.,.35,.75),vec3(1.,.72,.4),step(.5,r2)):vec3(.9,.65,.35)*.6;
 float k=mix(m*lit*(.55+.45*r2),.3*vWinP.x*.75,smoothstep(70.,175.,vWD));
 totalEmissiveRadiance+=col*k*uWin;diffuseColor.rgb*=1.-m*.45*(1.-smoothstep(70.,175.,vWD));}`);
  m.userData.shader=s;};
 return m;}
function hipEndGeo(){const v=[-.5,0,.5,.5,0,.5,0,1,0, -.5,0,0,-.5,0,.5,0,1,0, .5,0,.5,.5,0,0,0,1,0]; // half a pyramid: one hip and its two flanks
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();return g;}
function prismGeo(){const v=[-.5,0,-.5,.5,0,-.5,0,1,-.5, -.5,0,.5,0,1,.5,.5,0,.5, -.5,0,-.5,0,1,-.5,0,1,.5, -.5,0,-.5,0,1,.5,-.5,0,.5, .5,0,-.5,.5,0,.5,0,1,.5, .5,0,-.5,0,1,.5,0,1,-.5];
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();return g;}
function inst(list,geo,mat,shadow,win){const n=Math.max(1,list.length),m=new THREE.InstancedMesh(geo,mat,n),o=new THREE.Object3D(),c=new THREE.Color();m.count=list.length;
 list.forEach((b,i)=>{o.position.set(b.x-MW/2,b.y0||0,b.y-MH/2);o.rotation.set(0,b.r||0,0);o.scale.set(b.w,b.h,b.dp);o.updateMatrix();m.setMatrixAt(i,o.matrix);c.setRGB(b.c[0],b.c[1],b.c[2]);m.setColorAt(i,c);});
 if(!list.length)m.setColorAt(0,c.set(0));
 if(win){const a=new Float32Array(n*3);list.forEach((b,i)=>a.set(b.win||[0,0,0],i*3));geo.setAttribute('aWin',new THREE.InstancedBufferAttribute(a,3));}
 m.instanceMatrix.needsUpdate=true;m.frustumCulled=false;if(shadow){m.castShadow=true;m.receiveShadow=true;}m.userData.list=list;scene.add(m);return m;}
function glowTex(stops,size){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),gr=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);stops.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(0,0,size,size);return new THREE.CanvasTexture(c);}
// Day/night and selection colours are mixed on the graphics card. Each instance carries its night colour (instanceColor) and its
// day colour + district number (aDay); switching to day or picking a district then only changes a few shared numbers.
const NODIST=D.length,CITYSEL={value:new Float32Array(D.length+1).fill(1)}; // 1 = lit, 0 = dimmed; the last slot is for things in no district
let CITYMATS=0;
function cityColours(m,dim){const L=m.userData.list,a=new Float32Array(m.instanceMatrix.count*4),c=new THREE.Color();
 L.forEach((b,i)=>{const n=b.cn||b.c,d=b.cd||n;m.setColorAt(i,c.setRGB(n[0],n[1],n[2]));a.set(d,i*4);a[i*4+3]=b.did==null?NODIST:b.did;});
 m.instanceColor.needsUpdate=true;m.geometry.setAttribute('aDay',new THREE.InstancedBufferAttribute(a,4));
 const mt=m.material;if(mt.userData.city)return;mt.userData.city=true;const prev=mt.onBeforeCompile,key='city'+CITYMATS++;
 mt.customProgramCacheKey=()=>key; // three.js would otherwise reuse one shader for materials whose patches merely look alike
 mt.onBeforeCompile=s=>{prev(s);s.uniforms.uDayC=DN.gU;s.uniforms.uSel=CITYSEL;s.uniforms.uDim={value:dim};
  s.vertexShader='attribute vec4 aDay;uniform float uDayC,uDim,uSel['+(NODIST+1)+'];varying float vDim;\n'+s.vertexShader.replace('#include <color_vertex>',
   '#include <color_vertex>\nvColor.xyz=mix(instanceColor.xyz,aDay.xyz,uDayC);vDim=mix(uDim,1.,uSel[int(aDay.w+.5)]);');
  s.fragmentShader='varying float vDim;\n'+s.fragmentShader.replace('#include <fog_fragment>','gl_FragColor.rgb*=vDim; // last, so windows and glass dim too\n#include <fog_fragment>');};
 mt.needsUpdate=true;}
