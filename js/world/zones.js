'use strict';
// Which ground is kept clear, and which district a point belongs to
const EXC=LM.map(l=>({x:l.x,y:l.y,r:l.ex??1.25}));
EXC.push({s:[...AP(-5.24,-.26),...AP(4.42,-2.84)],r:1.3},{s:[...BHS[0],...BHS[1]],r:.5},{x:APT.x,y:APT.y,r:1.7});
{const g=LM.find(l=>l.id==='dragon');EXC.push({x:g.x,y:g.y+9.5,r:4});} // a clearing before the Dragon's gate: no generated estate in its approach
function excluded(x,y){for(const e of EXC){if(e.s){if(segDist(x,y,e.s[0],e.s[1],e.s[2],e.s[3])<e.r)return true;}else{const dx=x-e.x,dy=y-e.y;if(dx*dx+dy*dy<e.r*e.r)return true;}}return false;}

// Saint-Nicholas-Of-Myra: the band north of Belle Plaza, Oak-Mount and the Narrows out to the coast (top and west edge here, softened by noise)
const NICK_EDGE=[[42,74],[43,60],[45.5,46],[49,36],[54,28],[61,21],[70,16.5],[85,13.5],[100,12],[127,11.5],[156,12.5],[176,15],[188,19],[198,24],[206,24],[206,92],[42,92]];
function nickAt(x,y){const qx=x+(fbm(x*.09+31,y*.09+5)-.5)*3,qy=y+(fbm(x*.09+8,y*.09+44)-.5)*3,P=NICK_EDGE;let c=false;
 for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>qy)!==(yj>qy)&&qx<(xj-xi)*(qy-yi)/(yj-yi)+xi)c=!c;}return c;}
function classify(mx,my){
 const n1=fbm(mx*.045,my*.045),n2=fbm(mx*.045+40.3,my*.045+17.7),fx=mx+(n1-.5)*4;
 if((fx>162&&my>95.6&&my<129)||(fx>168&&my>=129&&my<146)||(mx>176&&my>91.2&&my<150))return FNG;
 const ex=(mx-112)/96,ey=(my-124)/80;if(ex*ex+ey*ey+(n2-.5)*.32>1)return nickAt(mx,my)?NICK:OUT;
 if(my>128&&polyDist(mx,my,PIER)<8+(n1-.5)*3.2)return PIERS;
 const wx=mx+(n1-.5)*10,wy=my+(n2-.5)*10;let best=0,bs=1e18;
 for(let k=0;k<SEEDS.length;k++){const s=SEEDS[k],dx=wx-s.x,dy=wy-s.y,v=dx*dx+dy*dy-s.w;if(v<bs){bs=v;best=s.id;}}
 return best;
}
