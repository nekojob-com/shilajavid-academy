// Business lessons, separate from the microblading lessons. Topics shown until the real videos are added in admin.html.
const BIZ={
en:{tab1:'Microblading',tab2:'Business',h:'Business lessons for artists',s:'How to win clients, talk about money and run your studio. A separate set of lessons, included in the yearly price.',soon:'Coming soon',row:'Business lessons: clients, prices and advertising',list:[
['How to negotiate with clients','Talk about price calmly and hold it without losing the client.'],
['How to advertise your work','What to promote, where to spend and how to tell if it works.'],
['How to attract new clients','Turn your results and your page into real enquiries.'],
['How to talk to a client who is unhappy with the result','What to say first, what to offer and what to write down.'],
['How to get a licence in Dubai','The steps, the documents and the official offices to ask.'],
['How to set your prices','Count your costs and time, then choose a price you can defend.'],
['How to answer messages and get the booking','Replies that move a chat from “how much?” to a date.'],
['How to lead the first consultation','Questions to ask, expectations to set and when to say no.'],
['How to handle cancellations and late clients','Deposits, reminders and a clear policy, said politely.'],
['How to bring clients back','Touch-ups, follow-up messages and recommendations.']]},
ar:{tab1:'مايكروبليدينغ',tab2:'إدارة العمل',h:'دروس العمل للفنانات',s:'كيف تكسبين العميلات وتتحدثين عن السعر وتديرين الاستوديو. دروس منفصلة ضمن السعر السنوي.',soon:'قريباً',row:'دروس العمل: العميلات والأسعار والإعلانات',list:[
['كيف تتفاوضين مع العميلة','تحدثي عن السعر بهدوء وحافظي عليه من دون خسارة العميلة.'],
['كيف تعلنين عن عملكِ','ماذا تروّجين، وأين تنفقين، وكيف تعرفين أن الإعلان ينجح.'],
['كيف تجذبين عميلات جديدات','حوّلي نتائجكِ وصفحتكِ إلى استفسارات حقيقية.'],
['كيف تتحدثين مع عميلة غير راضية عن النتيجة','ماذا تقولين أولاً، وماذا تعرضين، وماذا توثّقين.'],
['كيف تحصلين على رخصة في دبي','الخطوات والمستندات والجهات الرسمية التي تسألينها.'],
['كيف تحددين أسعاركِ','احسبي التكاليف والوقت ثم اختاري سعراً مقنعاً.'],
['كيف تردّين على الرسائل وتثبّتين الحجز','ردود تنقل المحادثة من «كم السعر؟» إلى موعد.'],
['كيف تديرين الاستشارة الأولى','أسئلة تطرحينها، وتوقعات توضّحينها، ومتى تعتذرين.'],
['كيف تتعاملين مع الإلغاء والتأخير','العربون والتذكير وسياسة واضحة بأسلوب لطيف.'],
['كيف تعود العميلة إليكِ','الجلسات التكميلية ورسائل المتابعة والتوصيات.']]},
hi:{tab1:'माइक्रोब्लेडिंग',tab2:'बिज़नेस',h:'आर्टिस्ट के लिए बिज़नेस पाठ',s:'क्लाइंट कैसे पाएँ, कीमत पर कैसे बात करें और स्टूडियो कैसे चलाएँ। अलग पाठ, सालाना कीमत में शामिल।',soon:'जल्द',row:'बिज़नेस पाठ: क्लाइंट, कीमत और विज्ञापन',list:[
['क्लाइंट से मोलभाव कैसे करें','कीमत पर शांति से बात करें और क्लाइंट खोए बिना उस पर टिकें।'],
['अपने काम का विज्ञापन कैसे करें','क्या दिखाएँ, कहाँ खर्च करें और असर कैसे परखें।'],
['नए क्लाइंट कैसे लाएँ','अपने नतीजों और पेज को असली पूछताछ में बदलें।'],
['नतीजे से नाखुश क्लाइंट से कैसे बात करें','पहले क्या कहें, क्या पेशकश करें और क्या लिखकर रखें।'],
['दुबई में लाइसेंस कैसे लें','कदम, दस्तावेज़ और किन सरकारी दफ़्तरों से पूछें।'],
['अपनी कीमत कैसे तय करें','खर्च और समय जोड़ें, फिर ऐसी कीमत चुनें जिसे आप समझा सकें।'],
['मैसेज का जवाब देकर बुकिंग कैसे पाएँ','ऐसे जवाब जो बात को «कितने का?» से तारीख तक ले जाएँ।'],
['पहला परामर्श कैसे करें','क्या पूछें, क्या उम्मीद बताएँ और कब मना करें।'],
['कैंसिल और देरी को कैसे सँभालें','एडवांस, रिमाइंडर और साफ़ नियम, विनम्रता से।'],
['क्लाइंट को दोबारा कैसे लाएँ','टच-अप, फ़ॉलो-अप मैसेज और सिफ़ारिशें।']]}};
const BIZ_IMG=['teach1','w6','ba4','w1','w8','w2','w7','w5','w3','ba5'];
const bizSoon=(b,ic)=>b.list.map(([h,d],i)=>`<div class="row"><span class="th k" style="flex:none"><img src="${BIZ_IMG[i]}.jpg" alt="" loading="lazy">${ic}</span><span><h3>${h}</h3><small>${d}</small><small class="soon">${b.soon}</small></span></div>`).join('');
const bizSeg=(b,on)=>`<div class="seg" role="group">${[['brow',b.tab1],['biz',b.tab2]].map(([k,l])=>`<button data-les="${k}" aria-pressed="${(k==='biz')===on}">${l}</button>`).join('')}</div>`;
