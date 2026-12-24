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
2:{min:'1:41',pdf:'shila-lesson-1-{l}-8bac1a9dd8.pdf',
en:{d:'Shila Javid compares Fashion Brows with Super Fashion on real brows, then the electric micropigmentation device with the manual microblading pen, and shows a result made with each.',
l:['How to tell the two styles apart: Super Fashion has more hair strokes along the lower edge of the brow, Fashion Brows has fewer','The electric device: thicker strokes that last longer, mostly used for eyeliner and lips','The manual microblading pen: finer strokes that last less, used for brows','How the two tools look side by side on real work']},
ar:{d:'تقارن شيلا جاويد بين «فاشن بروز» و«سوبر فاشن» على حواجب حقيقية، ثم بين جهاز الميكروبيغمنتيشن الكهربائي وقلم المايكروبليدينغ اليدوي، وتعرض نموذجاً لعمل كل منهما.',
l:['كيف تميّزين بين الأسلوبين: في «سوبر فاشن» شعيرات أكثر أسفل الحاجب، وفي «فاشن بروز» شعيرات أقل','الجهاز الكهربائي: خطوط أكثر سماكة وثباتاً، ويُستخدم غالباً لخط العين والشفاه','قلم المايكروبليدينغ اليدوي: خطوط أرفع وأقل ثباتاً، ويُستخدم للحواجب','كيف تبدو نتيجة كل أداة جنباً إلى جنب على أعمال حقيقية']},
hi:{d:'शीला जावेद असली भौंहों पर फ़ैशन ब्रोज़ और सुपर फ़ैशन की तुलना करती हैं, फिर इलेक्ट्रिक माइक्रोपिगमेंटेशन मशीन और हाथ वाले माइक्रोब्लेडिंग पेन की, और दोनों से बना एक-एक काम दिखाती हैं।',
l:['दोनों स्टाइल को कैसे पहचानें: सुपर फ़ैशन में भौंह के निचले हिस्से में ज़्यादा हेयर स्ट्रोक होते हैं, फ़ैशन ब्रोज़ में कम','इलेक्ट्रिक मशीन: मोटे और ज़्यादा टिकने वाले स्ट्रोक, ज़्यादातर आईलाइनर और होंठों के लिए','माइक्रोब्लेडिंग पेन: पतले और कम टिकने वाले स्ट्रोक, भौंहों के लिए','असली काम पर दोनों औज़ारों का नतीजा साथ-साथ कैसा दिखता है']}},
3:{min:'2:24',pdf:'shila-lesson-2-{l}-c101b02c39.pdf',
en:{d:'Before you touch the skin, know who you can work on. Shila Javid explains who should never have a brow tattoo, who should wait, and on whom the colour takes less well.',
l:['Who should not be tattooed at all, such as clients with severe diabetes, severe eczema or skin that forms raised scars','Who has to wait, for example after Botox, microneedling, mesotherapy or a solarium','Why you never work over a mole or a wart, and what to do when a client is pregnant','Whose skin holds colour less well (hormones, anaemia, thyroid, breastfeeding) and what to tell her before you start']},
ar:{d:'قبل أن تبدئي العمل، اعرفي من يمكنكِ العمل لها. تشرح شيلا جاويد من لا يناسبها تاتو الحواجب أبداً، ومن عليها الانتظار، ومن يكون ثبات اللون لديها أضعف.',
l:['من لا يناسبها التاتو إطلاقاً، مثل المصابات بالسكري الشديد أو الإكزيما الشديدة أو من تكوّن بشرتهن ندبات بارزة','من عليها الانتظار، مثلاً بعد البوتوكس أو الميكرونيدلينغ أو الميزوثيرابي أو السولاريوم','لماذا لا تعملين فوق شامة أو ثؤلول، وماذا تفعلين إذا كانت العميلة حاملاً','من تستقبل بشرتها اللون بشكل أضعف (الهرمونات، فقر الدم، الغدة الدرقية، الرضاعة) وماذا تقولين لها قبل البدء']},
hi:{d:'काम शुरू करने से पहले जानें कि किस पर काम किया जा सकता है। शीला जावेद बताती हैं कि किसे भौंहों का टैटू कभी नहीं करवाना चाहिए, किसे रुकना चाहिए और किसकी त्वचा रंग कम पकड़ती है।',
l:['किसे टैटू बिल्कुल नहीं करना चाहिए, जैसे गंभीर डायबिटीज़, गंभीर एक्ज़िमा या उभरे निशान बनाने वाली त्वचा','किसे रुकना होगा, जैसे बोटॉक्स, माइक्रोनीडलिंग, मेसोथेरेपी या सोलारियम के बाद','तिल या मस्से के ऊपर काम क्यों नहीं करते, और क्लाइंट गर्भवती हो तो क्या करें','किसकी त्वचा रंग कम पकड़ती है (हार्मोन, खून की कमी, थायरॉइड, स्तनपान) और शुरू करने से पहले उसे क्या बताएँ']}},
4:{min:'1:17',pdf:'shila-lesson-3-{l}-da53bde97a.pdf',
en:{d:'Good results start before the appointment and depend on the days after it. Shila Javid gives the rules to agree with every client before and after the tattoo.',
l:['What the client should avoid beforehand, such as cigarettes, coffee and alcohol, and why it matters for the colour','Which medicines to ask about before you book her','How to care for the brows in the first days: no water for three days and only a very thin layer of ointment','How long to wait before the gym, brow tint and strong sun']},
ar:{d:'النتيجة الجيدة تبدأ قبل الموعد وتعتمد على الأيام التي تليه. تقدّم شيلا جاويد القواعد التي تتفقين عليها مع كل عميلة قبل التاتو وبعده.',
l:['ما الذي تتجنبه العميلة قبل الموعد، مثل السجائر والقهوة والكحول، ولماذا يؤثر ذلك في اللون','عن أي أدوية تسألينها قبل تحديد الموعد','كيف تعتني بالحاجبين في الأيام الأولى: بلا ماء لثلاثة أيام وطبقة رقيقة جداً من المرهم','كم تنتظر قبل النادي الرياضي وصبغة الحواجب والشمس القوية']},
hi:{d:'अच्छा नतीजा अपॉइंटमेंट से पहले शुरू होता है और उसके बाद के दिनों पर निर्भर करता है। शीला जावेद वे नियम बताती हैं जो टैटू से पहले और बाद में हर क्लाइंट के साथ तय करने चाहिए।',
l:['क्लाइंट पहले किन चीज़ों से बचे, जैसे सिगरेट, कॉफ़ी और शराब, और रंग पर इसका क्या असर होता है','अपॉइंटमेंट देने से पहले किन दवाओं के बारे में पूछें','पहले दिनों में भौंहों की देखभाल: तीन दिन पानी नहीं और मरहम की बहुत पतली परत','जिम, भौंहों के रंग और तेज़ धूप से पहले कितना रुकें']}}};
const LEARN={en:"What you'll learn",ar:'ما ستتعلّمينه',hi:'आप क्या सीखेंगे'};
const PDFT={en:'Download the lesson PDF',ar:'تحميل ملف الدرس PDF',hi:'पाठ की PDF डाउनलोड करें'};
const cover=(v,l)=>LESSON_INFO[v.id]?`c${v.id}-${l}.webp`:'';
const learn=(v,l,tick)=>{const x=LESSON_INFO[v.id]?.[l];return x?`<section class="learn"><p>${x.d}</p><h2>${LEARN[l]}</h2><ul>${x.l.map(s=>`<li>${tick}<span>${s}</span></li>`).join('')}</ul>${LESSON_INFO[v.id].pdf?`<a class="btn o" download href="${LESSON_INFO[v.id].pdf.replace('{l}',l)}">${PDFT[l]}</a>`:''}</section>`:''};
