// One drawing of the certificate, used for the previews and for the file the student downloads.
const Cert=(()=>{
const img=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
let art;const assets=()=>art??=Promise.all([img('logo.jpg'),img('brow2.webp')]).catch(e=>{art=null;throw e});
const INK='#242424',ROSE='#c9a3a0',F='Jost,Tajawal,Hind,sans-serif';
async function draw(c,{name,date,no},W=1600){
 const H=Math.round(W*210/297),d=v=>v*W;
 const[[logo,brow]]=await Promise.all([assets(),...['300','400','500'].map(w=>document.fonts.load(w+' 40px Jost','Aa')),document.fonts.load('400 40px Tajawal',name),document.fonts.load('400 40px Hind',name)].map((p,i)=>i?p.catch(()=>{}):p));
 c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);
 // the stroke pattern traced from Shila's own workbook
 const bw=Math.round(d(.62)),bh=Math.round(bw*brow.height/brow.width),b=document.createElement('canvas');b.width=bw;b.height=bh;const q=b.getContext('2d');q.drawImage(brow,0,0,bw,bh);q.globalCompositeOperation='source-in';q.fillStyle=INK;q.fillRect(0,0,bw,bh);g.drawImage(b,d(.32),d(.06));
 g.save();g.beginPath();g.arc(d(.13),d(.13),d(.075),0,7);g.clip();g.drawImage(logo,40,40,logo.width-80,logo.height-80,d(.055),d(.055),d(.15),d(.15));g.restore();
 g.direction='ltr';g.textAlign='left';g.textBaseline='alphabetic';
 const say=(s,x,y,size,w,col)=>{g.font=`${w} ${d(size)}px ${F}`;g.fillStyle=col;g.fillText(s,d(x),d(y))};
 say('Certificate of completion',.06,.305,.034,400,'#9c625d');
 let s=.078;g.font=`400 ${d(s)}px ${F}`;const wide=g.measureText(name).width;if(wide>d(.88))s*=d(.88)/wide;say(name,.06,.4,s,400,INK);
 say('has completed the Fashion Brows online microblading course',.06,.455,.0245,400,'#4d4644');say('at Shila Javid Academy.',.06,.488,.0245,400,'#4d4644');
 const y=.545;g.fillStyle=ROSE;g.fillRect(0,d(y),W,H-d(y));
 [[.06,'Approved by','Shila Javid'],[.4,'Date',date],[.68,'Certificate number',no]].forEach(([x,a,v])=>{say(a,x,y+.055,.019,400,INK);say(v,x,y+.1,.03,500,INK)});return c}
async function jpeg(data){const c=await draw(document.createElement('canvas'),data,2970);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));return{b,w:c.width,h:c.height}}
// A one-page A4 PDF that holds the picture.
async function pdf(data){const{b,w,h}=await jpeg(data),e=new TextEncoder(),parts=[],at=[];let n=0;const put=x=>{x=typeof x==='string'?e.encode(x):x;parts.push(x);n+=x.length},obj=x=>{at.push(n);put(at.length+' 0 obj\n'+x)};
 put('%PDF-1.4\n');obj('<</Type/Catalog/Pages 2 0 R>>\nendobj\n');obj('<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n');obj('<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R>>\nendobj\n');
 const s='q 841.89 0 0 595.28 0 0 cm /I Do Q';obj(`<</Length ${s.length}>>\nstream\n${s}\nendstream\nendobj\n`);obj(`<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.size}>>\nstream\n`);put(new Uint8Array(await b.arrayBuffer()));put('\nendstream\nendobj\n');
 const x=n;put(`xref\n0 6\n0000000000 65535 f \n${at.map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
const save=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
return{draw,pdf,jpeg,save}})();
