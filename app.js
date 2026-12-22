function paint(){const t=T[L];document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
 nav.hidden=!ME;if(ME)nav.innerHTML=[['home',t.tHome],['lessons',t.tLessons],['page',t.tPage],['reels',t.tReels],['cert',t.tCert]].map(([k,l])=>`<button data-t="${k}" ${k===tab?'aria-current="page"':''}>${svg(I[k])}${l}</button>`).join('');draw(t)}
const show=f=>{draw=f;paint()};
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{if(Reel.busy())return;L=b.dataset.l;st.set('sj-lang',L);paint()});
nav.onclick=e=>{const b=e.target.closest('[data-t]');if(b)go(b.dataset.t)};
m.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go,b.dataset.id)});
const VIEW={home,lessons,page,reels:()=>Reel.draw(),cert};
function go(k,id,quiet){if(Reel.busy()||!VIEW[k])return;tab=k;LESSON=id?+id:null;if(!quiet)history.pushState({k,id},'','members.html#k='+KEY+'&t='+k);show(VIEW[k]);scrollTo(0,0)}
addEventListener('popstate',e=>{if(ME)go(e.state?.k||'home',e.state?.id,1)});

// The brow: curved hair strokes between a lower and an upper edge. Filled strokes show progress.
function brow(p){const N=52,f=x=>x.toFixed(1);let s='';
 const arch=u=>104-58*Math.sin(Math.PI*Math.pow(u,.9)*.70),thick=u=>u<.6?27-3*u:25.2*Math.pow((1-u)/.4,.8)+1.5;
 for(let i=0;i<N;i++){const u=i/(N-1),x=16+u*284,lo=arch(u)+(u<.12?(.12-u)*24:0),t=thick(u),on=(i+1)/N<=p+.001?' class="on"':'',r=7+26*Math.pow(u,.7),j=(i*7%5-2)*.9;
  const up=u<.1?1.02:.8;s+=`<path${on} d="M${f(x)} ${f(lo+j)}Q${f(x+r*.18)} ${f(lo-t*up*.62)} ${f(x+r)} ${f(arch(Math.min(1,u+r/284))-t*up+j*.4)}"/>`;
  if(i%2&&u>.08&&u<.93)s+=`<path${on} d="M${f(x-2)} ${f(lo-t+j)}Q${f(x+r*.7)} ${f(lo-t*.92)} ${f(x+r*1.25)} ${f(arch(Math.min(1,u+r*1.25/284))-t*.42)}"/>`}
 return `<svg class="brow" viewBox="0 0 330 128" aria-hidden="true"><path class="g" d="M16 4V124M212 4V124M316 4V124"/>${s}</svg>`}
const IMG=['ba1','ba3','ba5','ba4','ba2','w2','w6'];
const stats=()=>{const r=ME.videos.filter(v=>v.required);return{r,n:r.filter(v=>ME.done.includes(v.id)).length,next:r.find(v=>!ME.done.includes(v.id))}};
const title=v=>esc(v['title_'+L]||v.title_en);
const fg=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))>150?'#1d1b1b':'#fff'};
const arr=x=>Array.isArray(x)?x:[],cols=p=>{const c=arr(p?.colors).map(c=>c.hex).filter(h=>/^#[0-9a-f]{6}$/i.test(h));return c.length?c:['#c9a3a0','#242424','#efe3e0']};

function home(t){const s=stats(),weekly=ME.videos.find(v=>!v.required),left=s.r.length-s.n,lp=ME.plans[0],mc=lp&&cols(lp.plan),first=ME.name.replace(/\(.*?\)/,'').trim().split(' ')[0];
 m.innerHTML=`<section class="stack"><h1>${t.hey} ${esc(first)}</h1>${brow(s.r.length?s.n/s.r.length:0)}
 ${s.r.length?`<div class="big"><b>${s.n} ${t.of} ${s.r.length}</b><span>${t.watched}</span></div>${s.next?`<button class="btn" data-go="lessons" data-id="${s.next.id}">${s.n?t.cont+': '+title(s.next):t.begin}</button>`:`<p>${t.allDone}</p>`}<p class="small">${t.browNote}</p>`:`<div><h2>${t.soon}</h2><p>${t.soonp}</p></div>`}</section>
 <button class="pic" data-go="reels"><img src="w6.jpg" alt=""><div><h2>${t.ve}</h2><p>${t.rs}</p><span class="pips">${ME.reelsLeft<=3?[0,1,2].map(i=>`<i class="${i<ME.reelsLeft?'y':''}"></i>`).join(''):''}<span>${ME.reelsLeft} ${t.rl}</span></span></div></button>
 <button class="split" data-go="page"><span><h2>${t.ai}</h2><p>${t.ps}</p></span><span class="mini" aria-hidden="true">${[0,1,2,3,4,5,6,7,8].map(i=>mc?`<i style="background:${mc[(i*2+(i/3|0))%mc.length]}"></i>`:`<img src="${['ba4','w2','ba1','w6','ba5','g3','ba3','w8','ba2'][i]}.jpg" alt="">`).join('')}</span></button>
 <div class="rows">${weekly?`<button class="row" data-go="lessons" data-id="${weekly.id}">${svg(I.lessons)}<span><h3>${title(weekly)}</h3><small>${t.newest}</small></span>${svg(I.go,'flip')}</button>`:''}
 <button class="row" data-go="cert">${svg(I.cert)}<span><h3>${t.cert}</h3><small>${ME.cert?t.view:!s.r.length?t.lockSoon:left?t.locked.replace('{n}',left):t.ready}</small></span>${svg(I.go,'flip')}</button>
 <a class="row" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t.link+location.origin+location.pathname+'#k='+KEY)}">${svg(I.link)}<span><h3>${t.sv}</h3><small>${t.keepS}</small></span>${svg(I.go,'flip')}</a>
 <div class="row">${svg(I.cal)}<span><h3>${t.account}</h3><small>${t.until} ${date(ME.until)}</small></span>${Date.parse(ME.until)-Date.now()<30*864e5?`<button class="btn s o" id="rn">${t.renew}</button>`:''}</div></div>`;
 if($('rn'))$('rn').onclick=()=>buy('','early')}

function lessons(t){const v=ME.videos.find(x=>x.id===LESSON);if(v)return lesson(t,v);
 const row=(x,i)=>{const d=ME.done.includes(x.id);return `<button class="row" data-go="lessons" data-id="${x.id}"><span class="th" style="flex:none"><img src="${IMG[i%7]}.jpg" alt="">${svg(d?I.ok:I.play)}</span><span><h3>${title(x)}</h3><small>${d?t.ok:x.required?'':date(x.added)}</small></span></button>`};
 const r=ME.videos.filter(x=>x.required),w=ME.videos.filter(x=>!x.required);
 m.innerHTML=`<h1>${t.tLessons}</h1>`+(ME.videos.length?`${r.length?`<section><h2 style="margin-bottom:12px">${t.main}</h2><div class="rows">${r.map(row).join('')}</div></section>`:''}${w.length?`<section><h2 style="margin-bottom:12px">${t.weekly}</h2><div class="rows">${w.map(row).join('')}</div></section>`:''}`
 :`<p>${t.soonp}</p><div class="rows">${t.lessonsN.map((n,i)=>`<div class="row"><span class="th k" style="flex:none"><img src="${IMG[i]}.jpg" alt="">${svg(I.lock)}</span><span><h3>${n}</h3><small>${t.up}</small></span></div>`).join('')}</div>`)}
function lesson(t,v){const d=ME.done.includes(v.id),list=ME.videos,nx=list[list.indexOf(v)+1];
 m.innerHTML=`<button class="back" data-go="lessons">${svg(I.back,'flip')}${t.tLessons}</button><iframe class="player" src="${esc(v.url)}" allow="fullscreen;encrypted-media;picture-in-picture" allowfullscreen title="${title(v)}"></iframe><h1>${title(v)}</h1><div id="lb" class="stack"><button class="btn ${d?'o':''}" id="w" ${d?'disabled':''}>${d?t.ok:t.done}</button>${v.required?`<div id="bw">${brow(stats().n/stats().r.length)}</div>`:''}${nx?`<button class="btn o" data-go="lessons" data-id="${nx.id}">${t.next}: ${title(nx)}</button>`:''}</div>`;
 $('w').onclick=async()=>{const b=$('w');b.disabled=true;try{await api('/done',{video:v.id});ME.done.push(v.id);b.textContent=t.ok;b.className='btn o';if($('bw')){const s=stats(),ls=[...$('bw').querySelectorAll('path:not(.g)')],f=brow(s.n/s.r.length).split('<path').slice(2);ls.forEach((l,i)=>f[i]?.startsWith(' class="on"')&&setTimeout(()=>l.classList.add('on'),i*12))}}catch{b.disabled=false}}}

function page(t){const saved=ME.plans.length?`<section><h2 style="margin-bottom:10px">${t.saved}</h2><div class="chips strip">${ME.plans.map((p,i)=>`<button class="btn s ${p.plan===PLAN?'':'o'}" data-s="${i}">${esc(p.studio)}, ${date(p.created)}</button>`).join('')}</div></section>`:'';
 if(PLAN){plan(t,saved)}else{const f=JSON.parse(st.get('sj-form')||'{}');
 m.innerHTML=`<h1>${t.ai}</h1><p>${t.ais}</p>${saved}<form id="g"><div><label class="l" for="gs">${t.studio}</label><input type="text" id="gs" required maxlength="60" value="${esc(f.studio)}"></div><div><label class="l" for="gc">${t.city}</label><input type="text" id="gc" maxlength="60" value="${esc(f.city)}"></div>
 <fieldset><legend>${t.serv}</legend><div class="chips">${t.servs.map((x,i)=>`<label><input type="checkbox" name="sv" value="${x}" ${arr(f.sv).includes(i)?'checked':''}>${x}</label>`).join('')}</div></fieldset><div><label class="l" for="gv">${t.addServ}</label><input type="text" id="gv" maxlength="150" value="${esc(f.more)}"></div>
 <fieldset><legend>${t.style}</legend><div class="chips">${t.styles.map((x,i)=>`<label><input type="radio" name="sy" value="${x}" ${(f.sy||0)===i?'checked':''}>${x}</label>`).join('')}</div></fieldset><div class="msg" id="ge" role="alert"></div><button class="btn">${t.go}</button></form>`;
 $('g').onsubmit=async e=>{e.preventDefault();const bx=[...m.querySelectorAll('[name=sv]')],ry=[...m.querySelectorAll('[name=sy]')],services=[...bx.filter(x=>x.checked).map(x=>x.value),$('gv').value.trim()].filter(Boolean).join(', ');if(!services)return $('ge').textContent=t.pick;
  const b={studio:$('gs').value,city:$('gc').value,services,style:ry.find(x=>x.checked)?.value||'',lang:L};st.set('sj-form',JSON.stringify({studio:b.studio,city:b.city,sv:bx.flatMap((x,i)=>x.checked?[i]:[]),more:$('gv').value,sy:ry.findIndex(x=>x.checked)}));
  Reel.lock(1);let n=0;const steps=[t.w1,t.w2,t.w3];m.innerHTML=`<h1 id="ws" role="status">${steps[0]}</h1>${brow(0)}<p>${t.busy}</p>`;scrollTo(0,0);const ls=[...m.querySelectorAll('.brow path:not(.g)')],tm=setInterval(()=>{n++;ls.forEach((l,i)=>l.classList.toggle('on',i<=n*3));$('ws').textContent=steps[n<6?0:n<20?1:2]},900);
  let er;try{const r=await api('/page-builder',b);PLAN=r.plan;PSTUDIO=b.studio;ME.plans.unshift({created:new Date().toISOString().slice(0,10),studio:b.studio,plan:PLAN})}catch(x){er=x}clearInterval(tm);Reel.lock(0);paint();scrollTo(0,0);if(er)$('ge').textContent=errText(er)}}
 m.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const p=ME.plans[+b.dataset.s];PLAN=p.plan;PSTUDIO=p.studio;paint();scrollTo(0,0)})}
function plan(t,saved){const p=PLAN,c=cols(p),posts=arr(p.posts);let cur=0;
 m.innerHTML=`<h1>${esc(PSTUDIO)}</h1><p>${t.check}</p><div class="ig" dir="auto"><div class="igh"><span class="av" style="background:${c[0]};color:${fg(c[0])}">${esc([...PSTUDIO][0]||'')}</span><h2>${esc(PSTUDIO)}</h2></div><p class="igb">${esc(p.bio)}</p><div class="hls">${arr(p.highlights).map((h,i)=>`<span><i style="background:${c[i%c.length]};box-shadow:0 0 0 1.5px ${c[0]}"></i>${esc(h)}</span>`).join('')}</div><div class="igg">${posts.map((x,i)=>{const h=c[(i*2+(i/3|0))%c.length];return `<button data-p="${i}" style="background:${h};color:${fg(h)}">${esc(x.idea)}</button>`}).join('')}</div></div>
 <p class="small">${t.tap}</p><div class="cap" id="cp" dir="auto" aria-live="polite"></div><div class="two"><button class="btn o" id="cb">${t.copyBio}</button><button class="btn o" id="ct">${t.copyTags}</button></div>
 <section class="stack" style="gap:12px"><h2>${t.col}</h2><div class="chips">${arr(p.colors).map(x=>`<span style="display:flex;gap:8px;align-items:center;margin-inline-end:10px"><i class="dot" style="background:${/^#[0-9a-f]{6}$/i.test(x.hex)?x.hex:'#ccc'}"></i>${esc(x.name)} ${esc(x.hex)}</span>`).join('')}</div></section>
 <section><h2 style="margin-bottom:10px">${t.reels}</h2><div class="rows">${arr(p.reels).map(x=>`<div class="row" dir="auto">${svg(I.reels)}<span><h3>${esc(x.hook)}</h3><small>${esc(Array.isArray(x.shots)?x.shots.join(' / '):x.shots)}</small></span></div>`).join('')}</div></section><button class="btn" id="np">${t.newPlan}</button>${saved}`;
 const pick=i=>{cur=i;m.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===i));$('cp').innerHTML=`<h3>${esc(posts[i]?.idea)}</h3><p>${esc(posts[i]?.caption)}</p><button class="btn s">${t.copyCap}</button>`;$('cp').querySelector('button').onclick=e=>copyTo(e.target,posts[cur].caption)};
 pick(0);m.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pick(+b.dataset.p);$('cp').scrollIntoView({behavior:'smooth',block:'center'})});$('cb').onclick=e=>copyTo(e.target,p.bio);$('ct').onclick=e=>copyTo(e.target,arr(p.hashtags).join(' '));$('np').onclick=()=>{PLAN=null;paint();scrollTo(0,0)}}

function cert(t){const s=stats(),left=s.r.length-s.n,open=s.r.length&&!left;
 m.innerHTML=`<h1>${t.cert}</h1><div class="cert"><div><img src="logo.jpg" alt=""><b>${t.cName}</b><i id="cy">${esc(ME.cert?.name||t.yn)}</i><small>${t.cFor}</small></div></div>
 ${ME.cert?`<a class="btn" href="certificate.html?no=${esc(ME.cert.no)}">${t.view}</a>`:open?`<form id="c"><p>${t.certs}</p><div><label class="l" for="cn">${t.name}</label><input type="text" id="cn" required maxlength="60"></div><div class="msg" id="ce" role="alert"></div><button class="btn">${t.get}</button></form>`:`${s.r.length?brow(s.n/s.r.length):''}<div><h2>${s.r.length?t.locked.replace('{n}',left):t.lockSoon}</h2></div><button class="btn o" data-go="lessons">${t.tLessons}</button>`}`;
 if($('c')){$('cn').oninput=()=>$('cy').textContent=$('cn').value||t.yn;$('c').onsubmit=async e=>{e.preventDefault();try{const r=await api('/certificate',{name:$('cn').value});location.href='certificate.html?no='+encodeURIComponent(r.no)}catch(x){$('ce').textContent=errText(x)}}}}

function buy(note,rn){const early=rn==='early';if(!early)ME=null;show(t=>{m.innerHTML=`<h1>${rn?t[early?'renew':'expired']:t.h}</h1>${brow(1)}<p>${rn?(early?t.until+' '+date(ME.until):t.exs):t.s}</p><div class="big"><b>${t.price}</b></div><p class="small">${t.norenew}</p><form id="f"><div><label class="l" for="n">${t.name}</label><input type="text" id="n" required maxlength="80" autocomplete="name"></div><div><label class="l" for="p">${t.phone}</label><input id="p" required type="tel" dir="ltr" autocomplete="tel" placeholder="+971"></div><div class="msg" id="e" role="alert">${note?esc(t[note]):''}</div><button class="btn">${t.pay}</button><p class="small">${t.priv}</p></form><p class="small">${t.have} <a href="https://wa.me/${WA}">WhatsApp</a></p>`;
 $('f').onsubmit=async e=>{e.preventDefault();const b=m.querySelector('form .btn');b.disabled=true;try{const r=await api('/checkout',{name:$('n').value,phone:$('p').value});st.set('sj-pi',r.pi);location.href=r.url}catch(x){b.disabled=false;$('e').textContent=errText(x)}}})}
async function activate(pi,tries=6){show(t=>{m.innerHTML=`<h1>${t.wait}</h1>`});
 try{for(;tries--;){const r=await api('/activate',{pi});if(r.key){KEY=r.key;st.set('sj-key',KEY);st.set('sj-pi',null);return load()}if(r.status==='failed'||r.status==='canceled')return buy('cancel');await new Promise(z=>setTimeout(z,2000))}}catch(e){if(e.message==='no_order')return buy()}
 show(t=>{m.innerHTML=`<h1>${t.pend}</h1><button class="btn" id="a">${t.again}</button><p><a href="https://wa.me/${WA}">WhatsApp</a></p>`;$('a').onclick=()=>activate(pi)})}
async function load(){try{ME=await api('/me');st.set('sj-key',KEY);if(!VIEW[tab])tab='home';history.replaceState({k:tab},'','members.html#k='+KEY+'&t='+tab);show(VIEW[tab])}catch(e){if(e.message==='expired')return buy('',1);if(e.message==='bad_link'){st.set('sj-key',null);KEY=null;return buy('bad_link')}if(!['err','server_error'].includes(e.message))console.error(e);show(t=>{m.innerHTML=`<p class="msg">${t.err}</p><button class="btn" id="a">${t.again}</button>`;$('a').onclick=load})}}
(async()=>{
 if(q.get('pi'))return activate(q.get('pi'));
 // The buyer may have paid and closed the tab before coming back: check quietly before offering to pay again.
 const p=st.get('sj-pi');if(p)try{const r=await api('/activate',{pi:p});if(r.key){KEY=r.key;st.set('sj-pi',null)}}catch(e){if(e.message==='no_order')st.set('sj-pi',null)}
 if(KEY)return load();buy(q.get('cancel')||q.get('failed')?'cancel':'');
})();
