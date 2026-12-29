'use strict';
// District groups and neighbourhoods: position, look and layout (their text lives in lore.js)
// ---------------- DATA ----------------
const GROUPS={
 RLD:{name:'The Red-Light District',col:'#ff3da5'},
 RES:{name:'The Residential Zones',col:'#6f95ff'},
 DOCK:{name:'Dockside',col:'#ffae3d'},
 DOWN:{name:'Downtown',col:'#3de0ff'},
 DEAD:{name:'Dead-End',col:'#d08a5c'}
};
const D=[
{key:'coffer',num:'1',name:'The Coffer',g:'RLD',col:'#ff2e93',seeds:[[104,131]],w:60,st:[2.4,.1,.32],h:[2.4,6.2],p:.95,k:2,f:.86,neon:.7,peak:[104,131,1.7,160],lh:16,sty:'neon',win:[.75,2,.32]},
{key:'bottom',num:'2',name:'Bottom Heap',g:'RLD',col:'#ff5468',seeds:[[102,162]],w:-100,st:[2.2,-.22,.3],h:[1.6,4.2],p:.9,k:2,f:.86,neon:.6,lh:8,sty:'neon',win:[.7,2,.3]},
{key:'greenway',num:'3',name:'Greenway',g:'RLD',col:'#39e07a',seeds:[[110,107]],w:0,st:[2.8,.35,.38],h:[.8,2.2],p:.5,k:2,f:.8,neon:.15,lh:6,sty:'green',win:[.55,0,.3]},
{key:'piers',num:'4',name:'The Piers',g:'RLD',col:'#ff8ad8',seeds:[],st:[2.2,Math.PI/4,.3],h:[2,7],p:.8,k:1,f:.82,neon:.65,lh:10,sty:'neon',win:[.72,0,.3]},
{key:'shambles',num:'5',name:'Shambles',g:'RLD',col:'#b54dff',seeds:[[71,120],[72,142],[78,166]],w:60,st:[2,-.14,.26],h:[1.3,3.8],p:.92,k:2,f:.88,neon:.4,lh:7,sty:'neon',win:[.6,2,.28]},
{key:'oak',num:'6',name:'Oak-Mount',g:'RES',col:'#8fb3ff',seeds:[[108,59]],w:0,st:[3.4,.3,.26],h:[.6,1.4],p:.55,k:2,f:.62,lh:5,sty:'house',win:[.5,0,.35]},
{key:'narrows',num:'7',name:'The Narrows',g:'RES',col:'#5d74f0',seeds:[[140,65],[156,71],[170,75]],w:0,st:[1.5,.55,.16],h:[1.1,3],p:.95,k:1,f:.9,lh:6,sty:'apt',win:[.55,0,.26]},
{key:'lr',num:'8',short:'L-R',name:'Little Rio',g:'RES',col:'#b19bff',sub:1,seeds:[[114,75]],w:-280,st:[2,.2,.24],h:[1,2.6],p:.9,k:2,f:.86,lh:4,sty:'apt',win:[.6,0,.28]},
{key:'lv',num:'8',short:'L-V',name:'Little Venice',g:'RES',col:'#4fc3f7',sub:1,seeds:[[116,88]],w:-280,st:[1.9,.42,.24],h:[1,2.6],p:.9,k:2,f:.86,lh:4,sty:'apt',win:[.6,0,.28]},
{key:'lp',num:'8',short:'L-P',name:'Little Palma',g:'RES',col:'#7dd3c0',sub:1,seeds:[[125,81]],w:-280,st:[2,-.1,.24],h:[1,2.6],p:.9,k:2,f:.86,lh:4,sty:'apt',win:[.6,0,.28]},
{key:'sow',num:'9',name:'South-of-Wharf',short:'S-O-W',g:'RES',col:'#6a72c9',seeds:[[133,121],[148,119]],w:20,st:[1.8,.05,.2],h:[2,4.8],p:.95,k:1,f:.9,lh:8,sty:'apt',win:[.22,3,.26]},
{key:'out',num:'10',name:'The Outskirts',g:'RES',col:'#86b06f',seeds:[],st:[9,.15,.24],h:[.5,.95],p:.42,k:1,f:.26,lh:4,sty:'house',win:[.45,0,.38]},
{key:'fingers',num:'11',name:'The Fingers',g:'DOCK',col:'#ffae3d',seeds:[],st:[2.6,0,.3],h:[.6,1.3],p:.85,k:1,f:.88,lh:5,sty:'dock',win:[.06,1,.4]},
{key:'canals',num:'12',name:'The Canals',g:'DOCK',col:'#ffd166',seeds:[[140,97],[160,91]],w:0,st:[2.4,.04,.28],h:[1.1,2.8],p:.85,k:2,f:.86,lh:6,sty:'canal',win:[.32,0,.3]},
{key:'belle',num:'13',name:'Belle Plaza',g:'DOWN',col:'#3de0ff',seeds:[[70,67]],w:0,st:[3,0,.42],h:[3,7.5],p:.85,k:1,f:.78,peak:[70,67,1.4,200],lh:12,sty:'tower',win:[.55,1,.36]},
{key:'sky',num:'14',name:'Skyblock',g:'DOWN',col:'#19a7e6',seeds:[[57,92]],w:0,st:[2.6,0,.42],h:[4,12],p:.92,k:1,f:.74,peak:[58,92,1.5,180],pow:1,lh:22,sty:'tower',win:[.5,1,.34]},
{key:'junction',num:'15',name:'The Junction',g:'DOWN',col:'#9be8f2',seeds:[[92,84]],w:0,st:[2.4,.2,.3],h:[1.4,3.8],p:.85,k:2,f:.84,lh:7,sty:'apt',win:[.5,0,.3]},
{key:'tin',num:'16',name:'The Tin Yard',g:'DEAD',col:'#d08a5c',seeds:[[40,151],[54,172]],w:0,st:[2.3,-.3,.22],h:[.8,2.2],p:.62,k:1,f:.86,lh:6,sty:'factory',win:[.03,3,.45]},
{key:'slag',num:'17',name:'Slag Town',g:'DEAD',col:'#a87a6a',seeds:[[39,115]],w:0,st:[1.4,.25,.16],h:[1.8,5.5],p:.97,k:1,f:.92,lh:9,sty:'apt',win:[.3,3,.26]},
{key:'nick',num:'18',name:'Saint-Nicholas-Of-Myra',g:'RES',col:'#9ccbe6',seeds:[],w:0,st:[1000,0,-600],h:[.3,.55],p:.9,k:1,f:.5,lh:3,sty:'house',win:[.55,0,.24]}
];
const ID={};D.forEach((d,i)=>ID[d.key]=i);
const FNG=ID.fingers,OUT=ID.out,PIERS=ID.piers,NICK=ID.nick;
const SEEDS=[];D.forEach((d,i)=>d.seeds.forEach(s=>SEEDS.push({x:s[0],y:s[1],w:d.w||0,id:i})));
