'use strict';
// ---------------- ASSEMBLE ----------------
let slab,oc,otex,VW=1,VH=1,beacMat,DIMS=[];
const LABELS=[],SPOTS=[];let SEL=new Set(),showLabels=true,showLM=true,autoRot=false,fly=null;
const RMAX=480,target=new THREE.Vector3(-4,0,14);let theta=0,phi=.92,radius=230;
let bodyM,FOREST=[]; // FOREST: [mesh, how many of its first instances are always drawn]
function assemble(){
 const tex=new THREE.CanvasTexture(buildTexture());tex.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const side=new THREE.MeshLambertMaterial({color:0x0a0716});
 const top=new THREE.MeshLambertMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:1});
 slab=new THREE.Mesh(new THREE.BoxGeometry(MW,2.4,MH),[side,side,top,side,side,side]);slab.position.y=-1.2;slab.receiveShadow=true;scene.add(slab);
 const edge=new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry),new THREE.LineBasicMaterial({color:0x5a2a7a}));edge.position.copy(slab.position);scene.add(edge);
 const grid=new THREE.GridHelper(900,150,0x2a1442,0x140a22);grid.position.y=-3;scene.add(grid);
 const ov=document.createElement('canvas');ov.width=DW;ov.height=DH;oc=ov.getContext('2d');otex=new THREE.CanvasTexture(ov);
 const ovl=new THREE.Mesh(new THREE.PlaneGeometry(MW,MH),new THREE.MeshBasicMaterial({map:otex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
 ovl.rotation.x=-Math.PI/2;ovl.position.y=.05;ovl.renderOrder=2;scene.add(ovl);
 const haze=(x,y,s,col,op)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshBasicMaterial({map:glowTex([[0,col],[1,'rgba(0,0,0,0)']],128),transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x-MW/2,.09,y-MH/2);scene.add(m);};
 haze(100,136,104,'rgba(255,61,165,1)',.38);haze(110,107,44,'rgba(57,224,122,1)',.28);haze(58,88,60,'rgba(61,224,255,1)',.16);haze(180,112,52,'rgba(255,174,61,1)',.16);
 generate();TREES.sort((a,b)=>(a.wild||0)-(b.wild||0)); // wild forest last, so lower quality levels can simply draw fewer of them
 const nP=nearWaterFirst(PROP,8),nC=nearWaterFirst(CYL,8),nN=nearWaterFirst(NEON,24);
 const bg=new THREE.BoxGeometry(1,1,1);bg.translate(0,.5,0);
 bodyM=inst(BODY,bg.clone(),winMaterial(),true,true);
 const propM=inst(PROP,bg.clone(),new THREE.MeshLambertMaterial(),true);
 const roofM=inst(ROOF,prismGeo(),new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),true);
 const cg=new THREE.CylinderGeometry(.5,.5,1,10);cg.translate(0,.5,0);const cylM=inst(CYL,cg,new THREE.MeshLambertMaterial(),true);
 const neonM=inst(NEON,bg.clone(),new THREE.MeshBasicMaterial(),false);
 const tg=new THREE.IcosahedronGeometry(.5,0);tg.translate(0,.5,0);const treeM=inst(TREES,tg,new THREE.MeshLambertMaterial({emissive:0x061409}),true);
 const sg=new THREE.BoxGeometry(1,1,1,1,4,1);sg.translate(0,.5,0);inst(SKEL,sg,new THREE.MeshBasicMaterial({color:0x8a5a3a,wireframe:true,transparent:true,opacity:.45}),false);
 const ncylM=inst(NCYL,cg.clone(),new THREE.MeshBasicMaterial(),false);
 water=new THREE.Mesh(new THREE.PlaneGeometry(MW,MH),new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:WATER_VS,fragmentShader:WATER_FS,
  uniforms:{tR:{value:null},tM:{value:buildMask()},tMat:{value:new THREE.Matrix4()},t:{value:0},uFogC:{value:scene.fog.color},uFogN:{value:scene.fog.near},uFogF:{value:scene.fog.far}}}));
 water.rotation.x=-Math.PI/2;water.position.y=.03;water.renderOrder=-1;scene.add(water);
 REFL.hide=scene.children.filter(o=>o===slab||o===edge||o===grid||o===water||(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.position.y<.2));
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 DIMS=[[bodyM,.3],[propM,.3],[roofM,.3],[cylM,.3],[neonM,.12],[treeM,.3],[ncylM,.12]];
 DIMS.push([inst(HIPE,hipEndGeo(),roofM.material,true),.3]); // hip ends share the tiled roof material
 if(pineM)DIMS.push([pineM,.3]);
 FOREST=[[treeM,TREES.filter(b=>!b.wild).length],[pineM,0]];REFL.forest=[treeM,pineM].filter(Boolean);REFL.near=[[propM,nP],[cylM,nC],[neonM,nN]];
 const pts=(list,size,mat)=>{const p=new Float32Array(list.length*3),c=new Float32Array(list.length*3);list.forEach((l,i)=>{p.set([l.x-MW/2,l.h,l.y-MH/2],i*3);c.set(l.c||[1,.15,.15],i*3);});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));const P=new THREE.Points(g,mat);scene.add(P);return P;};
 const gt=glowTex([[0,'rgba(255,255,255,1)'],[.22,'rgba(255,255,255,.5)'],[1,'rgba(255,255,255,0)']],64);
 pts(LAMPS,1,new THREE.PointsMaterial({size:1.05,map:gt,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
 beacMat=new THREE.PointsMaterial({size:1.3,map:gt,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});pts(BEAC,1,beacMat);
 // rotating searchlights
 BEAMS.forEach(b=>b.cols.forEach((col,i)=>{const piv=new THREE.Object3D();piv.position.set(b.x-MW/2,b.h,b.y-MH/2);
  const g=new THREE.CylinderGeometry(2.8,.12,46,24,1,true);g.translate(0,23,0);
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(col)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
   vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform vec3 c;varying float vY;void main(){gl_FragColor=vec4(c,pow(1.-vY,1.7)*.2);}'}));
  m.rotation.z=.38+i*.1;piv.add(m);scene.add(piv);SPOTS.push({p:piv,s:.22+i*.07,o:i*2.1});}));
 // landmark pins
 const pg=new THREE.CylinderGeometry(.05,.05,1,6),hg=new THREE.SphereGeometry(.3,16,12);
 LM.forEach(l=>{const col=new THREE.Color(l.former?'#9aa0b8':D[ID[l.d]].col),pl=l.pin||3.2;
  const b=new THREE.Mesh(pg,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:l.former?.3:.65,depthWrite:false}));b.scale.y=pl;b.position.set(l.x-MW/2,l.top+pl/2,l.y-MH/2);scene.add(b);
  const h=new THREE.Mesh(hg,new THREE.MeshBasicMaterial({color:col}));h.position.set(l.x-MW/2,l.top+pl+.15,l.y-MH/2);scene.add(h);
  l.pos=new THREE.Vector3(l.x-MW/2,l.top+pl+1.05,l.y-MH/2);});
}
