'use strict';
// ---------------- THE TIN YARD: abandoned factories, dead malls, run-down markets, derelict lots ----------------
function tinYard(){
 const id=ID.tin,d=D[id],st=ST[id],P=GP[id],s=P.s,sw=P.sw,r=-d.st[1],GRASS=()=>n01(mix([30,62,28],[60,88,40],rand()));
 const inD=(x,y)=>landAt(x,y)&&distAt(x,y)===id,ok=(x,y)=>inD(x,y)&&!excluded(x,y),toXY=(u,v)=>gI(P,u,v);
 // clear the generic buildings; the district is rebuilt block by block
 for(const L of [BODY,ROOF,CYL,PROP,NEON,TREES,SKEL])for(let i=L.length-1;i>=0;i--)if(L[i].did===id)L.splice(i,1);
 for(let i=LAMPS.length-1;i>=0;i--)if(distAt(LAMPS[i].x,LAMPS[i].y)===id)LAMPS.splice(i,1);
 const ruin=(bu0,bu1,bv0,bv1,n)=>{for(let q=0;q<n;q++){const [px,py]=toXY(R(bu0,bu1),R(bv0,bv1));if(!ok(px,py))continue;const k=rand();
  if(k<.45)box(PROP,px,py,R(.3,.9),R(.3,.8),R(.06,.3),R(0,3),[.24,.21,.2],id);
  else if(k<.85)TREES.push({x:px,y:py,w:R(.35,.75),dp:R(.35,.75),h:R(.3,.8),r:rand()*6,c:GRASS(),did:id,y0:0});
  else box(BODY,px,py,R(.5,1),R(.5,1),R(.3,.8),R(0,3),[.2,.18,.18],id,0,{win:[0,0,0]});}};
 const barrel=(px,py)=>{if(!ok(px,py))return;box(CYL,px,py,.13,.13,.2,0,[.22,.16,.12],id);LAMPS.push({x:px,y:py,h:.3,c:[1,.45,.1]});};
 // abandoned factory halls: rusting walls, dead windows, sawtooth roofs with collapsed teeth, smokestacks, water towers, trees on the roof
 const factory=(bu0,bu1,bv0,bv1)=>{const bw=bu1-bu0,bh=bv1-bv0,nu=Math.max(1,Math.round(bw/1.7)),nv=Math.max(1,Math.round(bh/1.9)),cu=(bw-.2)/nu,cv=(bh-.2)/nv;
  // halls packed in a grid across the block with narrow service gaps between them
  for(let ga=0;ga<nu;ga++)for(let gb=0;gb<nv;gb++){if(rand()<.04)continue;
   // halls fill nearly the whole cell; if they don't fit (edges, landmarks), a smaller one is squeezed in instead
   let hw=cu*R(.86,.97),hd=cv*R(.84,.96);const uc=bu0+.1+(ga+.5)*cu+R(-.03,.03),hv=bv0+.1+(gb+.5)*cv+R(-.03,.03),[x,y]=toXY(uc,hv);
   const fits=()=>ok(...toXY(uc-hw/2,hv-hd/2))&&ok(...toXY(uc+hw/2,hv+hd/2))&&ok(...toXY(uc-hw/2,hv+hd/2))&&ok(...toXY(uc+hw/2,hv-hd/2));
   if(!ok(x,y))continue;if(!fits()){hw*=.65;hd*=.65;if(!fits())continue;}
   // about a third become tall abandoned warehouses/tenements (flat roof, heavy cornice, the odd squatter's light)
   const hu0=uc-hw/2,tall=rand()<.35,h=tall?R(2.4,4.2):R(1.3,2.6);
   box(BODY,x,y,hw,hd,h,r,n01(mix(hx(pick(['#7a4a32','#5a4a40','#8a6a52','#4a4440','#9a5a3a'])),[20,20,24],.75)),id,0,{win:[tall?.06:.03,3,tall?.3:.42]});
   if(tall)box(PROP,x,y,hw*1.03,hd*1.03,.09,r,[.24,.2,.18],id,h);
   const teeth=tall?0:Math.max(3,Math.round(hw/.5));
   for(let q=0;q<teeth;q++){if(rand()<.25)continue;const [px,py]=toXY(hu0+(q+.5)*hw/teeth,hv);box(ROOF,px,py,hw/teeth,hd,.38,r,[.2,.17,.16],id,h);}
   if(rand()<.35){const [px,py]=toXY(hu0+hw*R(.15,.85),hv+hd*R(-.3,.3)),ch=R(.8,1.5),broken=rand()<.3;
    box(PROP,px,py,.5,.5,.35,r,[.36,.2,.15],id,h);box(CYL,px,py,.3,.3,broken?ch*.55:ch,0,[.44,.25,.18],id,h+.3);
    if(!broken)box(CYL,px,py,.36,.36,.1,0,[.1,.09,.09],id,h+.2+ch);else box(PROP,px,py,.2,.14,.12,R(0,3),[.36,.2,.15],id,h+.3+ch*.55);}
   if(rand()<.25){const [px,py]=toXY(hu0+hw*R(.2,.8),hv);for(const [ox,oy] of [[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])box(CYL,px+ox,py+oy,.03,.03,.9,0,[.25,.18,.14],id,h);
    box(CYL,px,py,.5,.5,.5,0,[.32,.22,.16],id,h+.9);box(ROOF,px,py,.55,.55,.25,0,[.25,.16,.12],id,h+1.4);}
   if(rand()<.45)for(let q=0;q<2;q++){const [px,py]=toXY(hu0+hw*R(.1,.9),hv+hd*R(-.35,.35));TREES.push({x:px,y:py,w:R(.35,.6),dp:R(.35,.6),h:R(.4,.7),r:rand()*6,c:GRASS(),did:id,y0:h+.1});}
   if(rand()<.5){const [px,py]=toXY(hu0+hw*R(.2,.8),hv+hd/2+.18);box(PROP,px,py,.6,.3,.22,r,[.3,.29,.28],id);}}
  if(rand()<.4){const [x,y]=toXY((bu0+bu1)/2,(bv0+bv1)/2);SKEL.push({x,y,w:bw-.1,dp:bh-.1,h:.45,r,c:[.55,.55,.55],did:id});}
  ruin(bu0,bu1,bv0,bv1,5);};
 // dead shopping mall: concrete skeleton with missing slabs and rebar, collapsed atrium dome frame, one gutted storefront wing, flickering sign
 const mall=(bu0,bu1,bv0,bv1)=>{const mu0=bu0+.3,mu1=bu1-.3,mv0=bv0+.3,mv1=bv1-.3,nu=Math.max(2,Math.round(mu1-mu0)),nv=Math.max(2,Math.round(mv1-mv0)),du=(mu1-mu0)/nu,dv=(mv1-mv0)/nv,lev=rand()<.5?3:2,LH=.85,CON=[.48,.47,.45];
  const [sx,sy]=toXY((mu0+mu1)/2,mv1-dv*.55);if(!ok(sx,sy))return ruin(bu0,bu1,bv0,bv1,8);
  box(BODY,sx,sy,mu1-mu0,dv*1.1,LH,r,[.3,.29,.28],id,0,{win:[.05,3,.4]});
  for(let iu=0;iu<=nu;iu++)for(let iv=0;iv<=nv;iv++){const [px,py]=toXY(mu0+iu*du,mv0+iv*dv);if(!ok(px,py))continue;const hh=LH*lev*(rand()<.15?R(.4,.8):1);
   box(PROP,px,py,.09,.09,hh,r,CON,id);if(rand()<.3)box(PROP,px,py,.035,.035,.25,r+R(-.3,.3),[.4,.3,.25],id,hh);}
  for(let L=1;L<=lev;L++)for(let iu=0;iu<nu;iu++)for(let iv=0;iv<nv;iv++){if(rand()<(L===lev?.45:.22))continue;const [px,py]=toXY(mu0+(iu+.5)*du,mv0+(iv+.5)*dv);
   if(ok(px,py))box(PROP,px,py,du*1.02,dv*1.02,.07,r,CON,id,L*LH-.07);}
  const vx=-Math.sin(-r),vy=Math.cos(-r),sg=sign('MALL',sx+vx*(dv*.56+.03),sy+vy*(dv*.56+.03),LH+.35,1.6,r,'#ff4d6d'),seed=rand()*100;
  FRAMEHOOKS.push(t=>{const on=Math.sin(t*13.1+seed)>.15&&Math.sin(t*2.3+seed*3)>-.55;sg.material.opacity=(on?.85:.08)*(1-.6*(DN.day||0));});
  for(let u=bu0+.2;u<bu1-.1;u+=.32){const [px,py]=toXY(u,bv0+.15);if(ok(px,py))box(PROP,px,py,.015,.26,.006,r,[.42,.42,.4],id,.005);}
  for(let q=0;q<3;q++){const [px,py]=toXY(R(bu0+.1,bu1-.1),bv0+.15);if(ok(px,py))box(PROP,px,py,.38,.17,.12,r+R(-.4,.4),pick([[.35,.18,.12],[.2,.22,.26],[.3,.28,.24]]),id);}
  ruin(bu0,bu1,bv0,bv1,4);};
 // run-down market: rows of makeshift stalls under faded tarps, crates, string lights, burning barrels
 const market=(bu0,bu1,bv0,bv1)=>{const TARP=[[.6,.18,.14],[.15,.3,.5],[.2,.42,.22],[.75,.5,.12],[.5,.2,.45],[.7,.68,.6]];
  for(let v=bv0+.35;v<bv1-.3;v+=.75){let prev=null;
   for(let u=bu0+.3;u<bu1-.25;u+=R(.42,.58)){if(rand()<.15)continue;const [px,py]=toXY(u,v);if(!ok(px,py))continue;
    box(PROP,px,py,.36,.24,.28,r,[.3,.26,.22],id);box(PROP,px,py,.46,.4,.025,r+R(-.08,.08),pick(TARP).map(c=>c*R(.75,1)),id,.55);
    for(const ou of [-.2,.2]){const [qx,qy]=toXY(u+ou,v-.17);box(CYL,qx,qy,.02,.02,.55,0,[.25,.22,.2],id);}
    if(rand()<.5){const [qx,qy]=toXY(u+R(-.15,.15),v+.28);box(PROP,qx,qy,.14,.14,.12,r+R(0,1),[.45,.33,.2],id);}
    if(prev&&rand()<.7)LAMPS.push({x:(px+prev[0])/2,y:(py+prev[1])/2,h:.62,c:pick([[1,.78,.45],[1,.55,.3],[1,.4,.45]])});prev=[px,py];}}
  for(let q=0;q<2;q++)barrel(...toXY(R(bu0+.3,bu1-.3),R(bv0+.3,bv1-.3)));};
 // derelict lot: faded parking bays, wrecked cars, rubble and weeds
 const lot=(bu0,bu1,bv0,bv1)=>{for(let u=bu0+.3;u<bu1-.2;u+=.32){const [px,py]=toXY(u,bv0+.5);if(ok(px,py))box(PROP,px,py,.015,.45,.006,r,[.42,.42,.4],id,.005);}
  for(let q=0;q<3;q++){if(rand()<.4)continue;const [px,py]=toXY(R(bu0+.4,bu1-.4),R(bv0+.4,bv1-.4));if(!ok(px,py))continue;
   box(PROP,px,py,.38,.17,.12,r+R(-.5,.5),pick([[.35,.18,.12],[.2,.22,.26],[.3,.28,.24]]),id);box(PROP,px,py,.2,.15,.08,r+R(-.5,.5),[.18,.16,.15],id,.12);}
  barrel(...toXY(R(bu0+.3,bu1-.3),R(bv0+.3,bv1-.3)));ruin(bu0,bu1,bv0,bv1,9);};
 // walk the district's street blocks and give each one a fate
 let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
 for(let a=0;a<=6;a++)for(let b=0;b<=6;b++){const [U,V]=gF(P,st.x0+(st.x1-st.x0)*a/6,st.y0+(st.y1-st.y0)*b/6);u0=Math.min(u0,U);u1=Math.max(u1,U);v0=Math.min(v0,V);v1=Math.max(v1,V);}
 const LU=[],LV=[];
 for(let i=Math.floor((u0-sw/2)/s)-1;i<=Math.ceil((u1-sw/2)/s)+1;i++)if(!gMiss(P,i,0))LU.push(i);
 for(let j=Math.floor((v0-sw/2)/s)-1;j<=Math.ceil((v1-sw/2)/s)+1;j++)if(!gMiss(P,j,50))LV.push(j);
 for(let ia=0;ia<LU.length-1;ia++)for(let ib=0;ib<LV.length-1;ib++){
  const bu0=LU[ia]*s+sw,bu1=LU[ia+1]*s,bv0=LV[ib]*s+sw,bv1=LV[ib+1]*s,[cx,cy]=toXY((bu0+bu1)/2,(bv0+bv1)/2);
  const good=[[bu0+.2,bv0+.2],[bu1-.2,bv0+.2],[bu0+.2,bv1-.2],[bu1-.2,bv1-.2]].filter(q=>ok(...toXY(q[0],q[1]))).length;
  if(!inD(cx,cy)&&good===0)continue;
  if(!ok(cx,cy)||good<3){factory(bu0,bu1,bv0,bv1);continue;} // edge blocks: halls wherever they fit
  const h=hash(LU[ia]*31+7,LV[ib]*17+3),big=(bu1-bu0)*(bv1-bv0)>9;
  const use=big?(h<.2?'mall':'factory'):(h<.82?'factory':h<.91?'market':'lot');
  ({mall,factory,market,lot})[use](bu0,bu1,bv0,bv1);
  if(rand()<.35){const [px,py]=toXY(bu0-sw*.5+.05,R(bv0,bv1));barrel(px,py);}}}
