'use strict';
// ---------------- STREETS: arterial network + procedural street shader ----------------
// width < 0 = boulevard with a planted median
const ARTS=[
 {name:'Grand Avenue',w:-.95,p:[[105.2,63.6],[102.4,74],[99.2,88],[95.6,102],[95,115],[101.435223,128.618421]]},
 {name:'Grand Avenue South',w:-.95,p:[[102.317086,134.068843],[95.2,145],[91.2,154],[90.4,166],[89.6,181.6]]},
 {name:'Crosstown West',w:.85,p:[[18,122.8],[36,125.2],[54,126.6],[72,127.2],[86,128.4],[100.539496,130.475681]]},
 {name:'Crosstown East',w:.85,p:[[107.289277,129.803899],[121,123],[132,120],[144,118.6],[153,121],[162.4,117.6]]},
 {name:'Northern Parkway',w:.8,p:[[20,81.2],[44,82],[61,80.4],[79,77.2],[91,74.8],[102.4,72.4],[116,66.8],[132,62.4],[150,61.2],[168,64],[179.6,67.2]]},
 {name:'Pier Avenue',w:.8,p:[[153,121],[153,127.2],[144.6,134],[134.6,142],[124.6,152],[114.6,162],[108,170.8],[105.2,181.6]]},
 {name:'Tin Yard Road',w:.7,p:[[22,139],[40,145],[54,157],[63,170],[66,181.6]]},
 {name:'Dock Road',w:.7,p:[[165.2,97.2],[165.6,126.4]]}];
const RB=[104,131,3.35,.85]; // Velvets roundabout: cx, cy, radius, width
function roadDist(x,y){let m=Math.abs(Math.hypot(x-RB[0],y-RB[1])-RB[2])-RB[3]/2;
 ARTS.forEach(a=>{for(let i=0;i<a.p.length-1;i++){const d=segDist(x,y,a.p[i][0],a.p[i][1],a.p[i+1][0],a.p[i+1][1])-Math.abs(a.w)/2;if(d<m)m=d;}});return m;}
function arterialsPre(){ARTS.forEach(a=>{for(let i=0;i<a.p.length-1;i++)EXC.push({s:[a.p[i][0],a.p[i][1],a.p[i+1][0],a.p[i+1][1]],r:Math.abs(a.w)/2+.32});});
 for(let k=0;k<24;k++){const an=k/24*6.283;EXC.push({x:RB[0]+Math.cos(an)*RB[2],y:RB[1]+Math.sin(an)*RB[2],r:.78});}}
function arterialsPost(){
 for(const L of [TREES,LAMPS])for(let i=L.length-1;i>=0;i--)if(roadDist(L[i].x,L[i].y)<.05)L.splice(i,1);
 const lampAt=(x,y)=>{if(!landAt(x,y))return;const d=distAt(x,y);LAMPS.push({x,y,h:.62,c:D[d].g==='RLD'?pick(LP):[1,.66,.32]});box(CYL,x,y,.035,.035,.6,0,[.25,.25,.28],d);};
 ARTS.forEach(a=>{const hw=Math.abs(a.w)/2;for(let i=0;i<a.p.length-1;i++){const [ax,ay]=a.p[i],[bx,by]=a.p[i+1],L=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/L,uy=(by-ay)/L,nx=-uy,ny=ux;
  for(let s=0;s<L;s+=1.4){const x=ax+ux*s,y=ay+uy*s;lampAt(x+nx*(hw+.04),y+ny*(hw+.04));lampAt(x-nx*(hw+.04),y-ny*(hw+.04));}
  if(a.w<0)for(let s=.45;s<L;s+=.9){const x=ax+ux*s,y=ay+uy*s;if(landAt(x,y))addT(x,y,R(.24,.32),'k',distAt(x,y));}}});
 const rr=RB[2]+RB[3]/2+.04;for(let k=0;k*1.4<2*Math.PI*RB[2];k++){const an=k*1.4/RB[2]-Math.PI;lampAt(RB[0]+Math.cos(an)*rr,RB[1]+Math.sin(an)*rr);}}
function generate(){
 arterialsPre();promenadePre();
 const XR={sunday:2,ranch:2.5,hospital:1.9,candy:1.5,vault:1.6,cake:1.4,orphanage:1.9,menagerie:4.7,playground:1.3,petite:1.3,kennels:4.2,unveiling:2.9};
 LM.forEach((l,i)=>{if(XR[l.id])EXC[i].r=XR[l.id];});
 for(let id=0;id<D.length;id++)placeDistrict(id);woods();harbour();harbourPlus();bridges();tinYard();littleVenice();littleRio();littlePalma();construction();LM.forEach(lmBuild);greenwayPlus();
 arterialsPost();terrain();}
// per-pixel street renderer: asphalt, sidewalks, centre lines, crosswalks, lit pools at night; arterials with lanes/medians
const STREET_HEAD='uniform sampler2D tDist;uniform vec4 uG[20];uniform vec4 uK[20];uniform vec3 uSN[20];uniform vec4 uSeg[48];uniform vec4 uSWv[12];uniform float uNS;uniform vec4 uRb;\n'+
 'float ln(float d,float w,float px){float W=max(w,px*.7);return (1.-smoothstep(W-px*.5,W+px*.5,d))*min(1.,w/W*1.6);}\n';
const STREET_GLSL=`{vec2 mp=vec2(vUv.x*240.,(1.-vUv.y)*180.);float px=max(length(fwidth(mp))*.75,1e-4);
vec4 di=texture2D(tDist,vUv);float fid=floor(di.r*255.+.5);
vec4 G=vec4(1.,0.,9.,0.),K=vec4(0.);vec3 SN=vec3(0.);
for(int i=0;i<20;i++){if(abs(float(i)-fid)<.5){G=uG[i];K=uK[i];SN=uSN[i];}}
float s=G.z,hw=G.w*.5,u=mp.x*G.x+mp.y*G.y,v=-mp.x*G.y+mp.y*G.x;
float au=mod(u-hw+s*.5,s)-s*.5,bv=mod(v-hw+s*.5,s)-s*.5,nb=1.-step(.5,di.g);
float inU=(1.-smoothstep(hw-px,hw+px,abs(au)))*nb,inV=(1.-smoothstep(hw-px,hw+px,abs(bv)))*nb;
float sk=K.x,eU=smoothstep(hw-sk-px,hw-sk+px,abs(au)),eV=smoothstep(hw-sk-px,hw-sk+px,abs(bv));
float st=max(inU,inV),asph=sk>0.?max(inU*(1.-eU),inV*(1.-eV)):st,side=max(st-asph,0.);
float mf=1.-smoothstep(.06,.13,px),mf2=1.-smoothstep(.025,.06,px);
float fU=smoothstep(hw+.1,hw+.2,abs(bv)),fV=smoothstep(hw+.1,hw+.2,abs(au));
float cl=K.y*mf*max(inU*fU*ln(abs(au),.011,px)*step(.45,fract(v*1.6)),inV*fV*ln(abs(bv),.011,px)*step(.45,fract(u*1.6)));
float zU=step(hw+.025,abs(bv))*step(abs(bv),hw+.14),zV=step(hw+.025,abs(au))*step(abs(au),hw+.14);
float cw=K.z*mf2*max(inU*(1.-eU)*zU*step(.5,fract(au*16.)),inV*(1.-eV)*zV*step(.5,fract(bv*16.)));
float pool=exp(-(au*au+bv*bv)*1.5);
float brk=(K.w>1.5&&K.w<2.5&&fract(sin(dot(floor(vec2(u,v)/s),vec2(12.9898,78.233)))*43758.5453)<.6)?.25:1.;
float ad=1e3,at=0.,aw=.8;
for(int i=0;i<48;i++){if(float(i)>=uNS)break;vec4 g=uSeg[i];vec2 pa=mp-g.xy,ba=g.zw-g.xy;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float dd=length(pa-ba*h);
 if(dd<ad){ad=dd;at=h*length(ba);vec4 wv=uSWv[i/4];int c=i-4*(i/4);aw=c==0?wv.x:c==1?wv.y:c==2?wv.z:wv.w;}}
float rd=abs(length(mp-uRb.xy)-uRb.z);if(rd<ad){ad=rd;at=(atan(mp.y-uRb.y,mp.x-uRb.x)+3.14159265)*uRb.z;aw=uRb.w;}
float AW=abs(aw)*.5,inA=1.-smoothstep(AW-px,AW+px,ad),aCore=inA*(1.-smoothstep(AW-.075-px,AW-.075+px,ad)),aSide=max(inA-aCore,0.);
float med=step(aw,0.),medM=med*(1.-smoothstep(.08-px,.08+px,ad))*inA;
float yel=(1.-med)*mf*max(ln(abs(ad-.028),.009,px),0.)*aCore;
float lane=mf*ln(abs(ad-AW*.52),.009,px)*step(.45,fract(at*1.3))*aCore*(1.-medM);
float edg=mf*ln(abs(ad-(AW-.11)),.008,px)*aCore;
float aPool=.3+.7*pow(.5+.5*cos(at*4.48799),6.);
vec3 asD=vec3(.2,.21,.24),sdD=vec3(.5,.49,.47);
if(K.w>.5&&K.w<1.5){asD=vec3(.5,.46,.38);sdD=asD;}if(K.w>3.5)asD=vec3(.4,.39,.37);
float N=1.-uDay;
vec3 dA=mix(vec3(.025,.025,.035),asD,uDay),dS=mix(vec3(.05,.05,.06),sdD,uDay),mk=mix(vec3(.1),vec3(.95),uDay);
vec3 col=diffuseColor.rgb,em=totalEmissiveRadiance;
col=mix(col,dA,asph);col=mix(col,dS,side);col=mix(col,mk,max(cl,cw));
em=mix(em,(SN*(.45+.55*pool)*brk*(asph*.6+side)+SN*.35*max(cl,cw))*N,st);
col=mix(col,dA,aCore);col=mix(col,dS,aSide);col=mix(col,mix(vec3(.03,.06,.03),vec3(.25,.42,.22),uDay),medM);
col=mix(col,mix(vec3(.15,.12,.05),vec3(.95,.78,.22),uDay),yel);col=mix(col,mk,max(lane,edg));
vec3 aE=mix(vec3(.75,.46,.2),SN,.35)*aPool;
em=mix(em,(aE*(aCore*.55+aSide)+vec3(.4,.32,.12)*yel+vec3(.25)*max(lane,edg))*N,inA);
diffuseColor.rgb=col;totalEmissiveRadiance=em;}`;
// ---- procedural ground surfaces inside the blocks (drawn before the streets, which are layered on top)
// surface types: 1 stone paving / plazas, 2 gardens & yards, 3 urban concrete / courtyards / parking, 4 industrial yards,
// 5 cracked & weedy dead ground, 6 lush garden beds (Greenway), 7 wooden boardwalk decks with pools (Piers)
const BLOCK_HEAD='uniform vec4 uB[20];\nfloat vh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+
 'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1.,0.)),f.x),mix(vh(i+vec2(0.,1.)),vh(i+vec2(1.,1.)),f.x),f.y);}\n';
const BLOCK_GLSL=`{vec2 mp=vec2(vUv.x*240.,(1.-vUv.y)*180.);
if(vUv.x>0.&&vUv.x<1.&&vUv.y>0.&&vUv.y<1.){
float px=max(length(fwidth(mp))*.75,1e-4);vec4 di=texture2D(tDist,vUv);float fid=floor(di.r*255.+.5);
vec4 G=vec4(1.,0.,9.,0.),B=vec4(0.);
for(int i=0;i<20;i++){if(abs(float(i)-fid)<.5){G=uG[i];B=uB[i];}}
float ty=mod(B.x,10.);
if(ty>.5&&di.g<.5&&di.b<.5){
 float s=G.z,sw=G.w,u=mp.x*G.x+mp.y*G.y,v=-mp.x*G.y+mp.y*G.x,K=max(floor(B.x/10.),1.),L=(s-sw)/K;
 vec2 q=vec2(mod(u-sw,s),mod(v-sw,s)),bi=floor(vec2(u-sw,v-sw)/s),li=floor(q/L),lf=fract(q/L);
 float h=fract(sin(dot(bi*4.+li+fid*7.,vec2(12.9898,78.233)))*43758.5453);
 float nz=vn(mp*3.)*.6+vn(mp*11.)*.4,fine=1.-smoothstep(.02,.05,px),edgeD=min(min(lf.x,1.-lf.x),min(lf.y,1.-lf.y))*L;
 vec3 c=vec3(.5),e=vec3(0.),BT=B.yzw;
 if(ty<1.5){vec2 tc=q/.14,t=fract(tc);
  float j=max(ln(min(t.x,1.-t.x)*.14,.006,px),ln(min(t.y,1.-t.y)*.14,.006,px))*fine;
  c=mix(vec3(.5,.49,.47),vec3(.58,.56,.52),nz)*BT*(.92+.16*fract(sin(dot(floor(tc),vec2(3.1,7.7)))*99.)*fine);c=mix(c,c*.72,j);
  if(h<.22){float rr=length((lf-.5)*L);c=mix(c,c*1.12,step(.5,fract(rr/.12))*fine);c=mix(c,vec3(.62,.6,.56),1.-smoothstep(.1,.12,rr));e+=vec3(1.,.8,.55)*.25*(1.-smoothstep(0.,.25,rr));}}
 else if(ty<2.5){c=mix(vec3(.17,.3,.13),vec3(.24,.38,.16),nz);
  float hedge=1.-smoothstep(.035,.035+px,edgeD);c=mix(c,vec3(.08,.18,.07),hedge);
  c=mix(c,vec3(.55,.53,.5),(1.-smoothstep(.03,.03+px,abs(lf.x-.5)*L))*step(lf.y,.5)*(1.-hedge));
  if(h<.18){vec2 t=fract(q/.18);c=mix(vec3(.4,.4,.42),vec3(.34,.34,.36),nz);c=mix(c,vec3(.75),ln(min(t.x,1.-t.x)*.18,.005,px)*step(.2,lf.y)*step(lf.y,.8)*fine);}}
 else if(ty<3.5){vec2 t=fract(q/.3);float j=max(ln(min(t.x,1.-t.x)*.3,.005,px),ln(min(t.y,1.-t.y)*.3,.005,px))*fine;
  c=mix(vec3(.38,.37,.36),vec3(.45,.43,.41),nz);c=mix(c,c*.75,j);
  c=mix(c,c*.6,(1.-smoothstep(.02,.05,abs(vn(mp*4.+3.)-.5)))*step(.55,vn(mp*1.3))*fine);
  c*=1.-.25*smoothstep(.62,.8,vn(mp*2.3+9.));
  if(h<.3){c=mix(vec3(.15,.16,.18),vec3(.2,.2,.22),nz);float fx=fract(q.x/.12);c=mix(c,vec3(.85),ln(min(fx,1.-fx)*.12,.006,px)*(step(lf.y,.32)+step(.68,lf.y))*fine);}
  c=mix(c,vec3(.2,.2,.21),(1.-smoothstep(.04,.04+px,edgeD))*.8);}
 else if(ty<4.5){vec2 t=fract(q/.45);float j=max(ln(min(t.x,1.-t.x)*.45,.006,px),ln(min(t.y,1.-t.y)*.45,.006,px))*fine;
  c=mix(vec3(.44,.43,.41),vec3(.52,.5,.47),nz);c=mix(c,c*.78,j);c*=1.-.35*smoothstep(.6,.78,vn(mp*1.7+4.));
  c=mix(c,vec3(.85,.7,.15),ln(abs(lf.x-.5)*L,.012,px)*step(.55,h)*fine);
  c=mix(c,vec3(.8,.65,.12),step(.8,h)*step(.5,fract((q.x+q.y)/.1))*(1.-smoothstep(.06,.07,edgeD))*fine*.7);}
 else if(ty<5.5){c=mix(vec3(.24,.23,.22),vec3(.32,.3,.28),nz);
  c=mix(c,vec3(.1),(1.-smoothstep(.015,.04,abs(vn(mp*5.)-.5)))*fine*.7);
  c=mix(c,vec3(.12),(1.-smoothstep(.02,.05,abs(vn(mp*2.2+7.)-.5)))*.5);
  c=mix(c,mix(vec3(.16,.24,.1),vec3(.26,.32,.14),nz),smoothstep(.6,.75,vn(mp*1.6+2.)+.2*vn(mp*9.)));
  c=mix(c,vec3(.18,.15,.13),step(.85,vn(mp*7.+5.))*.7);}
 else if(ty<6.5){c=mix(vec3(.12,.26,.11),vec3(.2,.36,.15),nz);
  float bed=step(.15,edgeD)*step(edgeD,.32)*step(.4,h);vec2 fc=floor(mp*14.);c=mix(c,vec3(.2,.14,.1),bed*.6);
  c=mix(c,mix(vec3(.75,.25,.5),vec3(.85,.75,.25),fract(sin(dot(fc,vec2(1.3,9.1)))*77.)),step(.7,fract(sin(dot(fc,vec2(5.7,3.1)))*91.))*bed*fine);
  vec2 sp=fract(q/.16)-.5;c=mix(c,vec3(.5,.48,.44),(1.-smoothstep(.05,.06,length(sp)))*(1.-smoothstep(.04,.05,abs(lf.x-.5)*L))*fine);
  e+=vec3(.2,.9,.4)*.05*nz;}
 else{float pid=floor(q.y/.07),pk=fract(q.y/.07);
  c=mix(vec3(.45,.33,.22),vec3(.56,.42,.28),fract(sin(pid*12.7+bi.x*3.)*91.))*(.9+.2*nz);c=mix(c,c*.55,(1.-smoothstep(.06,.12,pk))*fine);
  if(h<.2){vec2 pr=abs((lf-.5)*L)-vec2(L*.28,L*.18);float d2=max(pr.x,pr.y),inP=step(d2,0.),rim=step(d2,.03)-inP;
   c=mix(c,vec3(.15,.55,.7)+.08*vn(mp*6.),inP);c=mix(c,vec3(.85),rim);e+=vec3(.1,.6,.9)*.5*inP;}}
 diffuseColor.rgb=mix(mix(diffuseColor.rgb,c*.18,.6),c,uDay);
 totalEmissiveRadiance+=e*(1.-uDay);
}}}`;
const LOQ={value:0}; // 1 on Low quality: simpler ground (no block paving/garden patterns, no road markings)
function streetShader(s){
 const dt=new Uint8Array(DW*DH*4);
 for(let gy=0;gy<DH;gy++)for(let gx=0;gx<DW;gx++){const i=gy*DW+gx,o=((DH-1-gy)*DW+gx)*4;dt[o]=dgrid[i];dt[o+1]=bdr[i]?255:0;dt[o+3]=255;}
 const tD=new THREE.DataTexture(dt,DW,DH,THREE.RGBAFormat);tD.magFilter=tD.minFilter=THREE.NearestFilter;tD.generateMipmaps=false;tD.needsUpdate=true;
 // sidewalk width, centre line, crosswalks, style (0 city, 1 pedestrian, 2 dead-end, 3 rural, 4 dock yard)
 const KS={coffer:[.06,1,1,0],bottom:[.06,1,1,0],greenway:[0,0,0,1],piers:[.06,1,1,0],shambles:[.05,0,1,0],oak:[.05,0,0,0],narrows:[.035,0,0,0],lr:[.045,0,1,0],lv:[.045,0,1,0],lp:[.045,0,1,0],
  sow:[.04,0,0,0],out:[0,0,0,3],nick:[0,0,0,3],fingers:[0,1,0,4],canals:[.05,1,0,0],belle:[.08,1,1,0],sky:[.08,1,1,0],junction:[.06,1,1,0],tin:[0,0,0,2],slag:[.03,0,0,2]};
 const SC={RES:[118,80,40],DOCK:[128,92,40],DOWN:[70,128,150],DEAD:[46,34,28]};
 const segs=[],ws=[];ARTS.forEach(a=>{for(let i=0;i<a.p.length-1;i++){segs.push(new THREE.Vector4(a.p[i][0],a.p[i][1],a.p[i+1][0],a.p[i+1][1]));ws.push(a.w);}});
 const ns=Math.min(48,segs.length);while(segs.length<48){segs.push(new THREE.Vector4());ws.push(0);}
 const wv=[];for(let i=0;i<12;i++)wv.push(new THREE.Vector4(ws[i*4],ws[i*4+1],ws[i*4+2],ws[i*4+3]));
 Object.assign(s.uniforms,{tDist:{value:tD},
  uG:{value:D.map(d=>new THREE.Vector4(Math.cos(d.st[1]),Math.sin(d.st[1]),d.st[0],d.st[2]))},
  uK:{value:D.map(d=>new THREE.Vector4(...KS[d.key]))},
  uSN:{value:D.map(d=>{const c=d.key==='greenway'?[40,150,80]:d.g==='RLD'?mix(hx(d.col),[0,0,0],.38):d.key==='out'?[52,44,30]:SC[d.g];return new THREE.Vector3(c[0]/255*1.4,c[1]/255*1.4,c[2]/255*1.4);})},
  uSeg:{value:segs.slice(0,48)},uSWv:{value:wv},uNS:{value:ns},uRb:{value:new THREE.Vector4(RB[0],RB[1],RB[2],RB[3])}});
 // keep hand-drawn ground (runway & apron, plazas, the Unveiling grounds, the glowing Bottom Heap street) out of the procedural surfaces
 const [k1x,k1y]=AP(-5.24,-.26),[k2x,k2y]=AP(4.42,-2.84),[s1x,s1y]=LMXY('syndicate'),[v1x,v1y]=LMXY('velvets'),[u1x,u1y]=LMXY('unveiling');
 const keep=(x,y)=>segDist(x,y,k1x,k1y,k2x,k2y)<.75||Math.hypot(x-APT.x,y-APT.y)<1.6||Math.hypot(x-s1x,y-s1y)<2.8||Math.hypot(x-v1x,y-v1y)<3||Math.hypot(x-u1x,y-u1y)<2.1||segDist(x,y,BHS[0][0],BHS[0][1],BHS[1][0],BHS[1][1])<.3;
 for(let gy=0;gy<DH;gy++)for(let gx=0;gx<DW;gx++)if(keep((gx+.5)/DS,(gy+.5)/DS))dt[((DH-1-gy)*DW+gx)*4+2]=255;
 tD.needsUpdate=true;
 // per district: surface type + 10 × lots-per-block side, and a colour tint for the paving
 const BS={nick:0,coffer:1,bottom:1,greenway:6,piers:7,shambles:3,oak:2,narrows:3,lr:2,lv:1,lp:2,sow:3,out:0,fingers:4,canals:4,belle:1,sky:1,junction:2,tin:5,slag:5};
 const BTN={coffer:[1.05,.95,.98],bottom:[1.03,.96,.95],belle:[1.02,1.02,1],sky:[.96,.99,1.04],lv:[1.08,.98,.86],lp:[1.04,1.02,.96]};
 s.uniforms.uB={value:D.map(d=>{const t=BTN[d.key]||[1,1,1];return new THREE.Vector4(BS[d.key]+10*(d.k||1),t[0],t[1],t[2]);})};
 // organic grids: the shader warps each district's grid exactly like gF() and drops the same removed streets
 s.uniforms.uW={value:GP.map(P=>new THREE.Vector4(P.W,P.B,P.k,P.seed+Math.min(P.rate,.99)))};
 const WPICK='vec4 WP=vec4(0.);for(int wi=0;wi<20;wi++){if(abs(float(wi)-fid)<.5)WP=uW[wi];}vec2 gg=gw(mp,G,WP,fid);';
 const SG=STREET_GLSL.replace('float s=G.z,hw=G.w*.5,u=mp.x*G.x+mp.y*G.y,v=-mp.x*G.y+mp.y*G.x;','float s=G.z,hw=G.w*.5;'+WPICK+'float u=gg.x,v=gg.y;')
  .replace('float inU=(1.-smoothstep(hw-px,hw+px,abs(au)))*nb,inV=(1.-smoothstep(hw-px,hw+px,abs(bv)))*nb;',
   'float inU=(1.-smoothstep(hw-px,hw+px,abs(au)))*nb*(1.-gmiss(floor((u-hw)/s+.5),floor(WP.w),fract(WP.w))),inV=(1.-smoothstep(hw-px,hw+px,abs(bv)))*nb*(1.-gmiss(floor((v-hw)/s+.5),floor(WP.w)+50.,fract(WP.w)));');
 const BG=BLOCK_GLSL.replace('float s=G.z,sw=G.w,u=mp.x*G.x+mp.y*G.y,v=-mp.x*G.y+mp.y*G.x,K=','float s=G.z,sw=G.w;'+WPICK+'float u=gg.x,v=gg.y,K=')
  .replace(' totalEmissiveRadiance+=e*(1.-uDay);',' {vec3 SNb=vec3(0.);for(int wi=0;wi<20;wi++){if(abs(float(wi)-fid)<.5)SNb=uSN[wi];}float ax=mod(u-sw*.5+s*.5,s)-s*.5,bx=mod(v-sw*.5+s*.5,s)-s*.5;'+
   'totalEmissiveRadiance=totalEmissiveRadiance*.35+(SNb*.18*exp(-(ax*ax+bx*bx)*1.5)+e)*(1.-uDay);}');
 s.fragmentShader=GRID_HEAD+BLOCK_HEAD+STREET_HEAD+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+BG+'\n'+SG);
 // Low quality: skip the block paving/garden patterns and the painted road markings (a uniform, so switching quality needs no recompile)
 s.uniforms.uLo=LOQ;
 let F='uniform float uLo;uniform sampler2D tArt;\n'+s.fragmentShader
  .replace('float mf=1.-smoothstep(.06,.13,px),mf2=1.-smoothstep(.025,.06,px);','float mf=(1.-smoothstep(.06,.13,px))*(1.-uLo),mf2=(1.-smoothstep(.025,.06,px))*(1.-uLo);')
  .replace('float ty=mod(B.x,10.);','float ty=mod(B.x,10.)*step(uLo,.5);');
 // arterial lookup texture: for every 1×1 map cell, the (up to 3) road segments near enough to matter — so each pixel measures those, not all 48
 if(!streetShader.tA){const at=new Uint8Array(MW*MH*4);
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const cx=tx+.5,cy=ty+.5,ds=[];
   for(let i=0;i<ns;i++){const g=segs[i];ds.push([segDist(cx,cy,g.x,g.y,g.z,g.w),i]);}ds.sort((a,b)=>a[0]-b[0]);
   const o=((MH-1-ty)*MW+tx)*4;at[o]=at[o+1]=at[o+2]=255;
   if(ds.length&&ds[0][0]<2.3){at[o+3]=255;for(let k=0;k<3&&k<ds.length;k++)if(ds[k][0]<ds[0][0]+1.6)at[o+k]=ds[k][1];}}
  const tA=new THREE.DataTexture(at,MW,MH,THREE.RGBAFormat);tA.magFilter=tA.minFilter=THREE.NearestFilter;tA.generateMipmaps=false;tA.needsUpdate=true;streetShader.tA=tA;}
 s.uniforms.tArt={value:streetShader.tA};
 // WebGL2 (nearly all current devices): read each district's settings directly instead of looping over all 20, and use the arterial lookup
 if(renderer.capabilities.isWebGL2){const di='int(clamp(fid,0.,19.)+.5)';
  F=F.split('for(int i=0;i<20;i++){if(abs(float(i)-fid)<.5){G=uG[i];K=uK[i];SN=uSN[i];}}').join(`{int q=${di};G=uG[q];K=uK[q];SN=uSN[q];}`)
   .split('for(int i=0;i<20;i++){if(abs(float(i)-fid)<.5){G=uG[i];B=uB[i];}}').join(`{int q=${di};G=uG[q];B=uB[q];}`)
   .split('for(int wi=0;wi<20;wi++){if(abs(float(wi)-fid)<.5)WP=uW[wi];}').join(`WP=uW[${di}];`)
   .split('for(int wi=0;wi<20;wi++){if(abs(float(wi)-fid)<.5)SNb=uSN[wi];}').join(`SNb=uSN[${di}];`)
   .split('for(int i=0;i<48;i++){if(float(i)>=uNS)break;').join('vec4 ac=texture2D(tArt,vUv);if(ac.a>.5)for(int k=0;k<3;k++){int i=int((k==0?ac.r:k==1?ac.g:ac.b)*255.+.5);if(i>=48)continue;');}
 s.fragmentShader=F;}
