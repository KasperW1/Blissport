'use strict';
function dragonMansion(x,y,did){
 const ST=[.11,.1,.11],SL=[.07,.06,.08],RED=[.55,.08,.06],GOLD=[1,.72,.25],WX=4.6,WY0=y-4.2,WY1=y+4.6;
 // outer wall with red coping, corner towers lit red
 const wall=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0),r=-Math.atan2(y1-y0,x1-x0),mx=(x0+x1)/2,my=(y0+y1)/2;box(PROP,mx,my,L,.22,.55,r,ST,did);box(PROP,mx,my,L,.3,.06,r,RED,did,.55);
  for(let k=.75;k<L;k+=1.5)LAMPS.push({x:x0+(x1-x0)*k/L,y:y0+(y1-y0)*k/L,h:.72,c:[1,.22,.12]});};
 wall(x-WX,WY0,x-.6,WY0);wall(x+.6,WY0,x+WX,WY0);wall(x-WX,WY0,x-WX,WY1);wall(x+WX,WY0,x+WX,WY1);wall(x-WX,WY1,x-.9,WY1);wall(x+.9,WY1,x+WX,WY1);
 for(const [cx,cy] of [[x-WX,WY0],[x+WX,WY0],[x-WX,WY1],[x+WX,WY1]]){box(BODY,cx,cy,.62,.62,1,0,ST,did,0,{win:[.6,2,.3]});
  box(ROOF,cx,cy,.76,.76,.45,0,SL,did,1);box(ROOF,cx,cy,.76,.76,.45,Math.PI/2,SL,did,1);LAMPS.push({x:cx,y:cy,h:1.55,c:[1,.3,.12]});}
 // gatehouse, red gate, gold guardian statues on pedestals
 box(BODY,x,WY1,2,.7,1.1,0,ST,did,0,{win:[.5,2,.32]});box(ROOF,x,WY1,.8,2.2,.55,Math.PI/2,SL,did,1.1);box(NEON,x,WY1+.36,.75,.03,.75,0,[.45,.06,.04],did,.02);
 for(const s of [-1,1]){box(PROP,x+s*.62,WY1+.55,.28,.28,.5,0,ST,did);box(PROP,x+s*.62,WY1+.55,.22,.26,.3,0,[.6,.45,.18],did,.5);box(PROP,x+s*.62,WY1+.6,.12,.1,.14,0,[.6,.45,.18],did,.8);
  LAMPS.push({x:x+s*.62,y:WY1+.55,h:1.05,c:[1,.32,.12]});}
 // main hall with a steep slate roof and a glowing red ridge crest
 box(BODY,x,y-1.6,4.4,2,1.7,0,ST,did,0,{win:[.75,2,.42]});box(ROOF,x,y-1.6,2.2,4.6,1.3,Math.PI/2,SL,did,1.7);box(NEON,x,y-1.6,4.4,.05,.05,0,[.7,.1,.06],did,3);
 // central keep: tall tower, cross-gabled roof, gold finial
 box(BODY,x,y-1.6,1.5,1.5,3.6,0,ST,did,0,{win:[.8,2,.4]});box(ROOF,x,y-1.6,1.7,1.7,1.4,0,SL,did,3.6);box(ROOF,x,y-1.6,1.7,1.7,1.4,Math.PI/2,SL,did,3.6);
 box(CYL,x,y-1.6,.06,.06,.7,0,GOLD,did,4.95);LAMPS.push({x,y:y-1.6,h:5.7,c:[1,.75,.3]});
 // two wings framing the courtyard
 for(const s of [-1,1]){box(BODY,x+s*2.85,y+.6,1.3,2.8,1.35,0,ST,did,0,{win:[.75,2,.42]});box(ROOF,x+s*2.85,y+.6,1.4,2.95,.9,0,SL,did,1.35);box(NEON,x+s*2.85,y+.6,.05,2.95,.05,0,[.7,.1,.06],did,2.25);}
 // courtyard: dark paving, black reflecting pool, fire braziers
 box(PROP,x,y+1.2,1.7,2.4,.03,0,[.16,.15,.17],did);box(NEON,x,y+1.2,1,1.8,.02,0,[.04,.07,.12],did,.03);
 for(const s of [-1,1])for(const f of [.2,2.2]){const bx=x+s*.95,by=y+f;box(CYL,bx,by,.14,.14,.4,0,[.2,.18,.18],did);LAMPS.push({x:bx,y:by,h:.5,c:[1,.45,.12]});}
 // gardens: red maples and dark pines inside the walls
 for(let q=0;q<16;q++){const px=x+R(-4,4),py=y+R(-3.9,-2.9)+(q%2?0:R(0,1.2)*(rand()<.5?0:1));if(Math.abs(px-x)<2.4&&py>y-2.7)continue;
  TREES.push({x:px,y:py,w:R(.45,.7),dp:R(.45,.7),h:R(.6,.85),r:rand()*6,c:q%3?[.46,.08,.07]:[.08,.18,.11],did,y0:.05});}
 for(const s of [-1,1])for(const f of [-3.4,3.6]){TREES.push({x:x+s*3.9,y:y+f,w:.6,dp:.6,h:.75,r:rand()*6,c:[.5,.09,.07],did,y0:.05});}
 // red-lantern approach outside the gate
 for(let k=.5;k<1.9;k+=.45)for(const s of [-1,1]){box(CYL,x+s*.5,WY1+k,.03,.03,.45,0,[.1,.08,.08],did);LAMPS.push({x:x+s*.5,y:WY1+k,h:.5,c:[1,.22,.1]});}
 // back gate → winding flagstone path lit by stone lanterns → a secluded grove with a small shrine
 const G=[x+1.4,WY0-6.8],P=[[x,WY0-.3],[x-1.4,WY0-2],[x+2.6,WY0-3.6],[G[0],G[1]+2.1]],LMd=LM.find(l=>l.id==='dragon'),path=[];LMd.pads=[];
 for(let k=0;k<=24;k++){const t=k/24,q=1-t;path.push([q*q*q*P[0][0]+3*q*q*t*P[1][0]+3*q*t*t*P[2][0]+t*t*t*P[3][0],q*q*q*P[0][1]+3*q*q*t*P[1][1]+3*q*t*t*P[2][1]+t*t*t*P[3][1]]);}
 // outlying houses and gardens in the way give way to the path and grove
 const inWay=(px,py)=>Math.hypot(px-G[0],py-G[1])<3.6||path.some(p=>Math.hypot(px-p[0],py-p[1])<.9);
 for(const L of [BODY,ROOF,NEON,CYL,PROP,TREES,LAMPS])for(let i=L.length-1;i>=0;i--){const b=L[i];if((L===LAMPS||b.did===did)&&inWay(b.x,b.y))L.splice(i,1);}
 for(const s of [-1,1]){box(PROP,x+s*.6,WY0,.26,.26,.7,0,ST,did);LAMPS.push({x:x+s*.6,y:WY0,h:.8,c:[1,.3,.12]});}
 box(NEON,x,WY0,.9,.03,.55,0,[.4,.06,.04],did,.02);
 path.forEach((p,k)=>{box(PROP,p[0]+R(-.05,.05),p[1]+R(-.05,.05),R(.2,.26),R(.18,.24),.03,R(0,3),[.42,.4,.38],did);
  if(k%2===0)LMd.pads.push([p[0],p[1],.55,1.5]);EXC.push({x:p[0],y:p[1],r:.6});
  if(k%4===2){const lx=p[0]+((k/4|0)%2?.32:-.32),ly=p[1];box(PROP,lx,ly,.12,.12,.18,0,[.5,.48,.45],did);box(PROP,lx,ly,.16,.16,.04,0,[.5,.48,.45],did,.18);LAMPS.push({x:lx,y:ly,h:.24,c:[1,.5,.2]});}});
 LMd.pads.push([G[0],G[1],2.9,4.8]);EXC.push({x:G[0],y:G[1],r:3.3});
 // the grove: a ring of tall dark cypresses and red maples, open toward the path
 for(let q=0;q<26;q++){const a=q/26*6.283+R(-.06,.06),rr=R(2.3,3),tx=G[0]+Math.cos(a)*rr,ty=G[1]+Math.sin(a)*rr,tall=q%3!==0;if(Math.abs(a-Math.PI/2)<.32)continue;
  TREES.push({x:tx,y:ty,w:tall?R(.5,.65):R(.6,.8),dp:tall?R(.5,.65):R(.6,.8),h:tall?R(1.4,1.9):R(.7,.9),r:rand()*6,c:tall?[.07,.17,.1]:[.5,.09,.07],did,y0:.05});
  if(tall)box(CYL,tx,ty,.06,.06,.5,0,[.2,.14,.1],did);}
 for(let q=0;q<3;q++){const a=R(0,6.28),rr=R(1.8,2.1);TREES.push({x:G[0]+Math.cos(a)*rr,y:G[1]+Math.sin(a)*rr,w:.5,dp:.5,h:.6,r:rand()*6,c:[.55,.1,.07],did,y0:.05});}
 // the shrine: stone platform, red lacquered columns, dark cross-gabled roof, stone altar with a warm light, ring of stone lanterns
 box(PROP,G[0],G[1],1.3,1.3,.12,0,[.45,.43,.4],did);
 for(const [ox,oy] of [[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]])box(CYL,G[0]+ox,G[1]+oy,.07,.07,.75,0,[.55,.09,.06],did,.12);
 box(ROOF,G[0],G[1],1.15,1.15,.42,0,SL,did,.87);box(ROOF,G[0],G[1],1.15,1.15,.42,Math.PI/2,SL,did,.87);
 box(PROP,G[0],G[1],.4,.3,.3,0,[.32,.3,.29],did,.12);LAMPS.push({x:G[0],y:G[1],h:.55,c:[1,.55,.22]});
 for(let q=0;q<6;q++){const a=q/6*6.283+.5,lx=G[0]+Math.cos(a)*1.55,ly=G[1]+Math.sin(a)*1.55;box(PROP,lx,ly,.12,.12,.2,0,[.5,.48,.45],did);box(PROP,lx,ly,.16,.16,.04,0,[.5,.48,.45],did,.2);LAMPS.push({x:lx,y:ly,h:.26,c:[1,.45,.18]});}
 return 6;}
