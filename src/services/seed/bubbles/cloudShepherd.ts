import { narr, speech, type StoryBubble } from './types';

/** Illustrated story script for The Cloud Shepherd (15 unique pages across 4 chapters, 5–6 Fus'ha sentences per page). */
export const CLOUD_SHEPHERD_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: The Runaway Rain-Cloud (الغيمة الهاربة) ────────────────────
  '/stories/cloud-shepherd/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'High above the golden morning clouds, Sami tended a drifting flock of fluffy cloud-sheep across the floating sky-meadows.',
      'عالياً فوق غيوم الصباح الذهبية، كان سامي يرعى قطيعاً من خراف الغيم الناعمة فوق المروج الطائرة.',
    ),
    speech(
      { x: 48, y: 2, maxW: 38, tail: 'bottom-left' },
      'Easy along the ridge, everyone! The windmills are catching a strong eastern breeze today!',
      'بهدوءٍ فوق التل يا رفاق! طواحين الهواء تلتقط نسيم الشرق القوي اليوم!',
    ),
    speech(
      { x: 3, y: 49, maxW: 42, tail: 'top-right' },
      'Wait—where did our little gray storm-lamb slip off to?!',
      'مهلاً… أين تسلّل خروف المطر الرمادي الصغير؟!',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 42, tail: 'top-right' },
      'Hey!! Don’t jump the pasture fence—you’re headed straight down toward the valley!',
      'مهلاً!! لا تقفز فوق السياج… إنك تهبط مباشرةً نحو الوادي!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 42, tail: 'top-left' },
      'Hop on the wind-raft, Nimbo! Let’s bring our runaway cloud home before it causes trouble!',
      'اصعد إلى قارب الريح يا نيمبو! لنُعِد غيمتنا الهاربة قبل أن تثير الفوضى!',
    ),
  ],
  '/stories/cloud-shepherd/images/02.webp': [
    narr(
      { x: 7, y: 7, maxW: 40 },
      'Sami and Nimbo glided swiftly down through towering pink cumulus canyons after the laughing gray lamb.',
      'انطلق سامي ونيمبو بسرعة عبر وديان الغيوم الوردية الشاهقة خلف الخروف الرمادي الضاحك.',
    ),
    speech(
      { x: 7, bottom: 6, maxW: 40, tail: 'top-right' },
      'Hold on, little rascal—you’re dropping right out of the sky-islands!',
      'انتظر أيها الشقي الصغير… لقد ابتعدت كثيراً عن جزر السماء!',
    ),
    narr(
      { right: 7, y: 7, maxW: 40 },
      'Far below lay a parched terracotta valley where dry fields waited desperately for summer rain.',
      'وفي الأسفل امتدّ وادٍ جافٌّ تنتظر حقوله العطشى قطرة مطرٍ منذ شهور.',
    ),
    speech(
      { right: 7, y: 48, maxW: 40, tail: 'top-left' },
      'Look up!! A tiny storm-cloud just bounced right into our village square?!',
      'انظروا إلى الأعلى!! غيمة عاصفةٍ صغيرة تقفز وسط ساحة قريتنا؟!',
    ),
    speech(
      { x: 52, y: 61, maxW: 26, tail: 'bottom-right' },
      'Easy now—gentle breeze ribbon, catch!',
      'بهدوءٍ الآن… يا شريط النسيم، التقطه برفق!',
    ),
  ],
  '/stories/cloud-shepherd/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Instead of scolding the trembling gray lamb, Sami smiled warmly and pointed down at the cracked village fields.',
      'وبدلاً من توبيخ الخروف الرمادي المرتجف، ابتسم سامي بحنان وأشار نحو الحقول المتشققة في الأسفل.',
    ),
    speech(
      { x: 20, y: 28, maxW: 40, tail: 'top-right' },
      'You weren’t being naughty at all… you just felt how thirsty this whole valley was!',
      'لم تكن مشاغباً قط… بل شعرت بمدى عطش هذا الوادي كله!',
    ),
    narr(
      { x: 2, y: 44, maxW: 26 },
      'Sami lifted his brass-bell crook as the joyful gray lamb swelled into a gentle rain-pillow.',
      'رفع سامي عصاه النحاسية فانتفخ الخروف الصغير فرحاً كوسادة مطرٍ لطيفة.',
    ),
    speech(
      { x: 42, y: 55, maxW: 40, tail: 'top-left' },
      'Go on, little rain-cloud—share every sparkling drop you’ve been saving!',
      'انطلق يا خروف المطر الصغير… انثر كل قطرةٍ مضيئة ادّخرتها لهم!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Rain!! Sweet summer rain—look, the sunflowers and sprouts are waking up already!',
      'مطر!! مطرٌ عذب أخيراً… انظروا، أزهار عباد الشمس والبراعم تتفتّح من جديد!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Beneath a bright rainbow, the parched valley bloomed back into emerald and gold.',
      'وتحت قوس قزحٍ زاهٍ، عاد الوادي العطش يزهر بالأخضر والذهب.',
    ),
  ],
  '/stories/cloud-shepherd/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'At sunset, a glowing rainbow bridged the newly blooming sunflower valley all the way up to the sky-pastures.',
      'وعند الغروب، مدّ قوس قزحٍ ساطع جسره من وادي عباد الشمس المزهر حتى مروج السماء.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Look at that woven sunflower crown—the villagers made you their favorite hero!',
      'انظر إلى تاج عباد الشمس هذا… لقد جعلك أهل القرية بطلهم المفضل!',
    ),
    speech(
      { x: 2, bottom: 26, maxW: 46, tail: 'top-right' },
      'No wonder you ran away from the pasture… the earth below needed a cloud shepherd too.',
      'لا عجب أنك هربت من المرعى… فالأرض في الأسفل كانت تحتاج إلى راعي غيومٍ أيضاً.',
    ),
    speech(
      { x: 2, bottom: 14, maxW: 46, tail: 'top-right' },
      'Next week we’ll visit the eastern orchards together, Nimbo!',
      'وفي الأسبوع القادم سنزور البساتين الشرقية معاً يا نيمبو!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 48 },
      'Beside Sami’s fence rested his brass crook, a jar of sparkling rain, and one golden sunflower.',
      'وإلى جوار السياج استقرت العصا النحاسية ووعاء مطرٍ صافٍ وزهرة عباد شمسٍ ذهبية.',
    ),
  ],

  // ── Chapter 2: The Eastern Orchard Breeze (نسيم البساتين الشرقية) ──────────
  '/stories/cloud-shepherd/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 32 },
      'True to his promise, Sami sailed east across azure clouds with Nimbo and the sunflower-crowned rain-lamb.',
      'ووفاءً بوعده، أبحر سامي شرقاً عبر الغيوم الزرقاء برفقة نيمبو وخروف المطر ذي تاج عباد الشمس.',
    ),
    speech(
      { x: 48, y: 2, maxW: 40, tail: 'bottom-left' },
      'There they are—the terraced peach orchards! Look how still the air hangs around their blossoms…',
      'ها هي بساتين الخوخ المدرجة! انظروا كيف سكن الهواء تماماً حول أزهارها…',
    ),
    speech(
      { right: 2, y: 27, maxW: 36, tail: 'top-left' },
      'Not a single spring breeze is reaching the trees! Let’s land on the lower stone terrace!',
      'لا يصل نسيم ربيعٍ واحد إلى الأشجار! لنهبط فوق الشرفة الحجرية السفلى!',
    ),
    narr(
      { right: 5, y: 43, maxW: 34 },
      'The wind-raft glided gently onto the warm sunlit flagstones bordered by drooping peach boughs.',
      'انزلق قارب الريح برفق فوق البلاط الحجري الدافئ المحاط بأغصان الخوخ الذابلة.',
    ),
    speech(
      { x: 53, y: 63, maxW: 38, tail: 'top-left' },
      'Steady landing, Nimbo! Someone is already hurrying out to meet us!',
      'هبوطٌ هادئ يا نيمبو! ثمة من يسرع لاستقبالنا بالفعل!',
    ),
    speech(
      { x: 5, bottom: 3, maxW: 38, tail: 'top-right' },
      'Oh, thank the skies—the young cloud shepherd! Please come see what has blocked our wind-gate!',
      'يا لحسن الحظ، راعي الغيوم الشاب! أرجوك تعال لترى ما سدّ بوابة الريح عندنا!',
    ),
  ],
  '/stories/cloud-shepherd/images/06.webp': [
    narr(
      { right: 2, y: 2, maxW: 38 },
      'Up on the cliff bridge, an enormous golden-horned cumulus ram lay fast asleep right across the stone wind-gate.',
      'فوق جسر الجرف، كان كبش غيمٍ عملاق ذو قرنين ذهبيين يغطّ في نومٍ عميق أمام بوابة الريح الحجرية.',
    ),
    speech(
      { x: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Every time we call out, he only snores puffs of mist and curls tighter against the arch!',
      'كلما ناديناه لا يفعل سوى أن يشخر نفثاتٍ من الضباب ويلتفّ أكثر أمام البوابة!',
    ),
    speech(
      { x: 10, bottom: 5, maxW: 36, tail: 'top-right' },
      'Easy, giant friend! Let’s see if my brass shepherd bell can wake you gently!',
      'بهدوءٍ يا صديقي العملاق! لنرَ إن كان جرس عصاي النحاسية يوقظك بلطف!',
    ),
    speech(
      { right: 7, y: 38, maxW: 36, tail: 'bottom-left' },
      'Whoa!! He just tickled us with a sneeze of fluffy cloud-wool—hehe!',
      'يا إلهي!! لقد دغدغنا بعطسةٍ من صوف الغيم الناعم… ههه!',
    ),
    speech(
      { right: 7, bottom: 1, maxW: 42, tail: 'top-left' },
      'Pushing won’t move a sky-ram that cozy… but a joyful pasture melody just might!',
      'لن يحرّك الدفعُ كبش سماءٍ بهذا الدفء… لكن لحن مرعى مبهج قد يفعل!',
    ),
  ],
  '/stories/cloud-shepherd/images/07.webp': [
    narr(
      { x: 34, y: 5, maxW: 28 },
      'Sami swung his brass-bell crook in wide golden arcs while Nimbo and the little gray lamb danced in a ring.',
      'لوّح سامي بعصاه النحاسية في أقواسٍ ذهبية واسعة بينما رقص نيمبو والخروف الرمادي الصغير في حلقةٍ مبهجة.',
    ),
    speech(
      { x: 6, y: 29, maxW: 36, tail: 'top-right' },
      'Come dance with the morning breeze, big fellow! The orchard trees are waiting for you!',
      'هيا ارقص مع نسيم الصباح أيها العملاق! أشجار البستان كلها تنتظرك!',
    ),
    narr(
      { x: 6, y: 45, maxW: 34 },
      'Delighted by the chime, the giant golden-horned ram bounded clear of the arch, shaking silver dew from its fleece.',
      'سرّ الكبش العملاق باللحن، فقفز بخفةٍ بعيداً عن القوس الحجري نافضاً ندىً فضياً من صوفه الكثيف.',
    ),
    speech(
      { right: 6, y: 53, maxW: 36, tail: 'top-left' },
      'Yes!! Look at that emerald breeze rushing straight through the wind-gate now!',
      'رائع!! انظروا إلى ذلك النسيم الزمردي يندفع بقوةٍ عبر بوابة الريح الآن!',
    ),
    speech(
      { x: 36, y: 65, maxW: 30, tail: 'bottom-right' },
      'Every peach branch is blooming at once—and we made a gentle new friend!',
      'كل أغصان الخوخ تتفتّح دفعةً واحدة… وكسبنا ألطف صديقٍ جديد!',
    ),
    narr(
      { right: 6, bottom: 3, maxW: 38 },
      'With baskets of fragrant peaches and pink petals swirling overhead, the eastern orchard sang again.',
      'ومع سلال الخوخ العطرة والبتلات الوردية المتطايرة في الأجواء، عادت الحياة إلى البستان الشرقي.',
    ),
  ],

  // ── Chapter 3: The Night of the Starlight Flock (ليلة قطيع النجوم) ─────────
  '/stories/cloud-shepherd/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'At lavender twilight, Sami drifted home toward the glowing windmills with Nimbo, the gray lamb, and their towering golden-horned friend.',
      'وعند غسقٍ أرجواني، عاد سامي نحو الطواحين المضيئة برفقة نيمبو والخروف الرمادي وصديقهم العملاق ذي القرنين الذهبيين.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Welcome to the sky-meadows, big guy—wait until you meet the rest of the flock!',
      'مرحباً بك في مروج السماء أيها العملاق… انتظر حتى تتعرّف إلى بقية القطيع!',
    ),
    narr(
      { x: 5, y: 38, maxW: 44 },
      'Suddenly a chilly dusk squall whipped the pasture gate wide open, scattering the tiny star-belled lambs into the twilight mist.',
      'وفجأة عصفت ريح غسقٍ باردة فتحت باب المرعى على مصراعيه، فتبعتَر صغار الخراف بأجراسها المضيئة في الضباب.',
    ),
    speech(
      { right: 5, y: 50, maxW: 26, tail: 'bottom-left' },
      'Oh no—their little lantern bells are drifting straight into the storm clouds!',
      'يا إلهي… أجراسها الصغيرة المضيئة تنجرف مباشرةً نحو غيوم العاصفة!',
    ),
    speech(
      { x: 5, y: 75, maxW: 34, tail: 'bottom-right' },
      'The wind-raft is too slow against this squall… wait—are you offering to carry me up?!',
      'قارب الريح أبطأ من هذه العاصفة… مهلاً، أتعرض أن تحملني إلى الأعلى؟!',
    ),
    narr(
      { right: 5, y: 75, maxW: 30 },
      'Lowering his warm golden-horned shoulders, the giant cloud-ram stepped proudly into the night wind.',
      'أخفض الكبش العملاق كتفيه الدافئين وخطا بشجاعةٍ نحو ريح الليل.',
    ),
  ],
  '/stories/cloud-shepherd/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Soaring atop the giant cloud-ram, Sami lifted his brass-bell crook and wove bright golden melody-ribbons through the dark clouds.',
      'محلّقاً فوق ظهر كبش الغيم العملاق، رفع سامي عصاه النحاسية فنسج شرائط لحنٍ ذهبية مضيئة وسط الغيوم الداكنة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Follow the golden chime, little ones! Don’t be afraid—we’re right here beside you!',
      'اتبعوا الرنين الذهبي يا صغاري! لا تخافوا… نحن هنا إلى جواركم!',
    ),
    speech(
      { x: 6, y: 59, maxW: 42, tail: 'top-right' },
      'Over here, little lambs! Nimbo and I will keep the breeze calm along your wings!',
      'من هنا أيها الصغار! سنحفظ أنا ونيمبو هدوء النسيم إلى جواركم!',
    ),
    speech(
      { right: 6, y: 47, maxW: 28, tail: 'bottom-left' },
      'Keep gliding inside the golden ribbon—almost everyone is together!',
      'واصلوا الطيران داخل الشريط الذهبي… كاد الجميع يجتمعون!',
    ),
    narr(
      { x: 6, y: 73, maxW: 34 },
      'Led by Sami and the golden-horned ram, a glowing crescent of rescued lambs sailed smoothly back toward the warm windmill lights.',
      'وبقيادة سامي والكبش ذي القرنين الذهبيين، أبحر هلالٌ مضيء من الخراف الصغيرة بسلامٍ نحو أضواء الطواحين الدافئة.',
    ),
  ],
  '/stories/cloud-shepherd/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 48 },
      'Beneath starry aurora ribbons, every cloud-lamb curled safely beside their giant golden guardian.',
      'وتحت شرائط الشفق القطبي المرصع بالنجوم، غفا كل خروفٍ صغير بأمان بجوار حارسه العملاق.',
    ),
    speech(
      { x: 2, y: 18, maxW: 42, tail: 'bottom-right' },
      'Counted every single bell—not one lamb missing, and our pasture has grown twice as warm!',
      'أحصيت كل جرسٍ على حدة… لم يغِب خروفٌ واحد، وقد صار مرعانا أدفأ بمرتين!',
    ),
    speech(
      { x: 2, y: 62, maxW: 32, tail: 'top-right' },
      'Look down there, Nimbo—both the sunflower valley and the peach orchards are glowing tonight!',
      'انظر هناك في الأسفل يا نيمبو… وادي عباد الشمس وبساتين الخوخ كلاهما يتلألأ الليلة!',
    ),
    speech(
      { x: 2, bottom: 13, maxW: 56, tail: 'top-right' },
      'Wherever the wind carries our clouds tomorrow, we’ll shepherd the skies together!',
      'وأينما حملت الريح غيومنا غداً، سنرعى السماء معاً دائماً!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 58 },
      'By the fence rested Sami’s crook, the sparkling rain-jar, a golden sunflower, and one pink peach blossom.',
      'وإلى جوار السياج استقرت العصا النحاسية ووعاء المطر الصافي وزهرة عباد شمسٍ ذهبية وزهرة خوخٍ وردية.',
    ),
  ],

  // ── Chapter 4: The Cloud-Harbor Regatta (سباق مرفأ الغيوم) ────────────────
  '/stories/cloud-shepherd/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'One bright morning, a patchwork messenger balloon drifted past the windmills and dropped a golden sealed sky-kite.',
      'وفي صباحٍ مشرق، عبر منطاد بريدٍ ملوّن قرب الطواحين وأسقط رسالةً طائرة مختومة بالشمع الذهبي.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Whoa—caught it!! A golden seal from the floating Cloud-Harbor itself!',
      'أمسكت بها!! إنها رسالةٌ بختمٍ ذهبي من مرفأ الغيوم الطائر نفسه!',
    ),
    speech(
      { x: 14, y: 31, maxW: 32, tail: 'top-right' },
      'Come look, Nimbo—they’ve invited us to sail in the grand Cloud-Harbor Regatta!',
      'تعال وانظر يا نيمبو… لقد دعونا للمشاركة في سباق مرفأ الغيوم الكبير!',
    ),
    speech(
      { x: 26, y: 47, maxW: 23, tail: 'bottom-left' },
      'Look at this blue wind-spiral pennant—our whole flock is invited!',
      'انظر إلى راية لولب الريح الزرقاء هذه… قطيعنا كله مدعو!',
    ),
    speech(
      { x: 6, y: 71, maxW: 36, tail: 'bottom-right' },
      'Fresh blue sails rigged tight—hold on everyone, Cloud-Harbor is straight ahead!',
      'أشرعتنا الزرقاء مشدودة بإحكام… استعدوا يا رفاق، مرفأ الغيوم أمامنا مباشرةً!',
    ),
    narr(
      { right: 6, bottom: 3, maxW: 40 },
      'Through sunlit turquoise cloud arches glided Sami’s raft toward the festive floating spires.',
      'وعبر أقواس الغيم الفيروزية المشرقة، أبحر قارب سامي نحو أبراج المرفأ المزيّنة بالرايات.',
    ),
  ],
  '/stories/cloud-shepherd/images/12.webp': [
    narr(
      { x: 2, y: 26, maxW: 34 },
      'Sunlit timber docks floated above the clouds, bustling with skiffs and cheering sky-sailors.',
      'طفت الأرصفة الخشبية المشمسة فوق الغيوم، تعجّ بقوارب الهلال والبحارة المبتهجين.',
    ),
    speech(
      { x: 54, y: 2, maxW: 32, tail: 'bottom-right' },
      'Welcome to Cloud-Harbor, young shepherd! What a splendid golden-horned ram!',
      'أهلاً بك في مرفأ الغيوم أيها الراعي الشاب! يا له من كبشٍ رائع!',
    ),
    speech(
      { x: 25, y: 41, maxW: 26, tail: 'bottom-left' },
      'Watch that silver whirl-fog around the Sun-Bell Lighthouse—it’s tangling the wind!',
      'انتبه لذلك الضباب الفضي الدوار حول منارة جرس الشمس… إنه يربك الرياح!',
    ),
    speech(
      { right: 6, y: 57, maxW: 38, tail: 'top-right' },
      'Those crosswinds are fierce! Half the racers can barely keep their sails steady!',
      'الرياح المتقاطعة عنيفةٌ جداً! بالكاد يستطيع المتسابقون تثبيت أشرعتهم!',
    ),
    speech(
      { x: 2, y: 66, maxW: 34, tail: 'bottom-right' },
      'Don’t worry—when clouds get tangled, a shepherd’s chime knows how to calm them!',
      'لا تقلقوا… حين تتشابك الغيوم، يعرف رنين الراعي كيف يهدّئها!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 40 },
      'With a deep bronze chime from the starting bell, the grand Cloud-Harbor Regatta began.',
      'وبدقةٍ عميقة من جرس الانطلاق النحاسي، بدأ سباق مرفأ الغيوم الكبير.',
    ),
  ],
  '/stories/cloud-shepherd/images/13.webp': [
    narr(
      { x: 24, y: 2, maxW: 44 },
      'Through towering lavender-and-white cumulus canyons, sky-skiffs and Sami’s wind-raft raced neck and neck.',
      'وعبر وديان الغيوم الشاهقة، تسابقت السفن الهوائية وقارب سامي جنباً إلى جنب في حماس.',
    ),
    speech(
      { x: 2, y: 30, maxW: 42, tail: 'top-right' },
      'Catching the high updraft now!! Keep pace beside me, big friend!',
      'التقطنا تيار الريح العالي الآن!! واصل التقدم إلى جواري يا صديقي العملاق!',
    ),
    narr(
      { x: 38, y: 40, maxW: 26 },
      'Suddenly a spinning silver whirl-cloud snagged a young rival’s crescent glider beside a mossy crag!',
      'وفجأة التقطت دوامة غيمٍ فضية جناح قارب هلالٍ لمتسابق شاب قرب جرفٍ صخري!',
    ),
    speech(
      { right: 6, y: 58, maxW: 38, tail: 'top-left' },
      'My wing’s stuck in the vortex—I can’t pull free on my own!!',
      'علق جناحي داخل الدوامة… لا أستطيع الإفلات وحدي!!',
    ),
    speech(
      { x: 6, y: 69, maxW: 36, tail: 'bottom-right' },
      'Forget first place—hold tight!! Golden melody-ribbon, sweep straight toward his wing!!',
      'لا يهمّ المركز الأول… تمسّك جيداً!! يا شريط اللحن الذهبي، اندفع نحو جناحه الآن!!',
    ),
  ],
  '/stories/cloud-shepherd/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 26 },
      'Sami’s glowing golden notes wrapped softly around the whirl-cloud, unwinding its fury into harmless sparkling mist.',
      'التفّت نغمات سامي الذهبية برفق حول الدوامة ففكّكت غضبها إلى ضبابٍ مضيءٍ هادئ.',
    ),
    speech(
      { x: 6, y: 28, maxW: 34, tail: 'top-right' },
      'You’re clear!! Ride the calm breeze out of the mist—our little rain-lamb’s got your wing!',
      'أصبحت حرّاً!! انطلق مع النسيم الهادئ… خروفنا الصغير يسند جناحك!',
    ),
    speech(
      { x: 6, y: 51, maxW: 30, tail: 'top-left' },
      'Thank you!! You gave up the lead to save me—let’s finish together!',
      'شكراً لك!! تخلّيت عن الصدارة لإنقاذي… لنكمل السباق معاً!',
    ),
    narr(
      { x: 58, y: 39, maxW: 27 },
      'Caught by one sweeping emerald tailwind, every racer soared side by side toward the golden lighthouse.',
      'وبفضل ريحٍ زمردية واحدة، حلّق المتسابقون معاً نحو المنارة الذهبية.',
    ),
    speech(
      { x: 6, y: 66, maxW: 28, tail: 'bottom-right' },
      'We’re crossing the Sun-Bell arch together—every last one of us!!',
      'إننا نعبر قوس جرس الشمس معاً… جميعاً في لحظةٍ واحدة!!',
    ),
    narr(
      { right: 6, y: 65, maxW: 26 },
      'Golden chimes and pink petals rained across the sky for a shared victory.',
      'فتساقطت الألحان الذهبية والبتلات الوردية احتفاءً بفوزٍ مشترك.',
    ),
  ],
  '/stories/cloud-shepherd/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 48 },
      'At golden sunset, sky-lanterns rose over Cloud-Harbor as the captain crowned the gentle ram.',
      'وعند الغروب، حلّقت الفوانيس الذهبية فوق المرفأ بينما تُوِّج الكبش اللطيف بالإكليل.',
    ),
    speech(
      { x: 2, y: 31, maxW: 34, tail: 'bottom-left' },
      'A true sky-sailor never leaves a friend in a storm—this Harbor Wreath belongs to all of you!',
      'البحّار الحقيقي لا يترك صديقاً في العاصفة أبداً… إكليل المرفأ هذا ملككم جميعاً!',
    ),
    speech(
      { right: 2, y: 31, maxW: 38, tail: 'bottom-right' },
      'Cheers to the fastest cloud-ram and the kindest shepherd in the sky!!',
      'نخب أسرع كبش غيمٍ وأطيب راعٍ في السماء بأسرها!!',
    ),
    speech(
      { x: 16, bottom: 22, maxW: 44, tail: 'top-right' },
      'Wait until you see the compass charm the captain gave us—it always points toward fair winds!',
      'انظروا إلى بوصلة الريح التي أهدتنا إياها القبطانة… إنها تشير دائماً نحو النسيم الصافي!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 54 },
      'Beside the crook, rain-jar, sunflower, and peach blossom now hung a gleaming brass compass from Cloud-Harbor.',
      'وبجوار العصا ووعاء المطر وزهرة عباد الشمس والخوخ، تدلّت الآن بوصلةٌ نحاسية لامعة من مرفأ الغيوم.',
    ),
  ],
};
