'use strict';
// ---------------- INFO / LEGEND ----------------
const chip=i=>`<span class="chip" data-id="${i}" style="--c:${D[i].col}">${D[i].name}</span>`;
const byNum=(a,b)=>(+D[a].num-+D[b].num)||(a-b);
function infoDefault(){info.innerHTML=`<div class="eyebrow">WELCOME TO</div><h2 class="big">Blissport</h2><p>The city never sleeps. Click any neighborhood on the map, a floating label, or an entry in the legend to explore it. Landmarks are marked with glowing pins — zoom in to read their names.</p><h3>Districts</h3><div class="glist">${Object.keys(GROUPS).map(k=>`<div class="gi" data-g="${k}" style="color:${GROUPS[k].col}"><i style="background:${GROUPS[k].col}"></i><b style="color:#fff">${GROUPS[k].name}</b><span>${new Set(D.filter(d=>d.g===k).map(d=>d.num)).size}</span></div>`).join('')}</div>`;}
function head(badge,col,g,title){return`<div class="ih"><span class="badge" style="background:${col};box-shadow:0 0 18px ${col}88">${badge}</span><div><div class="grp" style="color:${GROUPS[g].col}">${GROUPS[g].name}</div><h2>${title}</h2></div><button class="x" title="Close">✕</button></div>`;}
function infoDistrict(id){const d=D[id],lms=LM.filter(l=>l.d===d.key&&(!l.ver||l.ver===VER.cur)),nb=[...ADJ[id]].filter(e=>e!==id).sort(byNum);
 info.innerHTML=head(d.sub?d.short:d.num,d.col,d.g,d.name+(d.short&&!d.sub?` <small>(${d.short})</small>`:''))+
 (d.sub?`<div class="note">Part of the <a data-sel="enc">Latin Enclaves</a> (8)</div>`:'')+`<p>${LORE.districts[d.key]}</p>`+
 (lms.length?`<h3>Landmarks</h3><ul class="lml">${lms.map(l=>`<li data-lm="${l.id}" class="${l.former?'former':''}" style="--c:${l.former?'#9aa0b8':d.col}">${l.name}${l.former?' (former)':''}${l.note?` (${l.note})`:''}</li>`).join('')}</ul>`:'')+
 `<h3>Borders</h3><div class="chips">${nb.map(chip).join('')}</div>`;}
function infoGroup(g){const ids=D.map((d,i)=>d.g===g?i:-1).filter(i=>i>=0).sort(byNum);
 info.innerHTML=head('◆',GROUPS[g].col,g,GROUPS[g].name)+`<p>${LORE.groups[g]}</p><h3>Neighborhoods</h3><div class="chips">${ids.map(chip).join('')}</div>`;}
function infoEnc(){info.innerHTML=head('8','#6f95ff','RES','The Latin Enclaves')+`<p>Not a neighborhood in itself but a region broken up into three smaller ones, each with a diaspora from a different Latin country, pushed right up against each other.</p><h3>Neighborhoods</h3><div class="chips">${ENC.map(chip).join('')}</div>`;}
function buildLegend(){let h='';for(const k in GROUPS){const g=GROUPS[k];h+=`<div class="gh" data-g="${k}" style="color:${g.col}"><i style="background:${g.col}"></i>${g.name}</div>`;let enc=false;
 D.forEach((d,i)=>{if(d.g!==k)return;if(d.sub){if(enc)return;enc=true;h+=`<div class="li" data-sel="enc"><span class="num" style="background:${g.col}">8</span><span>Latin Enclaves</span><span class="subs">${ENC.map(j=>`<span class="sc" data-id="${j}" style="color:${D[j].col}"><span>${D[j].short}</span></span>`).join('')}</span></div>`;return;}
  h+=`<div class="li" data-id="${i}"><span class="num" style="background:${d.col}">${d.num}</span><span>${d.name}</span></div>`;});}
 legend.innerHTML=h;}
function delegate(e){const t=e.target.closest('[data-id],[data-g],[data-lm],[data-sel],.x');if(!t)return;
 if(t.classList.contains('x')){select([]);infoDefault();}else if(t.dataset.id!=null)selDistrict(+t.dataset.id);else if(t.dataset.g)selGroup(t.dataset.g);else if(t.dataset.lm)focusLM(t.dataset.lm);else if(t.dataset.sel)selEnc();
 if(innerWidth<=760&&t.closest('#legend'))legend.classList.remove('open');}
info.addEventListener('click',delegate);legend.addEventListener('click',delegate);
$('legendBtn').onclick=()=>legend.classList.toggle('open');
