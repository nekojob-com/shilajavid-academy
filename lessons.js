// Cover and "what you will learn" for each main lesson. The key is the lesson's id on the server (order of upload).
// Cover files: c<id>-en.webp, c<id>-ar.webp, c<id>-hi.webp (1280x720). A lesson without an entry simply shows no cover or text.
const LESSON_INFO={
1:{min:'1:36',
en:{d:'Start here. Shila Javid introduces Fashion Brows and Super Fashion, the two styles you will learn in this course, and explains what sets them apart.',
l:['Who Shila Javid is and how her two styles began','What artists commonly used before, and what Fashion Brows changed','Why wider spacing between the strokes matters: they stay separate and do not merge into a shadow over time','Where Super Fashion comes from and why these two techniques are in demand']},
ar:{d:'ابدئي من هنا. تقدّم شيلا جاويد أسلوبي «فاشن بروز» و«سوبر فاشن» اللذين ستتعلمينهما في هذه الدورة، وتشرح ما يميّزهما.',
l:['من هي شيلا جاويد وكيف بدأ أسلوباها','ما الأسلوب الذي كان شائعاً من قبل، وما الذي غيّره «فاشن بروز»','لماذا تهمّ المسافة الأكبر بين الخطوط: تبقى منفصلة ولا تتحول إلى ظل مع مرور الوقت','كيف جاءت تقنية «سوبر فاشن» ولماذا يزداد الطلب على هاتين التقنيتين']},
hi:{d:'यहाँ से शुरू करें। शीला जावेद फ़ैशन ब्रोज़ और सुपर फ़ैशन का परिचय देती हैं, यानी वे दो स्टाइल जो आप इस कोर्स में सीखेंगे, और बताती हैं कि इनमें क्या अलग है।',
l:['शीला जावेद कौन हैं और उनके दो स्टाइल कैसे शुरू हुए','पहले आर्टिस्ट आम तौर पर कौन-सा तरीका अपनाते थे और फ़ैशन ब्रोज़ ने क्या बदला','स्ट्रोक के बीच ज़्यादा दूरी क्यों ज़रूरी है: वे अलग रहते हैं और समय के साथ मिलकर शैडो नहीं बनते','सुपर फ़ैशन कैसे आया और इन दोनों तकनीकों की माँग क्यों है']}},
2:{min:'1:41',
en:{d:'Shila Javid compares Fashion Brows with Super Fashion on real brows, then the electric micropigmentation device with the manual microblading pen, and shows a result made with each.',
l:['How to tell the two styles apart: Super Fashion has more hair strokes along the lower edge of the brow, Fashion Brows has fewer','The electric device: thicker strokes that last longer, mostly used for eyeliner and lips','The manual microblading pen: finer strokes that last less, used for brows','How the two tools look side by side on real work']},
ar:{d:'تقارن شيلا جاويد بين «فاشن بروز» و«سوبر فاشن» على حواجب حقيقية، ثم بين جهاز الميكروبيغمنتيشن الكهربائي وقلم المايكروبليدينغ اليدوي، وتعرض نموذجاً لعمل كل منهما.',
l:['كيف تميّزين بين الأسلوبين: في «سوبر فاشن» شعيرات أكثر أسفل الحاجب، وفي «فاشن بروز» شعيرات أقل','الجهاز الكهربائي: خطوط أكثر سماكة وثباتاً، ويُستخدم غالباً لخط العين والشفاه','قلم المايكروبليدينغ اليدوي: خطوط أرفع وأقل ثباتاً، ويُستخدم للحواجب','كيف تبدو نتيجة كل أداة جنباً إلى جنب على أعمال حقيقية']},
hi:{d:'शीला जावेद असली भौंहों पर फ़ैशन ब्रोज़ और सुपर फ़ैशन की तुलना करती हैं, फिर इलेक्ट्रिक माइक्रोपिगमेंटेशन मशीन और हाथ वाले माइक्रोब्लेडिंग पेन की, और दोनों से बना एक-एक काम दिखाती हैं।',
l:['दोनों स्टाइल को कैसे पहचानें: सुपर फ़ैशन में भौंह के निचले हिस्से में ज़्यादा हेयर स्ट्रोक होते हैं, फ़ैशन ब्रोज़ में कम','इलेक्ट्रिक मशीन: मोटे और ज़्यादा टिकने वाले स्ट्रोक, ज़्यादातर आईलाइनर और होंठों के लिए','माइक्रोब्लेडिंग पेन: पतले और कम टिकने वाले स्ट्रोक, भौंहों के लिए','असली काम पर दोनों औज़ारों का नतीजा साथ-साथ कैसा दिखता है']}}};
const LEARN={en:"What you'll learn",ar:'ما ستتعلّمينه',hi:'आप क्या सीखेंगे'};
const cover=(v,l)=>LESSON_INFO[v.id]?`c${v.id}-${l}.webp`:'';
const learn=(v,l,tick)=>{const x=LESSON_INFO[v.id]?.[l];return x?`<section class="learn"><p>${x.d}</p><h2>${LEARN[l]}</h2><ul>${x.l.map(s=>`<li>${tick}<span>${s}</span></li>`).join('')}</ul></section>`:''};
