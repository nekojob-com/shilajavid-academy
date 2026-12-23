// Students send photos of their work; Shila answers in admin.html and the reply appears here.
let WK=[],wkErr='',wkBusy=false;const wkPics={};
async function shrink(f){const url=URL.createObjectURL(f),i=new Image();try{i.src=url;await i.decode();for(let max=1400,q=.84;;max*=.85,q-=.04){const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',q);if(d.length<520000)return d}}finally{URL.revokeObjectURL(url)}}
const wkNew=()=>ME.work.some(w=>w.reply&&!w.seen);
function work(t){const card=w=>`<article class="cap wk" data-w="${w.id}"><p class="small">${date(w.created)}</p>${w.note?`<p dir="auto">${esc(w.note)}</p>`:''}<div class="shots three" data-ph="${w.id}">${wkPics[w.id]?wkPics[w.id].map((p,i)=>`<a class="shot" href="${p}" download="${w.id}-${i+1}.jpg"><img src="${p}" alt="${t.wkPhoto} ${i+1}"></a>`).join(''):`<button class="btn s o" data-show="${w.id}">${t.wkShow}</button>`}</div>
  ${w.reply?`<div class="rep"><img src="logo.jpg" alt=""><div><h3>${t.wkShila}</h3><b class="vd ${w.verdict}">${svg(w.verdict==='good'?I.ok:I.brow)}${w.verdict==='good'?t.wkGood:t.wkMore}</b><p dir="auto">${esc(w.reply_t||w.reply)}</p>${w.reply_t?`<details><summary>${t.wkAuto}. ${t.wkOrig}</summary><p dir="auto">${esc(w.reply)}</p></details>`:''}</div></div>`:`<p class="made">${t.wkWait}</p>`}
  <button class="lk" data-del="${w.id}">${t.wkDel}</button></article>`;
 m.innerHTML=`<button class="back" data-go="home">${svg(I.back,'flip')}${t.tHome}</button><div><h1>${t.wkT}</h1><p style="margin-top:8px">${t.wkS}</p></div>
 <form id="wf" class="stack"><div class="shots three">${WK.map((p,i)=>`<div class="shot"><img src="${p}" alt="${t.wkPhoto} ${i+1}"><button type="button" data-x="${i}" aria-label="${t.wkDel} ${i+1}">✕</button></div>`).join('')}${WK.length&&WK.length<3?`<label class="drop sm">${svg('<path d="M12 5v14M5 12h14"/>')}<input type="file" accept="image/*" multiple aria-label="${t.wkAdd}"></label>`:''}</div>
 ${WK.length?'':`<label class="drop">${svg(I.brow)}<h2>${t.wkAdd}</h2><p>${t.wkAddP}</p><input type="file" accept="image/*" multiple></label>`}
 <div><label class="l" for="wn">${t.wkNote}</label><textarea id="wn" rows="3" maxlength="600" placeholder="${t.wkPh}"></textarea></div><div class="msg" id="we" role="alert">${esc(wkErr)}</div><button class="btn" ${ME.workLeft?'':'disabled'}>${t.wkSend}</button><p class="small">${t.wkPriv}</p><p><b>${ME.workLeft} ${t.wkLeft}</b></p></form>
 ${ME.work.length?`<h2>${t.wkMine}</h2>${ME.work.map(card).join('')}`:''}`;
 $('wn').value=st.get('sj-wn')||'';$('wn').oninput=e=>st.set('sj-wn',e.target.value);
 m.querySelectorAll('#wf [type=file]').forEach(x=>x.onchange=async()=>{wkErr='';for(const f of[...x.files].slice(0,3-WK.length))try{WK.push(await shrink(f))}catch{wkErr=t.wkBad+f.name}if(tab==='work')paint()});
 m.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{WK.splice(+b.dataset.x,1);paint()});
 $('wf').onsubmit=async e=>{e.preventDefault();if(wkBusy)return;if(!WK.length)return $('we').textContent=t.wkNone;wkBusy=true;const b=$('wf').querySelector('.btn');b.disabled=true;
  try{const r=await api('/work',{note:$('wn').value,photos:WK,lang:L});wkPics[r.work.id]=WK;ME.work.unshift(r.work);ME.workLeft=r.left;WK=[];wkErr='';st.set('sj-wn',null);if(tab==='work'){paint();const n=document.createElement('p');n.className='made';n.setAttribute('role','status');n.textContent=t.wkSent;m.querySelector('.wk').before(n);n.scrollIntoView({block:'center'})}}
  catch(x){wkErr=errText(x);if(tab==='work')paint()}wkBusy=false};
 const load=async id=>{try{wkPics[id]=(await api('/work/photos',{id})).photos;if(tab==='work'){const y=scrollY;paint();scrollTo(0,y)}}catch{}};
 m.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{b.disabled=true;load(+b.dataset.show)});
 m.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!b.dataset.s){b.dataset.s=1;b.textContent=t.wkSure;return}b.disabled=true;const id=+b.dataset.del;try{await api('/work/delete',{id});ME.work=ME.work.filter(w=>w.id!==id);delete wkPics[id];paint()}catch{b.disabled=false}});
 if(wkNew())api('/work/seen',{}).then(()=>ME.work.forEach(w=>{if(w.reply)w.seen=1})).catch(()=>{})}
