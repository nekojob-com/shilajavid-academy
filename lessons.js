// Cover and "what you will learn" for each main lesson. The key is the lesson's id on the server (order of upload).
// Cover files: c<id>-en.webp, c<id>-ar.webp, c<id>-hi.webp (1280x720). A lesson without an entry simply shows no cover or text.
const LESSON_INFO={
1:{min:'1:36',
en:{d:'Start here. Shila Javid introduces Fashion Brows and Super Fashion, the two styles you will learn in this course, and explains what sets them apart.',
l:['Who Shila Javid is and how her two styles began','What artists commonly used before, and what Fashion Brows changed','Why wider spacing between the strokes matters: they stay separate and do not merge into a shadow over time','Where Super Fashion comes from and why these two techniques are in demand']},
ar:{d:'ابدئي من هنا. تقدّم شيلا جاويد أسلوبي «فاشن بروز» و«سوبر فاشن» اللذين ستتعلمينهما في هذه الدورة، وتشرح ما يميّزهما.',
l:['من هي شيلا جاويد وكيف بدأ أسلوباها','ما الأسلوب الذي كان شائعاً من قبل، وما الذي غيّره «فاشن بروز»','لماذا تهمّ المسافة الأكبر بين الخطوط: تبقى منفصلة ولا تتحول إلى ظل مع مرور الوقت','كيف جاءت تقنية «سوبر فاشن» ولماذا يزداد الطلب على هاتين التقنيتين']},
hi:{d:'यहाँ से शुरू करें। शीला जावेद फ़ैशन ब्रोज़ और सुपर फ़ैशन का परिचय देती हैं, यानी वे दो स्टाइल जो आप इस कोर्स में सीखेंगे, और बताती हैं कि इनमें क्या अलग है।',
l:['शीला जावेद कौन हैं और उनके दो स्टाइल कैसे शुरू हुए','पहले आर्टिस्ट आम तौर पर कौन-सा तरीका अपनाते थे और फ़ैशन ब्रोज़ ने क्या बदला','स्ट्रोक के बीच ज़्यादा दूरी क्यों ज़रूरी है: वे अलग रहते हैं और समय के साथ मिलकर शैडो नहीं बनते','सुपर फ़ैशन कैसे आया और इन दोनों तकनीकों की माँग क्यों है']}}};
const LEARN={en:"What you'll learn",ar:'ما ستتعلّمينه',hi:'आप क्या सीखेंगे'};
const cover=(v,l)=>LESSON_INFO[v.id]?`c${v.id}-${l}.webp`:'';
const learn=(v,l,tick)=>{const x=LESSON_INFO[v.id]?.[l];return x?`<section class="learn"><p>${x.d}</p><h2>${LEARN[l]}</h2><ul>${x.l.map(s=>`<li>${tick}<span>${s}</span></li>`).join('')}</ul></section>`:''};
