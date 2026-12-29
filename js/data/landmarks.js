'use strict';
// Every landmark: name, district, position, map version
const LM=[
 {id:'velvets',name:'The Three Velvets',d:'coffer',x:104,y:131,type:'velvets',ex:2.7,pin:3.2},
 {id:'candy',name:'The Candyshop',d:'coffer',x:110.8,y:136.8,h:3.4,pin:4.4},
 {id:'playground',name:'The Old Playground',d:'bottom',x:97.2,y:158.75,h:2.1,pin:3},
 {id:'petite',name:'Petite Pleasures',d:'bottom',x:102.8,y:158.75,h:2.6,pin:5.4},
 {id:'cake',name:"The Cake'd Up Wish",d:'bottom',x:100.4,y:171.2,h:2.4,pin:3.2},
 {id:'vault',name:'The Vault',d:'bottom',x:106.4,y:151.6,h:3.6,pin:4.2,c:'#9c2a52'},
 {id:'menagerie',name:'The Menagerie',d:'greenway',x:110,y:107,type:'dome',ex:1.6,pin:3.2},
 {id:'sunday',name:'Sinful Sunday',d:'piers',x:132.95,y:152.95,h:6.5,pin:3.2},
 {id:'ranch',name:'The Breeding Ranch',d:'shambles',x:70.114317,y:130.570477,h:2.4,w:2.2,dp:1.6,ex:1.6,pin:3.2},
 {id:'airport',name:'Oak-Mount Airport',d:'oak',x:110.82,y:60.1,type:'airport',ex:.1,pin:3},
 {id:'orphanage',name:'Little Hearts Orphanage',d:'sow',x:138,y:126,h:2.2,w:1.8,dp:1.2,c:'#6a7096',pin:3.2},
 {id:'lion',name:"The Lion's Estate",d:'out',x:-18,y:42,type:'estate',ex:8.6,pin:3.2},
 {id:'syndicate',name:'Syndicate Government Block',d:'belle',x:70,y:67,type:'gov',ex:2.7,pin:3.2},
 {id:'hospital',name:"Children's Hospital",d:'junction',x:93,y:83,h:3.4,w:2,dp:1.5,c:'#dfe9f2',pin:3.2},
 {id:'dollhouse',name:'The Dollhouse',d:'junction',x:87.6,y:88.6,h:1.5,former:1,pin:4.4,ver:'civ'},
 {id:'kennels',name:'The Kennels',d:'tin',x:40.941176,y:149.735294,type:'kennels',ex:2,pin:3.2},
 {id:'unveiling',name:'The Unveiling',d:'tin',x:49,y:164,type:'open',ex:2.1,note:'event site',pin:3.2},
 {id:'mist',name:'The Mist Den',d:'slag',x:36,y:119,h:1.8,former:1,pin:3.2},
 {id:'dragon',name:"The Dragon's Mansion",d:'out',x:4,y:4,type:'dragon',ex:6.6,pin:3.2},
 // ver:'url' = only exists in the later (URL) version of the map
 {id:'landho',name:'Land Ho!',d:'piers',x:131.89,y:168.67,type:'landho',ex:.1,pin:3.2,ver:'url',note:'yachting club'},
 {id:'luckygem',name:'The Lucky Gem',d:'junction',x:87.8,y:89.2,type:'sapphire',ex:.1,pin:2,ver:'url'},
 {id:'highnote',name:'High Note',d:'sky',x:57.2,y:93.2,ex:.1,pin:2,ver:'url',note:'club'},
 // ex:0 = clears nothing at load (these clear their own footprint in URL only)
 {id:'venere',name:'Villa de Venere',d:'lv',x:127,y:88.6,ex:0,pin:2.4,ver:'url',note:'club'},
 {id:'nest',name:'The Safyre Nest',d:'piers',x:153.44,y:145.42,ex:0,pin:3.2,ver:'url',note:'resort',own:'all'}];
const LMXY=id=>{const l=LM.find(q=>q.id===id);return[l.x,l.y];},APT=LM.find(l=>l.id==='airport'),AP=(dx,dy)=>[APT.x+dx,APT.y+dy];
// The Underpark (URL): Tin Yard, on its northern side toward Slag Town — placed clear of the Kennels and the Unveiling
(()=>{const g=id=>LM.find(l=>l.id===id),kn=g('kennels'),un=g('unveiling'),mi=g('mist');if(!kn||!un||!mi)return;
 const cx=(kn.x+un.x)/2,cy=(kn.y+un.y)/2,dx=mi.x-cx,dy=mi.y-cy,dl=Math.hypot(dx,dy)||1,px=-dy/dl,py=dx/dl;let best=[cx,cy],bs=-1e9;
 for(let t=.2;t<=.46;t+=.02)for(let o=-4;o<=4;o+=.5){const X=cx+dx*t+px*o,Y=cy+dy*t+py*o,m=Math.min(Math.hypot(X-kn.x,Y-kn.y),Math.hypot(X-un.x,Y-un.y)),
  s=Math.min(m,6.5)*1.5-Math.abs(t-.36)*10-Math.abs(o)*.25+(cy-Y)*.12;if(s>bs){bs=s;best=[X,Y];}}
 LM.push({id:'underpark',name:'The Underpark',d:kn.d,x:+best[0].toFixed(1),y:+best[1].toFixed(1),ex:.1,pin:2,ver:'url',note:'club'});})();
// Glitch & Garden (URL): the Old Playground and Petite Pleasures, refurbished — the old names become CIV-only
(()=>{const g=id=>LM.find(l=>l.id===id),P=g('playground'),Q=g('petite');if(!P||!Q)return;P.ver='civ';Q.ver='civ';
 LM.push({id:'glitchgarden',name:'Glitch & Garden',d:P.d,x:+((P.x+Q.x)/2).toFixed(1),y:+((P.y+Q.y)/2).toFixed(1),ex:.1,pin:2,ver:'url',note:'club'});})();
// Bedtime (URL): the Piers, south side — exact spot is picked at build time from the Piers' own buildings
(()=>{const s=LM.find(l=>l.id==='sunday');if(!s)return;LM.push({id:'bedtime',name:'Bedtime',d:s.d,x:s.x,y:s.y+4,ex:.1,pin:2,ver:'url',note:'club',fix:[123.7494219977627,170.91047437426815,-0.8713267984897847,-0.4907031793595209]});})();
// The Dragon's Mansion: a dark walled compound on the hills, facing south toward the city
