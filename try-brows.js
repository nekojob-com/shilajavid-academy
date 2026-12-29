// Fashion Brows try-on. Everything runs in the visitor's browser: the photo is never sent anywhere.
// 1. MediaPipe finds the face (478 points). 2. The old brow is cleared from the skin. 3. A brow cut from one of
// Shila's own results is placed on the same points, in the chosen pigment and in the light of the photo.
const T={
en:{h:'Try Fashion Brows on your photo',s:'Add a photo of your face and see the style in place of your own brows.',add:'Add your photo',tip:'Look straight at the camera, hair off your forehead, in good light.',after:'After',before:'Before',style:'Brow style',st:['Classic','Airy front','Hair strokes','Bold'],real:'Each style is taken from a real result by Shila Javid.',colour:'Pigment colour',cn:['Light brown','Brown','Dark brown','Charcoal','Black'],adjust:'Adjust the shape',both:'Both brows',left:'Left in photo',right:'Right in photo',sl:{y:'Height',x:'Distance',th:'Thickness',len:'Length',rot:'Tail height',op:'Strength'},reset:'Reset',save:'Save photo',save2:'Save before and after',again:'Use another photo',note:'This is a digital preview. The real shape and colour are decided with your artist and depend on your skin.',priv:'Your photo stays on your device. It is not uploaded or stored.',load:'Preparing the brow tool…',find:'Finding your brows…',noface:'No full face was found. Use a photo that shows the whole face, from the front.',bad:'This picture could not be opened. Try a JPG or PNG photo.',fail:'The tool could not load. Check your connection and try again.',turn:'Your head is turned in this photo, so one brow may look off. A photo from the front works best.',line:'Before and after line',mark:'Digital preview'},
ar:{h:'جرّبي فاشن بروز على صورتك',s:'أضيفي صورة لوجهك وشاهدي الموديل مكان حواجبك.',add:'أضيفي صورتك',tip:'انظري إلى الكاميرا مباشرة، وأبعدي الشعر عن جبينك، في إضاءة جيدة.',after:'بعد',before:'قبل',style:'موديل الحواجب',st:['كلاسيكي','بداية خفيفة','شعرات واضحة','كثيف'],real:'كل موديل مأخوذ من نتيجة حقيقية من عمل شيلا جاويد.',colour:'لون الصبغة',cn:['بني فاتح','بني','بني غامق','فحمي','أسود'],adjust:'تعديل الشكل',both:'الحاجبان',left:'يسار الصورة',right:'يمين الصورة',sl:{y:'الارتفاع',x:'المسافة',th:'السماكة',len:'الطول',rot:'ارتفاع الذيل',op:'قوة اللون'},reset:'إعادة الضبط',save:'حفظ الصورة',save2:'حفظ قبل وبعد',again:'صورة أخرى',note:'هذه معاينة رقمية. الشكل واللون النهائيان يُحدَّدان مع الفنانة ويعتمدان على بشرتك.',priv:'صورتك تبقى على جهازك، ولا يتم رفعها أو حفظها.',load:'جارٍ تجهيز الأداة…',find:'جارٍ تحديد حواجبك…',noface:'لم نجد وجهًا كاملًا. استخدمي صورة تُظهر الوجه كله من الأمام.',bad:'تعذّر فتح هذه الصورة. جرّبي صورة JPG أو PNG.',fail:'تعذّر تحميل الأداة. تحقّقي من الاتصال وحاولي مرة أخرى.',turn:'رأسك مائل في هذه الصورة، فقد لا يظهر أحد الحاجبين بدقة. الصورة من الأمام أفضل.',line:'خط قبل وبعد',mark:'معاينة رقمية'},
hi:{h:'अपनी फ़ोटो पर फ़ैशन ब्रोज़ आज़माएँ',s:'अपने चेहरे की फ़ोटो जोड़ें और अपनी आइब्रो की जगह यह स्टाइल देखें।',add:'अपनी फ़ोटो जोड़ें',tip:'सीधे कैमरे की ओर देखें, बाल माथे से हटाएँ, रोशनी अच्छी हो।',after:'बाद में',before:'पहले',style:'आइब्रो स्टाइल',st:['क्लासिक','हल्की शुरुआत','हेयर स्ट्रोक','घनी'],real:'हर स्टाइल शिला जाविद के असली काम से लिया गया है।',colour:'पिगमेंट का रंग',cn:['हल्का भूरा','भूरा','गहरा भूरा','चारकोल','काला'],adjust:'आकार बदलें',both:'दोनों',left:'फ़ोटो में बाईं',right:'फ़ोटो में दाईं',sl:{y:'ऊँचाई',x:'दूरी',th:'मोटाई',len:'लंबाई',rot:'सिरे की ऊँचाई',op:'गहराई'},reset:'रीसेट',save:'फ़ोटो सेव करें',save2:'पहले और बाद सेव करें',again:'दूसरी फ़ोटो',note:'यह एक डिजिटल झलक है। असली आकार और रंग आर्टिस्ट के साथ तय होते हैं और आपकी त्वचा पर निर्भर करते हैं।',priv:'आपकी फ़ोटो आपके डिवाइस पर ही रहती है। इसे अपलोड या सेव नहीं किया जाता।',load:'टूल तैयार हो रहा है…',find:'आपकी आइब्रो ढूँढी जा रही हैं…',noface:'पूरा चेहरा नहीं मिला। सामने से ली गई पूरे चेहरे की फ़ोटो इस्तेमाल करें।',bad:'यह फ़ोटो नहीं खुली। JPG या PNG फ़ोटो आज़माएँ।',fail:'टूल लोड नहीं हुआ। इंटरनेट देखें और फिर कोशिश करें।',turn:'इस फ़ोटो में सिर मुड़ा हुआ है, इसलिए एक आइब्रो ठीक न दिखे। सामने से ली गई फ़ोटो सबसे अच्छी है।',line:'पहले और बाद की रेखा',mark:'डिजिटल झलक'}};
// Brow pictures: head middle (x,y) and tail tip (x,y) inside each file. To add a style: a new transparent file, its four numbers, and a name in st above.
const STYLES=[[40,138,703,215],[40,138,743,220],[40,115,758,210],[40,172,753,238]];
const COLS=[[122,86,62],[92,62,44],[62,42,32],[48,44,43],[26,22,21]];
const RANGE={y:[-30,30],x:[-30,30],th:[60,150],len:[80,120],rot:[-12,12],op:[40,115]},ZERO={y:0,x:0,th:100,len:100,rot:0,op:100};
const $=i=>document.getElementById(i),get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let L=T[get('sj-lang')]?get('sj-lang'):'en',style=0,col=2,side='both',adj={L:{...ZERO},R:{...ZERO}},face=null,err='',why='',busyKey='';

$('styles').innerHTML=STYLES.map((_,i)=>`<label><input type="radio" name="style" id="style-${i}" ${i?'':'checked'}><img src="brow-style-${i+1}.webp" alt=""><span></span></label>`).join('');
$('cols').innerHTML=COLS.map((c,i)=>`<label style="background:rgb(${c})"><input type="radio" name="col" id="col-${i}" ${i===col?'checked':''}></label>`).join('');
$('sl').innerHTML=Object.entries(RANGE).map(([k,[a,b]])=>`<label><span data-sl="${k}"></span><input type="range" id="sl-${k}" min="${a}" max="${b}" value="${ZERO[k]}"></label>`).join('');
function paint(){const t=T[L];document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);document.querySelectorAll('[data-sl]').forEach(e=>e.textContent=t.sl[e.dataset.sl]);
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));$('styles').querySelectorAll('span').forEach((e,i)=>e.textContent=t.st[i]);
 $('cols').querySelectorAll('input').forEach((e,i)=>e.setAttribute('aria-label',t.cn[i]));$('x').setAttribute('aria-label',t.line);$('err').textContent=err?t[err]+(why?' ('+why+')':''):'';$('bt').textContent=busyKey?t[busyKey]:'';sideUI()}
function sideUI(){document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===side));const a=adj[side==='R'?'R':'L'];for(const k in RANGE)$('sl-'+k).value=a[k]}

/* ---------- the face finder, loaded only when a photo is chosen ---------- */
let finder;const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm/vision_wasm_internal.'; // same version as face-vision.js
const bytes=async(u,on)=>{const r=await fetch(u);if(!r.ok)throw new Error('file '+r.status);const rd=r.body.getReader(),out=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;out.push(value);n+=value.length;on(n)}return new Blob(out)};
const loadFinder=()=>finder??=(async()=>{const got=[0,0],p=i=>n=>{got[i]=n;$('pg').value=Math.min(1,(got[0]+got[1])/17552522)};
 const url=n=>new URL(n,document.baseURI).href;
 const [{FaceLandmarker},eng,mod]=await Promise.all([import('./face-vision.js'),bytes(CDN+'wasm',p(0)),bytes('face-model.bin',p(1))]);
 const blob=URL.createObjectURL(new Blob([eng],{type:'application/wasm'})),wasm=await fetch(blob).then(()=>blob,()=>CDN+'wasm'); // some hosts block blob addresses
 return FaceLandmarker.createFromOptions({wasmLoaderPath:CDN+'js',wasmBinaryPath:wasm},{baseOptions:{modelAssetBuffer:new Uint8Array(await mod.arrayBuffer()),delegate:'CPU'},runningMode:'IMAGE',numFaces:4,minFaceDetectionConfidence:.4});
})().catch(e=>{finder=null;console.error(e);throw e});

const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const ctx=c=>c.getContext('2d',{willReadFrequently:true});
async function open(file){const u=URL.createObjectURL(file);try{const i=new Image;i.src=u;await i.decode();const k=Math.min(1,3000/Math.max(i.naturalWidth,i.naturalHeight)),c=mk(i.naturalWidth*k,i.naturalHeight*k),g=ctx(c);g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(u)}}

// Points of each brow, inner end to outer end. L = left in the photo.
const BROW={L:{up:[107,66,105,63,70],lo:[55,65,52,53,46],eye:[133,159,33]},R:{up:[336,296,334,293,300],lo:[285,295,282,283,276],eye:[362,386,263]}};
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],len=a=>Math.hypot(a[0],a[1]);

async function use(file){if(!file)return;err=why='';face=null;busy('load');
 let pic;try{pic=await open(file)}catch{return stop('bad')}
 let f;try{f=await loadFinder()}catch(e){return stop('fail',e)}
 busy('find');await new Promise(r=>setTimeout(r,30));
 try{
  // A second look with a border helps when the face fills the whole photo.
  const look=c=>{const k=Math.min(1,1280/Math.max(c.width,c.height)),s=mk(c.width*k,c.height*k);ctx(s).drawImage(c,0,0,s.width,s.height);return f.detect(s).faceLandmarks};
  let all=look(pic),ox=0,oy=0,W=pic.width,H=pic.height;
  if(!all.length){ox=W*.35;oy=H*.35;const b=mk(W+2*ox,H+2*oy),g=ctx(b);g.fillStyle='#888';g.fillRect(0,0,b.width,b.height);g.drawImage(pic,ox,oy);all=look(b);W=b.width;H=b.height}
  if(!all.length)return stop('noface');
  const pts=all.map(a=>a.map(p=>[p.x*W-ox,p.y*H-oy])).sort((a,b)=>len(sub(b[10],b[152]))-len(sub(a[10],a[152])))[0];
  face=prepare(pic,pts);
 }catch(e){console.error(e);return stop('fail',e)}
 adj={L:{...ZERO},R:{...ZERO}};side='both';busy('');$('drop').hidden=true;$('sub').hidden=true;$('res').hidden=$('ctl').hidden=false;$('turn').hidden=!face.turned;await render();scrollTo(0,0);sway()}
function busy(k){busyKey=k;$('busy').hidden=!k;$('drop').hidden=!!k||!!face;if(k){$('res').hidden=$('ctl').hidden=true;if(k==='find')$('pg').removeAttribute('value')}else $('pg').value=0;paint()}
const gl=()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}};
function stop(e,x){err=e;why=x?(gl()?String(x.message||x).slice(0,90):'no WebGL'):'';face=null;busy('');$('res').hidden=$('ctl').hidden=true;$('sub').hidden=false}

/* ---------- crop to the face, then clear the old brows ---------- */
function prepare(pic,p){
 const h=len(sub(p[152],p[10])),cx=(p[234][0]+p[454][0])/2,cy=(p[10][1]+p[152][1])/2;
 const bw=Math.min(pic.width,h*1.5),bh=Math.min(pic.height,h*1.75),x=Math.max(0,Math.min(pic.width-bw,cx-bw/2)),y=Math.max(0,Math.min(pic.height-bh,cy-bh*.52));
 const k=Math.min(1080/bw,Math.max(1,Math.min(2.5,900/bw))),before=mk(bw*k,bh*k),g=ctx(before);g.imageSmoothingQuality='high';g.drawImage(pic,x,y,bw,bh,0,0,before.width,before.height);
 const q=p.map(a=>[(a[0]-x)*k,(a[1]-y)*k]),clean=mk(before.width,before.height);ctx(clean).drawImage(before,0,0);
 const a=len(sub(q[1],q[234])),b=len(sub(q[1],q[454])),out={before,clean,q,soft:Math.max(0,k-1),turned:Math.min(a,b)/Math.max(a,b)<.55,light:{}};
 for(const s of['L','R'])out.light[s]=clear(clean,q,BROW[s]);
 return out}
function clear(cv,q,B){
 const up=B.up.map(i=>q[i]),lo=B.lo.map(i=>q[i]),n=up.length,wd=len(sub(mid(up[0],lo[0]),mid(up[n-1],lo[n-1]))),th=Math.max(wd*.14,len(sub(up[2],lo[2])));
 // "Down the face" for this brow
 let d=sub(mid(q[B.eye[0]],q[B.eye[2]]),mid(up[2],lo[2]));const dl=len(d);d=[d[0]/dl,d[1]/dl];
 const o=(()=>{const v=sub(up[n-1],up[0]),l=len(v);return[v[0]/l,v[1]/l]})(),lid=q[B.eye[1]];
 const at=(p,a,b)=>[p[0]+o[0]*a+d[0]*b,p[1]+o[1]*a+d[1]*b];
 const top=up.map((p,i)=>at(p,i===0?-wd*.14:i===n-1?wd*.1:0,-th*(i===n-1?.6:.95))),low=lo.map((p,i)=>{const room=((lid[0]-p[0])*d[0]+(lid[1]-p[1])*d[1])*.6;return at(p,i===0?-wd*.14:i===n-1?wd*.1:0,Math.max(0,Math.min(th*.7,room)))});
 const poly=[...top,...low.reverse()],pad=th*1.2,xs=poly.map(a=>a[0]),ys=poly.map(a=>a[1]);
 const x0=Math.max(0,Math.floor(Math.min(...xs)-pad)),y0=Math.max(0,Math.floor(Math.min(...ys)-pad)),x1=Math.min(cv.width,Math.ceil(Math.max(...xs)+pad)),y1=Math.min(cv.height,Math.ceil(Math.max(...ys)+pad)),w=x1-x0,h=y1-y0;
 if(w<8||h<8)return null;
 const shape=(W,H,blur)=>{const c=mk(W,H),g=ctx(c);g.scale(W/w,H/h);g.beginPath();poly.forEach((a,i)=>g[i?'lineTo':'moveTo'](a[0]-x0,a[1]-y0));g.closePath();g.lineJoin='round';g.fill();const f=mk(W,H),fg=ctx(f);blurDraw(fg,c,blur);return fg.getImageData(0,0,W,H).data};
 // Skin under the brow: colours flow in from the edge of the area (Laplace), worked out on a small copy.
 const s=Math.min(1,150/w),sw=Math.round(w*s),sh=Math.round(h*s),small=mk(sw,sh),sg=ctx(small);sg.imageSmoothingQuality='high';sg.drawImage(cv,x0,y0,w,h,0,0,sw,sh);
 const sd=sg.getImageData(0,0,sw,sh),m=shape(sw,sh,0),F=new Float32Array(sw*sh*3),hole=[];let mean=[0,0,0],cnt=0;
 for(let i=0;i<sw*sh;i++){for(let c=0;c<3;c++)F[i*3+c]=sd.data[i*4+c];const X=i%sw,Y=i/sw|0;if(m[i*4+3]>20&&X&&Y&&X<sw-1&&Y<sh-1)hole.push(i)}
 // Dark hair that crosses the edge must not bleed into the skin: edge pixels far darker than their row of neighbours are ignored.
 const isH=new Uint8Array(sw*sh);hole.forEach(i=>isH[i]=1);const lum=i=>F[i*3]*.3+F[i*3+1]*.59+F[i*3+2]*.11;
 const edge=[];hole.forEach(i=>[i-1,i+1,i-sw,i+sw].forEach(j=>{if(!isH[j])edge.push(j)}));
 const med=(arr,f)=>{const v=arr.map(f).sort((a,b)=>a-b);return v[v.length>>1]||128},mL=med(edge,lum);mean=[0,1,2].map(c=>med(edge,i=>F[i*3+c]));
 edge.forEach(j=>{if(lum(j)<mL*.62)for(let c=0;c<3;c++)F[j*3+c]=mean[c]*.9});
 hole.forEach(i=>{for(let c=0;c<3;c++)F[i*3+c]=mean[c]});
 for(let it=0;it<260;it++)for(const i of hole)for(let c=0;c<3;c++){const a=i*3+c;F[a]+=1.8*((F[a-3]+F[a+3]+F[a-sw*3]+F[a+sw*3])/4-F[a])}
 // Head hair, a scarf or a hat that reaches into the area from outside stays: follow dark pixels inwards from the edge, but not into the brow itself.
 const orig=sg.getImageData(0,0,sw,sh).data,core=mk(sw,sh),kg=ctx(core);kg.scale(s,s);kg.lineWidth=th*.2;kg.lineJoin='round';kg.beginPath();[...up.slice(0,4),mid(up[3],mid(up[4],lo[4])),...lo.slice(0,4).reverse()].forEach((a,i)=>kg[i?'lineTo':'moveTo'](a[0]-x0,a[1]-y0));kg.closePath();kg.fill();kg.stroke();
 const cd=kg.getImageData(0,0,sw,sh).data,dark=i=>orig[i*4]*.3+orig[i*4+1]*.59+orig[i*4+2]*.11<lum(i)*.84,st=[...new Set(edge)].filter(j=>orig[j*4]*.3+orig[j*4+1]*.59+orig[j*4+2]*.11<mL*.8),kept=new Uint8Array(sw*sh);
 while(st.length){const i=st.pop();for(const j of[i-1,i+1,i-sw,i+sw])if(isH[j]&&!kept[j]&&cd[j*4+3]<128&&dark(j)){kept[j]=1;st.push(j)}}
 const kc=mk(sw,sh),kx=ctx(kc),ki=kx.createImageData(sw,sh);kept.forEach((v,i)=>{if(v)for(const j of[i,i-1,i+1,i-sw,i+sw,i-2,i+2,i-2*sw,i+2*sw,i-sw-1,i-sw+1,i+sw-1,i+sw+1])if(j>=0&&j<sw*sh&&cd[j*4+3]<128)ki.data[j*4+3]=255});kx.putImageData(ki,0,0);const kb=mk(w,h),kq=ctx(kb);kq.imageSmoothingQuality='high';kq.drawImage(kc,0,0,w,h);const stay=kq.getImageData(0,0,w,h).data;
 for(let i=0;i<sw*sh;i++)for(let c=0;c<3;c++)sd.data[i*4+c]=F[i*3+c];
 sg.putImageData(sd,0,0);const big=mk(w,h),bg=ctx(big);bg.imageSmoothingQuality='high';bg.drawImage(small,0,0,w,h);
 const fill=bg.getImageData(0,0,w,h).data,g=ctx(cv),im=g.getImageData(x0,y0,w,h),px=im.data,area=shape(w,h,th*.09);
 // Skin grain, measured on the forehead between the brows.
 const gs=Math.max(8,Math.round(wd*.16)),gp=q[151],gd=g.getImageData(Math.max(0,gp[0]-gs/2),Math.max(0,gp[1]-gs/2),gs,gs).data;let e=0;for(let i=0;i<gs*gs-1;i++)if((i+1)%gs)e+=Math.abs(gd[i*4+1]-gd[i*4+5]);const grain=Math.min(7,e/(gs*gs)*1.1);
 // Hair = darker than the skin beneath it. Widen a little so that soft edges of the hairs go too.
 const hc=mk(w,h),hg=ctx(hc),hd=hg.createImageData(w,h);
 for(let i=0;i<w*h;i++){const a=i*4,lf=fill[a]*.3+fill[a+1]*.59+fill[a+2]*.11,l=px[a]*.3+px[a+1]*.59+px[a+2]*.11;hd.data[a+3]=255*Math.max(0,Math.min(1,((lf-l)/lf-.02)/.05))}
 hg.putImageData(hd,0,0);const wide=mk(w,h),wg=ctx(wide);blurDraw(wg,hc,Math.max(1.2,wd*.012));const hair=wg.getImageData(0,0,w,h).data;
 // Pores and freckles are borrowed from the skin just above the brow, so that the cleared part does not look smooth.
 const up2=Math.round(th*2.1),tx0=Math.max(0,Math.min(cv.width-w,x0-Math.round(d[0]*up2+o[0]*wd*.38))),ty0=Math.max(0,y0-Math.round(d[1]*up2+o[1]*wd*.38)),tc=mk(w,h),tg=ctx(tc);tg.drawImage(cv,tx0,ty0,w,h,0,0,w,h);
 const tb=mk(w,h);blurDraw(ctx(tb),tc,Math.max(2,wd*.022));const hi=tg.getImageData(0,0,w,h).data,lw=ctx(tb).getImageData(0,0,w,h).data,lim=9+grain*2;
 const pore=(a,c)=>{const v=hi[a+c]-lw[a+c];return Math.abs(hi[a+1]-lw[a+1])>lim*1.5||Math.abs(lw[a+1]-mean[1])>38?0:Math.max(-lim,Math.min(lim,v))};
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647-.5;let last=0;
 for(let i=0;i<w*h;i++){const a=i*4,k=Math.min(1,hair[a+3]/255*2.2)*area[a+3]/255*(1-stay[a+3]/255);last=last*.45+rnd()*grain*.6;if(k>0)for(let c=0;c<3;c++)px[a+c]=px[a+c]*(1-k)+(fill[a+c]+last+pore(a,c))*k}
 g.putImageData(im,x0,y0);
 return{x0,y0,w,h,fill,mean:mean[0]*.3+mean[1]*.59+mean[2]*.11}}
// Blur that also works in Safari, where canvas has no filter: down and up again.
function blurDraw(g,c,r){const W=c.width,H=c.height;if(r<.6)return g.drawImage(c,0,0);let k=Math.max(1,r*1.4),s=mk(W/k,H/k),sg=ctx(s);sg.imageSmoothingQuality='high';sg.drawImage(c,0,0,s.width,s.height);const s2=mk(s.width,s.height),g2=ctx(s2);for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){g2.globalAlpha=1/([[0,0],[1,0],[-1,0],[0,1],[0,-1]].findIndex(v=>v[0]===a&&v[1]===b)+1);g2.drawImage(s,a*.7,b*.7)}g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(s2,0,0,W,H)}

/* ---------- place the new brow ---------- */
const pics=STYLES.map((_,i)=>{let p;return()=>p??=(async()=>{const m=new Image;m.src=`brow-style-${i+1}.webp`;await m.decode();const c=mk(m.naturalWidth,m.naturalHeight);ctx(c).drawImage(m,0,0);return c})().catch(e=>{p=null;throw e})});
let job=0;
async function render(){if(!face)return;const my=++job,src=await pics[style]();if(my!==job||!face)return;
 const{before,clean,q}=face,out=$('ca'),W=clean.width,H=clean.height;out.width=W;out.height=H;const g=ctx(out);g.drawImage(clean,0,0);
 const base={};for(const s of['L','R']){const B=BROW[s];base[s]={h:mid(q[B.up[0]],q[B.lo[0]]),t:mid(q[B.up[4]],q[B.lo[4]])};base[s].l=len(sub(base[s].t,base[s].h))}
 const avg=(base.L.l+base.R.l)/2;
 for(const s of['L','R'])place(g,src,s,base[s],avg,W,H);
 const cb=$('cb');if(cb.width!==W||cb.height!==H||cb.dataset.id!==String(face.id)){cb.width=W;cb.height=H;ctx(cb).drawImage(before,0,0)}}
// Makes the brow wider without lifting its arch: every column of the picture is stretched around its own middle, a little more upwards than down.
const PAD=90,WIDE=1.34,mids=new WeakMap;
function widen(src,k){const w=src.width,h=src.height;let mid=mids.get(src);
 if(!mid){const d=ctx(src).getImageData(0,0,w,h).data,raw=[];for(let x=0;x<w;x++){let n=0,t=0;for(let y=0;y<h;y++){const a=d[(y*w+x)*4+3];n+=a;t+=a*y}raw.push(n>400?t/n:null)}
  const first=raw.find(v=>v!==null);let last=first;const full=raw.map(v=>v===null?last:last=v);mid=full.map((_,x)=>{let n=0,t=0;for(let i=Math.max(0,x-28);i<=Math.min(w-1,x+28);i++){n++;t+=full[i]}return t/n});mids.set(src,mid)}
 const c=mk(w,h+2*PAD),g=ctx(c);g.imageSmoothingQuality='high';for(let x=0;x<w;x++){const m=mid[x];g.drawImage(src,x,0,1,h,x,PAD+m-m*k-(k-1)*7,1,h*k)}return c}
function place(g,src0,s,b,avg,W,H){const a=adj[s],src=widen(src0,WIDE*a.th/100),[hx,hy0,tx,ty0]=STYLES[style],hy=hy0+PAD,ty=ty0+PAD,m=s==='L'?-1:1; // style files run head left, tail right
 const u0=[(b.t[0]-b.h[0])/b.l,(b.t[1]-b.h[1])/b.l],rot=-a.rot*Math.PI/180*m,u=[u0[0]*Math.cos(rot)-u0[1]*Math.sin(rot),u0[0]*Math.sin(rot)+u0[1]*Math.cos(rot)],v=[-u[1]*m,u[0]*m]; // v points down the face
 const sl=len([tx-hx,ty-hy]),L1=b.l*1.1*a.len/100,kx=L1/sl,ky=(avg*.6+b.l*.4)*1.1/sl*1.02,ang=[(tx-hx)/sl,(ty-hy)/sl];
 // Start a touch inside the found inner end and move by the sliders
 const o=[b.h[0]-u[0]*b.l*.02+u[0]*a.x/100*b.l*.5-v[0]*a.y/100*b.l*.5+v[0]*b.l*.0,b.h[1]-u[1]*b.l*.02+u[1]*a.x/100*b.l*.5-v[1]*a.y/100*b.l*.5];
 // file x,y -> along the brow (e) and across it (n)
 const M=[u[0]*kx*ang[0]-v[0]*ky*ang[1],u[1]*kx*ang[0]-v[1]*ky*ang[1],u[0]*kx*ang[1]+v[0]*ky*ang[0],u[1]*kx*ang[1]+v[1]*ky*ang[0]];
 const X=(x,y)=>[o[0]+M[0]*(x-hx)+M[2]*(y-hy),o[1]+M[1]*(x-hx)+M[3]*(y-hy)],cs=[X(0,0),X(src.width,0),X(0,src.height),X(src.width,src.height)];
 const x0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c[0])))),y0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c[1])))),x1=Math.min(W,Math.ceil(Math.max(...cs.map(c=>c[0])))),y1=Math.min(H,Math.ceil(Math.max(...cs.map(c=>c[1])))),w=x1-x0,h=y1-y0;if(w<2||h<2)return;
 // Shrink in halves first, so that fine strokes stay smooth instead of breaking up
 let p=src,f=1;while(kx*f<.5&&f<16){const n=mk(p.width/2,p.height/2),ng=ctx(n);ng.imageSmoothingQuality='high';ng.drawImage(p,0,0,n.width,n.height);p=n;f*=2}
 const c=mk(w,h),cg=ctx(c);cg.imageSmoothingQuality='high';cg.setTransform(M[0],M[1],M[2],M[3],o[0]-x0-M[0]*hx-M[2]*hy,o[1]-y0-M[1]*hx-M[3]*hy);cg.drawImage(p,0,0,src.width,src.height);
 let A=c;if(face.soft>.15){A=mk(w,h);blurDraw(ctx(A),c,Math.min(1.6,face.soft*.8))}
 const al=ctx(A).getImageData(0,0,w,h).data,im=g.getImageData(x0,y0,w,h),px=im.data,C=COLS[col],op=a.op/100*.94,li=face.light[s];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!al[i+3])continue;let k=1;
  if(li){const fx=x+x0-li.x0,fy=y+y0-li.y0;if(fx>=0&&fy>=0&&fx<li.w&&fy<li.h){const j=(fy*li.w+fx)*4;k=(li.fill[j]*.3+li.fill[j+1]*.59+li.fill[j+2]*.11)/170}else k=li.mean/170}
  k=Math.max(.45,Math.min(1.15,k));const t=Math.min(1,(1-Math.pow(1-al[i+3]/255,1.5))*op);
  for(let n=0;n<3;n++)px[i+n]=px[i+n]*(1-t)+(C[n]*k*(1.12-.5*Math.pow(al[i+3]/255,3))+px[i+n]*.06)*t}
 g.putImageData(im,x0,y0)}

/* ---------- controls ---------- */
let q=0;const soon=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;render()})};
$('file').onchange=$('file2').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)use(f)};
$('file').onclick=()=>loadFinder().catch(()=>{});
$('styles').onchange=e=>{style=+e.target.id.slice(6);soon()};$('cols').onchange=e=>{col=+e.target.id.slice(4);soon()};
$('side').onclick=e=>{const b=e.target.closest('[data-s]');if(b){side=b.dataset.s;sideUI()}};
$('sl').oninput=e=>{const k=e.target.id.slice(3);for(const s of side==='both'?['L','R']:[side])adj[s][k]=+e.target.value;soon()};
$('reset').onclick=()=>{adj={L:{...ZERO},R:{...ZERO}};sideUI();soon()};
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{L=b.dataset.l;put('sj-lang',L);paint()});
const cmp=$('cmp');let held=false,touched=false;const setX=v=>{v=Math.max(0,Math.min(100,v));cmp.style.setProperty('--x',v+'%');$('x').value=v;$('lbB').style.opacity=v<18?0:1;cmp.querySelector('b').style.opacity=v>82?0:1},pos=e=>{const r=cmp.getBoundingClientRect();return(e.clientX-r.left)/r.width*100};
cmp.onpointerdown=e=>{held=touched=true;try{cmp.setPointerCapture(e.pointerId)}catch{}setX(pos(e))};cmp.onpointermove=e=>{if(held)setX(pos(e))};cmp.onpointerup=cmp.onpointercancel=()=>held=false;$('x').oninput=e=>{touched=true;setX(+e.target.value)};
// The result opens as "before", then the line moves away and shows the new brows.
function sway(){touched=false;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return setX(0);let s=0;setX(100);const f=n=>{s||=n;const k=Math.min(1,(n-s-350)/1300);if(touched||!face)return;setX(k<=0?100:100-100*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- saving ---------- */
const word=(g,t,x,y,s,al)=>{g.font=`500 ${s}px Jost,Tajawal,Hind,sans-serif`;g.textAlign=al;g.direction=L==='ar'?'rtl':'ltr';g.fillStyle='#fff';g.shadowColor='#000c';g.shadowBlur=s*.4;g.fillText(t,x,y);g.shadowBlur=0};
function picture(two){const a=$('ca'),b=face.before,W=a.width,H=a.height,c=mk(two?W*2+12:W,H),g=ctx(c),s=Math.round(W*.034);g.fillStyle='#fff';g.fillRect(0,0,c.width,H);if(two){g.drawImage(b,0,0);g.drawImage(a,W+12,0);word(g,T[L].before,s,H-s,s*1.3,'left');word(g,T[L].after,W+12+s,H-s,s*1.3,'left')}else g.drawImage(a,0,0);
 word(g,`${T[L].mark} · Shila Javid Academy`,c.width-s,two?s*1.7:H-s,s*.8,'right');return new Promise(r=>c.toBlob(r,'image/jpeg',.93))}
let dl=null;const inClaude=!!window.claude?.use;if(inClaude)window.claude.use('downloads').then(d=>dl=d).catch(()=>{});
async function save(two){const blob=await picture(two),filename=two?'fashion-brows-before-after.jpg':'fashion-brows.jpg';
 try{if(dl)return await dl.save({filename,data:blob});if(inClaude)return;
  const u=URL.createObjectURL(blob),a=Object.assign(document.createElement('a'),{href:u,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3e4)}catch(e){console.warn(e)}}
$('save').onclick=()=>save(false);$('save2').onclick=()=>save(true);
if(get('sj-key'))document.querySelector('.top a').href='members.html'; // students go back to their dashboard
paint();
