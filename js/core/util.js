'use strict';
// Shared constants, noise, colour and geometry helpers
// Map coordinates: the map is MW×MH = 240×180 units, x runs west→east and y north→south.
// Every position in this file is a real map coordinate; a 3D point sits at (x-MW/2, height, y-MH/2).
const MW=240,MH=180,S=12,PW=MW*S,PH=MH*S,DS=6,DW=MW*DS,DH=MH*DS;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function hash(x,y){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return(h>>>0)/4294967296;}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,y){return vnoise(x,y)*.62+vnoise(x*2.13+5.2,y*2.13+1.3)*.38;}
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
let RNG=mulberry(20261003);const rand=()=>RNG(),R=(a,b)=>a+(b-a)*rand(); // RNG is swapped for a landmark's own stream while it is built (lmBuild)
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const n01=c=>[c[0]/255,c[1]/255,c[2]/255];
const pick=a=>a[(rand()*a.length)|0];
// shipping-container colours (used on the docks and on cargo ships)
var CPAL2=['#c0392b','#2e86de','#e67e22','#27ae60','#8e44ad','#d4ac0d','#7f8c8d','#16a085','#e8e8e8'].map(h=>n01(hx(h)).map(v=>v*.8));
// shared ship hull (pointed bow, square stern), used by cargo ships and tugboats
var CHG=null,CHM={};
function cargoHull(){if(!CHG){const s=new THREE.Shape();s.moveTo(-.5,-.44);s.lineTo(.3,-.5);s.quadraticCurveTo(.47,-.4,.5,0);s.quadraticCurveTo(.47,.4,.3,.5);s.lineTo(-.5,.44);s.closePath();
 CHG=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:10});CHG.rotateX(-Math.PI/2);CHG.computeVertexNormals();}return CHG;}
function hullMesh(x,y,r,L,W,h,y0,col){const m=new THREE.Mesh(cargoHull(),CHM[col]||(CHM[col]=new THREE.MeshLambertMaterial({color:col})));
 m.scale.set(L,h,W);m.rotation.y=r;m.position.set(x-MW/2,y0,y-MH/2);m.castShadow=true;m.receiveShadow=true;scene.add(m);}
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay;let t=((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy);t=t<0?0:t>1?1:t;const ex=ax+t*dx-px,ey=ay+t*dy-py;return Math.sqrt(ex*ex+ey*ey);}
function polyDist(px,py,P){let m=1e9;for(let i=0;i<P.length-1;i++){const d=segDist(px,py,P[i][0],P[i][1],P[i+1][0],P[i+1][1]);if(d<m)m=d;}return m;}
function qb(P,t){const a=P[0],b=P[1],c=P[2],u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]];}
function qbt(P,t){const a=P[0],b=P[1],c=P[2];return[2*(1-t)*(b[0]-a[0])+2*t*(c[0]-b[0]),2*(1-t)*(b[1]-a[1])+2*t*(c[1]-b[1])];}
