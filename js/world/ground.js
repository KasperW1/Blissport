'use strict';
// ---------------- NIGHT GROUND TEXTURE ----------------
function buildTexture(){if(BAKED.night)return BAKED.night;
 const cv=document.createElement('canvas');cv.width=PW;cv.height=PH;const c=cv.getContext('2d');
 const img=c.createImageData(PW,PH),P=img.data,BG=[5,6,13];
 const SC={RES:[118,80,40],DOCK:[128,92,40],DOWN:[70,128,150],DEAD:[46,34,28]};
 const DD=D.map(d=>{const col=hx(d.col),[s,a,sw]=d.st,st=d.key==='greenway'?[40,150,80]:d.g==='RLD'?mix(col,[0,0,0],.38):d.key==='out'?[52,44,30]:SC[d.g];
  return{ca:Math.cos(a),sa:Math.sin(a),s,swr:sw/s,fill:mix(col,BG,.9),street:st,b1:mix(col,BG,.55),b2:mix(hx(GROUPS[d.g].col),BG,.35),pool:d.g==='DEAD'?.6:d.key==='out'?.2:1,dead:d.g==='DEAD'};});
 const FP=[[10,16,10],[14,20,12],[16,17,10],[10,15,13],[18,21,13],[12,14,9]],GRN=ID.greenway;
 const PINK=new Set([PIERS,ID.coffer,ID.bottom]),AMB=new Set([FNG,ID.canals]);
 const L=(x,y)=>x>=0&&y>=0&&x<PW&&y<PH&&land[y*PW+x]===1;
 for(let y=0;y<PH;y++){const my=(y+.5)/S,row=(y>>1)*DW;
  for(let x=0;x<PW;x++){const i=y*PW+x,o=i*4,mx=(x+.5)/S;let col;
   if(!land[i]){let sh=0;
    if(L(x-1,y)||L(x+1,y)||L(x,y-1)||L(x,y+1))sh=3;else if(L(x-5,y)||L(x+5,y)||L(x,y-5)||L(x,y+5))sh=2;else if(L(x-11,y)||L(x+11,y)||L(x,y-11)||L(x,y+11))sh=1;
    const n=(vnoise(mx*.6,my*.6)-.5)*5;col=sh===3?[38,70,110]:sh===2?[10,24,48]:sh===1?[7,16,34]:[3,8,20];
    if(sh){const dd=dgrid[row+(x>>1)],rc=PINK.has(dd)?[120,25,80]:AMB.has(dd)?[110,70,15]:null;
     if(rc){const k=(sh/3)*(.35+.9*vnoise(mx*2.5,my*.35));col=[col[0]+rc[0]*k,col[1]+rc[1]*k,col[2]+rc[2]*k];}}
    P[o]=col[0]+n;P[o+1]=col[1]+n;P[o+2]=col[2]+n;P[o+3]=255;continue;}
   const ci=row+(x>>1),d=dgrid[ci],q=DD[d];
   if(bdr[ci])col=bdr[ci]===2?q.b2:q.b1;
   else{const u=mx*q.ca+my*q.sa,v=-mx*q.sa+my*q.ca,fu=u/q.s,fv=v/q.s,iu=Math.floor(fu),iv=Math.floor(fv),du=fu-iu,dv=fv-iv;
    const pu=Math.min(du,1-du)*q.s,pw=Math.min(dv,1-dv)*q.s,e=Math.exp(-(pu*pu+pw*pw)*1.5);
    const broken=q.dead&&hash(iu*7+d,iv*3)<.6;
    {
     if(d===OUT){const fx=Math.floor(mx/5.3+vnoise(mx*.1,my*.1)),fy=Math.floor(my/4.1),hh=hash(fx+99,fy+7),b=FP[(hh*FP.length)|0],sv=(mx*.7+my*.7*(hh>.5?1:-1))*2.6,k=(sv-Math.floor(sv))<.3?1.18:1;col=[b[0]*k,b[1]*k,b[2]*k];}
     else if(d===NICK){col=mix([6,11,6],[9,15,8],vnoise(mx*1.4,my*1.4));}
     else if(d===GRN){const n=vnoise(mx*2.4,my*2.4);col=mix([6,26,14],[14,58,30],n*n);}
     else{const k=.8+hash(iu+d*977,iv+d*131)*.4;col=[q.fill[0]*k,q.fill[1]*k,q.fill[2]*k];}
     const pk=e*q.pool*(broken?0:.32);col=[col[0]+q.street[0]*pk,col[1]+q.street[1]*pk,col[2]+q.street[2]*pk];}}
   P[o]=col[0];P[o+1]=col[1];P[o+2]=col[2];P[o+3]=255;}}
 c.putImageData(img,0,0);
 const circ=(x,y,r,f,s)=>{c.beginPath();c.arc(x*S,y*S,r*S,0,7);c.fillStyle=f;c.fill();if(s){c.lineWidth=2.5;c.strokeStyle=s;c.stroke();}};
 c.save();c.shadowBlur=18;c.shadowColor='#3de0ff';circ(...LMXY('syndicate'),2.7,'rgba(61,224,255,.12)','rgba(120,235,255,.9)');
 c.shadowColor='#ff3da5';circ(...LMXY('velvets'),2.8,'rgba(255,46,147,.18)','rgba(255,130,200,.95)');
 c.shadowColor='#ff7a2e';circ(...LMXY('unveiling'),2,'rgba(255,122,46,.12)','rgba(255,140,70,.6)');c.restore();
 c.save();c.translate(AP(-.41,-1.55)[0]*S,AP(-.41,-1.55)[1]*S);c.rotate(-.26);
 c.fillStyle='#12141f';c.fillRect(-5*S,-.55*S,10*S,1.1*S);c.fillStyle='#0f111a';c.fillRect(-1.7*S,.55*S,3.4*S,1.7*S);
 c.fillStyle='#c8d2ff';for(let k=-4.4;k<4.4;k+=.9)c.fillRect(k*S,-.03*S,.4*S,.06*S);
 c.shadowBlur=8;c.shadowColor='#6fa8ff';c.fillStyle='#bcd6ff';for(let k=-4.9;k<=4.9;k+=.55){c.fillRect(k*S-1.5,-.55*S-1.5,3,3);c.fillRect(k*S-1.5,.55*S-1.5,3,3);}
 c.fillStyle='#ffd27a';c.shadowColor='#ffae3d';for(let k=-.45;k<=.45;k+=.15){c.fillRect(-5*S-1.5,k*S-1.5,3,3);c.fillRect(5*S-1.5,k*S-1.5,3,3);}c.restore();
 c.save();c.shadowColor='#ff3da5';c.shadowBlur=20;c.strokeStyle='#ff9ad0';c.lineWidth=.42*S;c.lineCap='round';
 c.beginPath();c.moveTo(BHS[0][0]*S,BHS[0][1]*S);c.lineTo(BHS[1][0]*S,BHS[1][1]*S);c.stroke();c.restore();
 return cv;
}
