'use strict';
// ---------------- LEVEL OF DETAIL: draw only what can be seen ----------------
// The city is built as a few huge instanced meshes. splitCity() cuts them into square tiles, so the tiles outside the view are skipped.
// Within a tile, objects are sorted from large to small; setDetail() then draws only those big enough to be visible at the current distance.
const LOD={tiles:[],size:48,fine:24,ready:false,tiny:null,blind:null};
const lodKind=()=>['body','prop','roof','cyl','neon','tree','ncyl','hipe','pine'];
// simpler shapes for far-away tiles
const FARGEO=(()=>{const o=new THREE.OctahedronGeometry(.5,0);o.translate(0,.5,0);const c=new THREE.CylinderGeometry(.5,.5,1,5);c.translate(0,.5,0);return{tree:o,cyl:c,ncyl:c};})();
function setShape(g,from){for(const n of ['position','normal','uv'])g.setAttribute(n,from.attributes[n]);g.setIndex(from.index);}
function splitCity(){if(LOD.ready)return;LOD.ready=true;const near=new Map(REFL.near.map(([m,n])=>[m,n]));
 DIMS.forEach(([m],di)=>{const L=m.userData.list,kind=lodKind()[di],src=m.geometry,vm=m.userData.vm,groups=new Map(),S=['prop','cyl','neon'].includes(kind)?LOD.fine:LOD.size;if(!L.length)return;
  // things too far inland to show in the water get tiles of their own, which the mirror image leaves out
  L.forEach((b,i)=>{const k=Math.floor((b.x+64)/S)+','+Math.floor((b.y+48)/S)+(near.has(m)&&i>=near.get(m)?',inland':'');let a=groups.get(k);if(!a)groups.set(k,a=[]);a.push(i);});
  const forest=kind==='tree'||kind==='pine',size=b=>{const s=[b.w,b.dp,b.h].sort((p,q)=>q-p);return Math.sqrt(s[0]*s[1]);};
  groups.forEach((ids,key)=>{if(!forest)ids.sort((p,q)=>size(L[q])-size(L[p]));
   const n=ids.length,g=new THREE.BufferGeometry(),t=new THREE.InstancedMesh(g,m.material,n),list=ids.map(i=>L[i]);
   for(const name in src.attributes){const a=src.attributes[name];if(!a.isInstancedBufferAttribute){g.setAttribute(name,a);continue;}
    const s=a.itemSize,A=new Float32Array(n*s);ids.forEach((i,k)=>{for(let c=0;c<s;c++)A[k*s+c]=a.array[i*s+c];});g.setAttribute(name,new THREE.InstancedBufferAttribute(A,s));}
   g.setIndex(src.index);const C=new Float32Array(n*3);
   ids.forEach((i,k)=>{t.instanceMatrix.array.set(m.instanceMatrix.array.subarray(i*16,i*16+16),k*16);C.set(m.instanceColor.array.subarray(i*3,i*3+3),k*3);});
   t.instanceColor=new THREE.InstancedBufferAttribute(C,3);
   if(vm){const V=new Map();ids.forEach((i,k)=>{if(vm.has(i))V.set(k,vm.get(i));});t.userData.vm=V;}
   const box=new THREE.Box3();list.forEach(b=>{const r=Math.hypot(b.w,b.dp)/2,x=b.x-MW/2,z=b.y-MH/2,y=b.y0||0;
    box.expandByPoint(new THREE.Vector3(x-r,y,z-r));box.expandByPoint(new THREE.Vector3(x+r,y+b.h,z+r));});
   g.boundingSphere=box.getBoundingSphere(new THREE.Sphere()); // three.js skips the tile when this is off screen
   t.castShadow=m.castShadow;t.receiveShadow=m.receiveShadow;t.userData.list=list;scene.add(t);
   LOD.tiles.push({m:t,kind,n,inland:key.endsWith('inland'),sphere:g.boundingSphere,sizes:Float32Array.from(list,size),keep:forest?list.filter(b=>!b.wild&&kind==='tree').length:0,
    forest,nearGeo:src,farGeo:FARGEO[kind]||null,far:false});});
  scene.remove(m);});
 splitTerrain();}
// the terrain is cut the same way: all tiles share one set of points, each draws its own triangles
function splitTerrain(){const T=slab.children[0];if(!T||!T.isMesh)return;const g=T.geometry,p=g.attributes.position.array,ix=g.index.array,G=new Map();
 for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,k=Math.floor((p[a]+200)/LOD.size)+','+Math.floor((p[a+2]+150)/LOD.size);let L=G.get(k);if(!L)G.set(k,L=[]);L.push(ix[i],ix[i+1],ix[i+2]);}
 G.forEach(L=>{const q=new THREE.BufferGeometry();for(const n in g.attributes)q.setAttribute(n,g.attributes[n]);q.setIndex(L);
  const b=new THREE.Box3();for(const i of L)b.expandByPoint(new THREE.Vector3(p[i*3],p[i*3+1],p[i*3+2]));b.max.y+=4;b.min.y-=4; // room for the other map version's hills
  q.boundingSphere=b.getBoundingSphere(new THREE.Sphere());const t=new THREE.Mesh(q,T.material);t.position.copy(T.position);t.castShadow=T.castShadow;t.receiveShadow=T.receiveShadow;slab.add(t);});
 T.visible=false;}
// choose what each tile draws. pass: 'main', 'mirror' (water reflection) or 'shadow' (everything)
function setDetail(cam,pass){const q=Q.q,scale=VH/(2*Math.tan(camera.fov*Math.PI/360)),limit=q.lod*(pass==='mirror'?2:1);
 for(const t of LOD.tiles){const d=Math.max(1,t.sphere.center.distanceTo(cam)-t.sphere.radius),min=limit*d/scale; // objects smaller than min would cover less than 'limit' pixels
  let n;if(t.forest)n=t.keep+Math.round((t.n-t.keep)*q.forest);else if(pass==='shadow'||t.kind==='body')n=t.n;else{let a=0,b=t.n;while(a<b){const c=(a+b)>>1;if(t.sizes[c]>=min)a=c+1;else b=c;}n=a;}
  t.m.count=n;t.m.visible=n>0&&!(pass==='mirror'&&(t.inland||(t.forest&&q.refl==='city')));
  if(t.farGeo){const far=d>q.near;if(far!==t.far){t.far=far;setShape(t.m.geometry,far?t.farGeo:t.nearGeo);}}}}
// shadows are redrawn on their own, with every object present, into a view that contains nothing else
function drawShadows(){if(!renderer.shadowMap.enabled||!renderer.shadowMap.needsUpdate)return;
 if(!LOD.tiny){LOD.tiny=new THREE.WebGLRenderTarget(1,1);LOD.blind=new THREE.PerspectiveCamera(1,1,.1,.2);LOD.blind.position.y=5000;LOD.blind.lookAt(0,1e4,0);LOD.blind.updateMatrixWorld();}
 setDetail(camera.position,'shadow');renderer.setRenderTarget(LOD.tiny);renderer.render(scene,LOD.blind);}
// nearest building under a ray
const UNITBOX=new THREE.Sphere(new THREE.Vector3(0,.5,0),.87);
function hitBuilding(ray){let best=null;for(const t of LOD.tiles){if(t.kind!=='body'||!ray.ray.intersectsSphere(t.sphere))continue;
  const g=t.m.geometry;g.boundingSphere=UNITBOX;const h=ray.intersectObject(t.m,false)[0];g.boundingSphere=t.sphere;if(h&&(!best||h.distance<best.distance))best=h;}
 return best;}
