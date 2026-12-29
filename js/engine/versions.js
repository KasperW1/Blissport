'use strict';
// ---------------- MAP VERSIONS: CIV (original) and URL (later in the series) ----------------
// Anything built inside versioned('url',…) only shows in URL; anything it replaces is tagged 'civ' and only shows in CIV.
const VER={cur:(new URLSearchParams(location.search).get('version')||'').toLowerCase()==='url'?'url':'civ',ready:false,
 lists:[BODY,PROP,ROOF,CYL,NEON,NCYL,TREES,LAMPS,BEAC,SKEL,HULL,SAIL,HIPE]};
function versioned(ver,fn){const n0=VER.lists.map(L=>L.length),c0=scene.children.length;fn();
 VER.lists.forEach((L,i)=>{for(let k=n0[i];k<L.length;k++)L[k].ver=ver;});for(let k=c0;k<scene.children.length;k++)scene.children[k].userData.ver=ver;}
function civOnlyArea(test){VER.lists.forEach(L=>L.forEach(b=>{if(!b.ver&&test(b.x,b.y))b.ver='civ';}));
 scene.children.forEach(o=>{if(!o.userData.ver&&o.position.lengthSq()>0&&test(o.position.x+MW/2,o.position.z+MH/2))o.userData.ver='civ';});}
const VZERO=new THREE.Matrix4().makeScale(0,0,0);
function applyVersion(){const v=VER.cur;
 scene.traverse(o=>{if(o.isInstancedMesh&&o.userData.list){const L=o.userData.list;if(!L.some(b=>b.ver))return;const S=o.userData.vm||(o.userData.vm=new Map());
   L.forEach((b,i)=>{if(!b.ver)return;let m=S.get(i);if(!m){m=new THREE.Matrix4();o.getMatrixAt(i,m);S.set(i,m);}o.setMatrixAt(i,b.ver===v?m:VZERO);});o.instanceMatrix.needsUpdate=true;}
  else if(o.userData.ver)o.visible=o.userData.ver===v;});
 for(const Pt of scene.children.filter(o=>o.isPoints&&o.geometry.attributes.color)){const n=Pt.geometry.attributes.position.count,L=n===LAMPS.length?LAMPS:n===BEAC.length?BEAC:null;
  if(!L||!L.some(b=>b.ver))continue;const ca=Pt.geometry.attributes.color;if(!Pt.userData.vc)Pt.userData.vc=Float32Array.from(ca.array);
  L.forEach((b,i)=>{if(!b.ver)return;const k=b.ver===v?1:0,c=Pt.userData.vc;ca.setXYZ(i,c[i*3]*k,c[i*3+1]*k,c[i*3+2]*k);});ca.needsUpdate=true;}
 const TV=VER.terrain;if(TV&&TV.cur!==v){TV.cur=v;const H=v==='url'?TV.url:TV.civ,g=TV.T.geometry,p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,H[i]);p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();}
 LABELS.forEach(L=>{const l=L.lm&&LM.find(q=>q.id===L.lm);if(!l||!l.ver)return;if(!L.pos0)L.pos0=L.pos.clone();L.pos.copy(l.ver===v?L.pos0:new THREE.Vector3(0,-1e5,0));});
 renderer.shadowMap.needsUpdate=true;
 if(SEL.size===1)infoDistrict([...SEL][0]);}
// toolbar switch
const vBtn=document.createElement('button');vBtn.dataset.act='version';vBtn.title='Map version: CIV (original) or URL (later in the series)';
$('toolbar').insertBefore(vBtn,$('toolbar').firstChild);vBtn.textContent='📖 '+VER.cur.toUpperCase();
vBtn.addEventListener('click',()=>{VER.cur=VER.cur==='civ'?'url':'civ';vBtn.textContent='📖 '+VER.cur.toUpperCase();vBtn.classList.toggle('on',VER.cur==='url');if(VER.ready)applyVersion();});
vBtn.classList.toggle('on',VER.cur==='url');
// first frame: tag the map pins of versioned landmarks, then show the chosen version
FRAMEHOOKS.push(()=>{if(VER.ready||!DN.ready)return;VER.ready=true;
 LM.forEach(l=>{if(!l.ver)return;scene.children.forEach(o=>{if(o.isMesh&&!o.userData.ver&&Math.abs(o.position.x-(l.x-MW/2))<1e-4&&Math.abs(o.position.z-(l.y-MH/2))<1e-4)o.userData.ver=l.ver;});});
 applyVersion();mergeStatic();splitCity();});
// fewer draw calls: once the city is built, static one-off meshes that share a material (and map version) are merged into a single mesh.
// Skipped: anything transparent/glowing (additive), shader materials, groups, the ground, water and the reflection-hidden planes.
function mergeStatic(){scene.updateMatrixWorld(true);const G=new Map();
 for(const o of scene.children){if(!o.isMesh||o.isInstancedMesh||o.children.length||Array.isArray(o.material)||o===slab||o===water||REFL.hide.includes(o))continue;
  const m=o.material,g=o.geometry;if(m.isShaderMaterial||m.transparent||m.blending!==THREE.NormalBlending||(!o.visible&&!o.userData.ver)||!g.attributes.position||o.matrixWorld.determinant()<0)continue;
  const key=[m.uuid,o.userData.ver||'',o.castShadow,o.receiveShadow,o.renderOrder,g.index?1:0,Object.keys(g.attributes).sort().join()].join('|');
  if(!G.has(key))G.set(key,[]);G.get(key).push(o);}
 G.forEach(list=>{if(list.length<2)return;const names=Object.keys(list[0].geometry.attributes),geos=list.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld)),out=new THREE.BufferGeometry();
  names.forEach(n=>{const sz=geos[0].attributes[n].itemSize;let N=0;geos.forEach(g=>N+=g.attributes[n].count);const A=new Float32Array(N*sz);let off=0;
   geos.forEach(g=>{const a=g.attributes[n];A.set(a.array.subarray(0,a.count*sz),off);off+=a.count*sz;});out.setAttribute(n,new THREE.BufferAttribute(A,sz));});
  if(geos[0].index){let N=0;geos.forEach(g=>N+=g.index.count);const I=new Uint32Array(N);let off=0,base=0;
   geos.forEach(g=>{const a=g.index.array;for(let i=0;i<g.index.count;i++)I[off++]=a[i]+base;base+=g.attributes.position.count;});out.setIndex(new THREE.BufferAttribute(I,1));}
  geos.forEach(g=>g.dispose());
  const o0=list[0],mm=new THREE.Mesh(out,o0.material);mm.castShadow=o0.castShadow;mm.receiveShadow=o0.receiveShadow;mm.renderOrder=o0.renderOrder;mm.userData.ver=o0.userData.ver;mm.visible=o0.visible;
  list.forEach(o=>scene.remove(o));scene.add(mm);});
 renderer.shadowMap.needsUpdate=true;}
