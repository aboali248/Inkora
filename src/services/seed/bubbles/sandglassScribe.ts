import { narr, speech, type StoryBubble } from './types';

/** Expanded 2-chapter script for The Sandglass Scribe (9 unique pages, 5–6 Fus'ha sentences per page). */
export const SANDGLASS_SCRIBE_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Sand of the Stars (رمال النجوم) ─────────────────────────────
  '/stories/sandglass-scribe/images/01.webp': [
    narr(
      { right: 2, y: 2, maxW: 46 },
      'At dusk, a towering wall of desert sand swept down upon the Great Library beside the Nile.',
      'عند الغسق، زحف جدارٌ عاتٍ من الرمال نحو المكتبة الكبرى على ضفاف النيل.',
    ),
    speech(
      { x: 2, y: 2, maxW: 40, tail: 'bottom-right' },
      'Shut the bronze shutters! Everyone out of the outer courtyard!',
      'أغلقوا النوافذ البرونزية! ليخرج الجميع من الفناء الخارجي فوراً!',
    ),
    speech(
      { x: 2, y: 35, maxW: 44, tail: 'bottom-right' },
      'Not the Star Atlas! If the storm buries these scrolls, centuries of wisdom vanish tonight!',
      'لا، إلا أطلس النجوم! إن دفنت العاصفة هذه البرديات فستضيع قرونٌ من الحكمة الليلة!',
    ),
    narr(
      { right: 2, y: 63, maxW: 44 },
      'Suddenly, the ancient sandglass blazed turquoise—and its golden grains began falling upward.',
      'وفجأةً، توهّجت الساعة الرملية بلون الفيروز… وأخذت ذراتها الذهبية تصعد إلى الأعلى.',
    ),
    speech(
      { right: 2, bottom: 1, maxW: 42, tail: 'top-left' },
      'Upward…? Time itself just stopped!',
      'إلى الأعلى…؟ لقد توقّف الزمن نفسه!',
    ),
  ],
  '/stories/sandglass-scribe/images/02.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Sand and parchment froze motionless beneath the starry observatory arches.',
      'تجمّدت حبات الرمل والبرديات معلّقةً في الهواء تحت أقواس المرصد.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Even the storm wind fell silent… who awakened the guardian of the glass?',
      'حتى ريح العاصفة سكنت تماماً… من أيقظ حارس الساعة الرملية؟',
    ),
    narr(
      { x: 2, y: 61, maxW: 42 },
      'From the upward stream rose a celestial falcon woven of starlight and turquoise wind.',
      'ومن تدفق الرمل الصاعد نهض صقرٌ سماوي منسوج من ضوء النجوم وريح الفيروز.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 38, tail: 'top-right' },
      'A spirit of the old astronomers… please, save these scrolls before the storm strikes!',
      'روح الفلكيين القدماء… أرجوك، أنقذ هذه البرديات قبل أن تدمرها العاصفة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 46, tail: 'top-left' },
      'Choose, young scribe: seal this hall in eternal gold—or set its knowledge free upon the wind.',
      'اختر أيها الكاتب الشاب: أن نحفظ القاعة بذهبٍ أبدي جامد… أم نطلق علومها حرةً مع الريح.',
    ),
  ],
  '/stories/sandglass-scribe/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 28 },
      'A frozen monument of gold—safe forever, yet unread by any living soul.',
      'صرحٌ ذهبي متجمد… آمنٌ للأبد، لكن لن يقرأه إنسانٌ حي.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 28, tail: 'top-left' },
      'Locked behind stone and gold… that isn’t a library, it’s a cage.',
      'محبوسٌ خلف الحجر والذهب… تلك ليست مكتبة، بل سجنٌ صامت.',
    ),
    narr(
      { x: 35, y: 2, maxW: 28 },
      'Tariq lifted the glowing sandglass toward the open sky.',
      'رفع طارقٌ الساعة الرملية المتوهجة عالياً نحو السماء المفتوحة.',
    ),
    speech(
      { x: 35, bottom: 2, maxW: 28, tail: 'top-left' },
      'Knowledge was never meant for a tomb—fly, and scatter every star!',
      'لم يُخلق العلم ليبقى في قبر… حلّق وانثر النجوم كلها!',
    ),
    speech(
      { right: 2, y: 2, maxW: 28, tail: 'bottom-left' },
      'Then bear witness, wise scribe—every word takes wing tonight!',
      'اشهد إذن أيها الكاتب الحكيم… كل كلمةٍ ستحلّق الليلة!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 28 },
      'With joyous wings, the falcon burst through the dome straight into the parting storm.',
      'وبجناحين فرحين، شقّ الصقر القبة محلقاً وسط العاصفة المنفرجة.',
    ),
  ],
  '/stories/sandglass-scribe/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'A river of golden starlight drifted gently over the Nile, lighting every rooftop and sailboat below.',
      'انساب نهرٌ من ضوء النجوم الذهبي فوق النيل، فأضاء الأسطح والمراكب الشراعية كلها.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'The sandstorm turned into rain of gold! Come outside, everyone!',
      'تحوّلت العاصفة الرملية إلى مطرٍ من ذهب! اخرجوا جميعاً لتروا السماء!',
    ),
    speech(
      { right: 2, y: 54, maxW: 42, tail: 'bottom-left' },
      'Look, Mother—the stars are writing themselves right onto our scrolls!',
      'انظري يا أمي… النجوم تكتب نفسها فوق أوراقنا!',
    ),
    speech(
      { x: 2, y: 66, maxW: 40, tail: 'top-right' },
      'Not a single poem or star-chart was lost… now a thousand libraries live across the river.',
      'لم تضِع قصيدةٌ واحدة ولا خريطة نجوم… الآن تحيا ألف مكتبةٍ على ضفتي النيل.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 48 },
      'The old sandglass stood empty at last—for every child along the river now carried its light.',
      'فرغت الساعة الرملية أخيراً… لأن كل طفلٍ على ضفاف النيل بات يحمل نورها.',
    ),
  ],

  // ── Chapter 2: The Caravan of Lost Stars (قافلة النجوم الضائعة) ───────────
  '/stories/sandglass-scribe/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Weeks later, a weary camel caravan stumbled back to the Nile harbor from the Great Western Desert.',
      'بعد أسابيع، عادت قافلةٌ منهكة إلى ميناء النيل قادمةً من الصحراء الغربية الكبرى.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Black mirage fog swallowed the Star Road! The scholars of the Oasis of the Astrolabe are stranded beyond the dunes!',
      'ابتلع ضباب السراب طريق النجوم! لقد حوصر علماء واحة الإسطرلاب خلف الكثبان!',
    ),
    narr(
      { x: 2, y: 51, maxW: 34 },
      'Inside his candlelit study, Tariq gasped as a lone turquoise spark woke inside his empty sandglass.',
      'وداخل غرفته، شهق طارق حين استيقظت ذرة فيروزٍ واحدة في ساعته الرملية الفارغة.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'I thought the glass was empty forever… why is one single star-grain calling now?',
      'ظننت الساعة قد فرغت للأبد… لماذا تنادي ذرة نجمٍ واحدة الآن؟',
    ),
    narr(
      { x: 52, y: 51, maxW: 26 },
      'A beam of turquoise light pointed steadily west.',
      'وانطلق شعاعٌ فيروزي يشير بثبات نحو الغرب.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'It’s pointing straight to the lost caravan! Pack the ink and blank scrolls—we ride tonight!',
      'إنه يشير مباشرةً إلى القافلة التائهة! أعدّوا الحبر والبرديات الفارغة… سننطلق الليلة!',
    ),
  ],
  '/stories/sandglass-scribe/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'Under a river of desert stars, Tariq rode westward atop a swift white camel.',
      'وتحت نهر نجوم الصحراء، انطلق طارق غرباً على صهوة جملٍ أبيض سريع.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Follow the turquoise trail on the sand, friend—every step brings us closer to the oasis!',
      'اتبع هذا الخيط الفيروزي فوق الرمال يا رفيقي… كل خطوةٍ تقرّبنا من الواحة!',
    ),
    narr(
      { right: 2, y: 2, maxW: 42 },
      'Ahead reared towering curling waves of indigo mirage mist that erased every landmark.',
      'وأمامهما ارتفعت أمواجٌ شاهقة من ضباب السراب الكحلي تمحو كل معلمٍ في الطريق.',
    ),
    speech(
      { right: 2, y: 40, maxW: 42, tail: 'top-left' },
      'No compass works inside a mirage storm… we need eyes that can see above the clouds!',
      'لا تعمل أي بوصلة داخل عاصفة السراب… نحتاج عيوناً تبصر من فوق السحاب!',
    ),
    narr(
      { x: 52, y: 51, maxW: 36 },
      'From the starry cosmos swooped an old friend woven of turquoise wind.',
      'ومن أعالي السماء هبط صديقٌ قديم منسوج من ريح الفيروز.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'You answered my call again, Star Falcon! Lead us straight to the stranded scholars!',
      'لقد لبّيت ندائي مجدداً يا صقر النجوم! قدنا مباشرةً إلى العلماء المحاصرين!',
    ),
  ],
  '/stories/sandglass-scribe/images/07.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'Beyond the dune crest huddled the lost caravan beside one dying campfire.',
      'خلف الكثيب تجمّعت القافلة التائهة حول نارٍ تكاد تنطفئ.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Hold fast, everyone—a light is breaking through the mirage!',
      'اصمدوا جميعاً… ثمة نورٌ يشق ضباب السراب نحونا!',
    ),
    speech(
      { x: 2, y: 36, maxW: 32, tail: 'bottom-right' },
      'Fly straight through the heart of the storm, Falcon—open the Star Road!',
      'انطلق نحو قلب العاصفة يا صقر… افتح طريق النجوم من جديد!',
    ),
    narr(
      { right: 2, y: 51, maxW: 38 },
      'With a flash of turquoise fire, the mirage split into twin curtains of living constellations.',
      'وبوميضٍ فيروزي باهر، انشق السراب إلى ستارتين من الكوكبات المضيئة.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Every desert route is clear again—let me ink the new star-chart for your guides!',
      'عادت جميع مسارات الصحراء واضحةً… دعوني أخط خريطة النجوم الجديدة لمرشديكم!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'May the heavens bless you, young scribe—you brought both wisdom and daylight to the dunes!',
      'باركتك السماء أيها الكاتب الشاب… لقد حملت إلينا الحكمة والنور وسط الكثبان!',
    ),
  ],
  '/stories/sandglass-scribe/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'At last the emerald palms and turquoise pools of the Oasis of the Astrolabe welcomed them home.',
      'وأخيراً استقبلتهم نخيل واحة الإسطرلاب وبركها الفيروزية تحت قبة السماء المرصّعة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Light the tower beacons! Our travelers have returned safely across the Star Road!',
      'أشعلوا منارات الأبراج! لقد عاد مسافرونا سالمين عبر طريق النجوم!',
    ),
    speech(
      { right: 2, y: 49, maxW: 42, tail: 'top-left' },
      'Look how bright the desert beacons shine—you can see them halfway to the Nile!',
      'انظروا إلى بريق منارات الصحراء… تُرى من منتصف الطريق إلى النيل!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Accept this turquoise astrolabe, Tariq—so our seven desert libraries may never lose touch again.',
      'اقبل هذا الإسطرلاب الفيروزي يا طارق… حتى لا تنقطع صلة مكتباتنا السبع أبداً.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Inside his sandglass woke seven radiant turquoise stars—one for every library linked by light.',
      'وفي ساعته الرملية تألّقت سبع ذرات فيروزٍ مضيئة… واحدةٌ لكل مكتبةٍ جمعها النور.',
    ),
  ],
  '/stories/sandglass-scribe/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'At golden sunrise, Tariq sailed home down the Nile aboard a white-sailed felucca brimming with new scrolls.',
      'وعند الشروق الذهبي، أبحر طارق عائداً في النيل على متن فلوكةٍ عامرة بالبرديات الجديدة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Farewell for now, Star Falcon—watch over the desert roads until we fly again!',
      'وداعاً إلى لقاءٍ قريب يا صقر النجوم… احرس دروب الصحراء حتى نحلّق معاً مجدداً!',
    ),
    speech(
      { x: 2, y: 44, maxW: 36, tail: 'bottom-right' },
      'Wait until the children by the river see the new oasis maps we brought back!',
      'انتظروا حتى يرى أطفال الضفة خرائط الواحات الجديدة التي جلبناها معنا!',
    ),
    speech(
      { right: 2, bottom: 16, maxW: 42, tail: 'top-left' },
      'A library isn’t four stone walls… it’s every road that carries a story forward.',
      'ليست المكتبة أربعة جدرانٍ حجرية… بل كل طريقٍ يحمل قصةً إلى الأمام.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'On Tariq’s sunlit desk lay the new Star Atlas beside seven glowing grains of living sand.',
      'وعلى مكتب طارق المشرق استقر أطلس النجوم الجديد إلى جوار سبع ذراتٍ مضيئة من الرمل الحي.',
    ),
  ],

  // ── Chapter 3: The Eclipse of the Seven Libraries (كسوف المكتبات السبع) ───
  '/stories/sandglass-scribe/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'At high noon, a rare silver solar eclipse cast sudden twilight over the domed Great Library beside the Nile.',
      'في قلب الظهيرة، خيّم كسوفٌ شمسي نادر بظلاله الفضية على مدينة المكتبة الكبرى على ضفة النيل.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Look toward the desert hills—all seven oasis beacons are dimming in the shadow!',
      'انظروا نحو تلال الصحراء… منارات الواحات السبع تضعف جميعاً وسط الظلام!',
    ),
    speech(
      { x: 2, y: 40, maxW: 40, tail: 'top-right' },
      'Even the river wind stopped… why did the sun vanish at midday?',
      'حتى نسيم النيل سكن تماماً… لماذا اختفت الشمس في وضح النهار؟',
    ),
    narr(
      { x: 2, y: 52, maxW: 36 },
      'Inside his study, all seven turquoise stars floated upward inside Tariq’s sandglass.',
      'وداخل غرفته، ارتفعت ذرات الفيروز السبع معاً داخل ساعة طارق الرملية.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'They’re pointing straight up to the ancient Mirror-Lens Dome—the old astronomers built it for this very eclipse!',
      'إنها تشير مباشرةً إلى قبة المرآة العتيقة… لقد بناها الفلكيون القدماء لأجل هذا الكسوف بالذات!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Ready to climb the great dome, Star Falcon?! Let’s wake the mirror before totality peaks!',
      'أمستعدٌّ للصعود إلى القبة الكبرى يا صقر النجوم؟! لنوقظ المرآة قبل بلوغ ذروة الكسوف!',
    ),
  ],
  '/stories/sandglass-scribe/images/11.webp': [
    narr(
      { x: 2, y: 26, maxW: 34 },
      'Up the spiral sandstone dome raced Tariq beside towering bronze star-rings while the Star Falcon circled overhead.',
      'صعد طارق درجات القبة الحجرية مسرعاً بمحاذاة حلقات النجوم البرونزية بينما حلّق الصقر فوقه.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Just twenty more steps to the crown—hold steady, eclipse!',
      'عشرون درجةً فقط نحو القمة… انتظرني أيها الكسوف!',
    ),
    speech(
      { right: 2, y: 40, maxW: 44, tail: 'top-left' },
      'Heave the bronze lever—there goes a century of desert dust! Now lock the mirror straight onto the silver ring!',
      'ادفع العتلة البرونزية بقوة… ها قد تطاير غبار قرنٍ كامل! والآن وجّه المرآة نحو هالة الكسوف!',
    ),
    narr(
      { x: 51, y: 65, maxW: 34 },
      'Across the desert oases, scholars raised their bronze astrolabes in answer.',
      'وعبر واحات الصحراء، رفع العلماء إسطرلاباتهم البرونزية استجابةً للنداء.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'We see Tariq’s turquoise signal from the Nile! Align every desert mirror toward the center!',
      'نرى إشارة طارق الفيروزية من النيل! وجّهوا كل مرآةٍ صحراوية نحو المركز!',
    ),
  ],
  '/stories/sandglass-scribe/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 24 },
      'Tariq lifted the sandglass into the golden cradle.',
      'رفع طارق الساعة الرملية إلى موضع العدسة الذهبية.',
    ),
    speech(
      { x: 46, y: 2, maxW: 34, tail: 'bottom-left' },
      'Seven libraries, one sky—let the stars speak across every horizon!',
      'سبع مكتباتٍ وسماءٌ واحدة… لتتحدّث النجوم عبر كل أفق!',
    ),
    narr(
      { x: 2, y: 65, maxW: 30 },
      'The Star Falcon fanned seven golden arcs of living constellations across the eclipse.',
      'فنشر صقر النجوم سبعة أقواسٍ ذهبية من الكوكبات المضيئة في سماء الكسوف.',
    ),
    speech(
      { x: 35, bottom: 2, maxW: 30, tail: 'top-right' },
      'Quick—dip your reeds! Every hidden star-route is glowing overhead!',
      'أسرعوا بأقلام القصب! كل دروب النجوم الخفية تتلألأ فوقنا!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 30, tail: 'top-left' },
      'I’ve got the Western Oasis chart—every rooftop can read the heavens!',
      'رسمت خريطة الواحة الغربية… كل سطحٍ بات يقرأ السماء اليوم!',
    ),
  ],
  '/stories/sandglass-scribe/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'As golden sunlight returned over the Nile, white-sailed feluccas and camel caravans arrived from all seven desert oases.',
      'ومع عودة ضوء الشمس فوق النيل، أقبلت الفلوكات الشراعية وقوافل الإبل من الواحات السبع كلها.',
    ),
    speech(
      { x: 2, y: 40, maxW: 42, tail: 'top-right' },
      'Welcome to the Great Library harbor! Every scholar from east to west followed the constellations home!',
      'أهلاً بكم في ميناء المكتبة الكبرى! لقد تبع كل عالمٍ من الشرق والغرب خرائط النجوم إلينا!',
    ),
    speech(
      { right: 2, y: 40, maxW: 40, tail: 'top-left' },
      'Fresh scrolls from the Oasis of the Astrolabe—two hundred new star-poems!',
      'بردياتٌ جديدة من واحة الإسطرلاب… مئتا قصيدةٍ فلكية جديدة!',
    ),
    speech(
      { x: 2, y: 52, maxW: 40, tail: 'bottom-right' },
      'One brass astrolabe and one blank scroll for each of you—who wants to map tonight’s moon?',
      'إسطرلابٌ نحاسي وبرديةٌ فارغة لكل واحدٍ منكم… من يريد رسم خريطة قمر الليلة؟',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Me first, Tariq! Teach us how to read the falcon constellation!',
      'أنا أولاً يا طارق! علّمنا كيف نقرأ كوكبة الصقر المضيء!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Around the sunlit courtyard pool, desert elders and Nile children became one living school of the stars.',
      'وحول بركة الفناء المشرق، اجتمع شيوخ الصحراء وأطفال النيل في مدرسةٍ حية للنجوم.',
    ),
  ],
  '/stories/sandglass-scribe/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'At golden sunset above the wide Nile, the first evening stars woke across a sky newly linked by light.',
      'وعند الغروب الذهبي فوق النيل الواسع، استيقظت أولى نجوم المساء في سماءٍ وحّدها النور.',
    ),
    speech(
      { x: 2, y: 31, maxW: 34, tail: 'bottom-right' },
      'Soar freely, Star Falcon—until the next sky calls our names!',
      'حلّق بحريةٍ يا صقر النجوم… حتى تنادينا السماء مجدداً!',
    ),
    speech(
      { x: 2, bottom: 28, maxW: 44, tail: 'top-right' },
      'Seven libraries glowing from river to dune… not one story will ever fade in the dark.',
      'سبع مكتباتٍ تتلألأ من النهر حتى الكثبان… لن تخبو قصةٌ واحدة في الظلام بعد اليوم.',
    ),
    speech(
      { x: 2, bottom: 15, maxW: 44, tail: 'top-right' },
      'Tomorrow we open the new children’s observatory at dawn!',
      'وغداً عند الفجر نفتتح مرصد الأطفال الجديد!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 44 },
      'Inside the quiet study glowed seven orbiting turquoise stars beside the open Star Atlas.',
      'وداخل الغرفة الهادئة تألّقت سبع نجومٍ فيروزية تدور بهدوء إلى جوار أطلس النجوم.',
    ),
  ],

  // ── Chapter 4: The Oasis of Living Ink (واحة الحبر الحي) ──────────────────
  '/stories/sandglass-scribe/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'At dawn atop the new Children’s Observatory, the Star Falcon swooped down carrying a glowing turquoise scroll.',
      'وعند الفجر فوق مرصد الأطفال الجديد، هبط صقر النجوم حاملاً برديةً متوهّجةً بشريطٍ فيروزي.',
    ),
    speech(
      { x: 2, y: 51, maxW: 44, tail: 'bottom-right' },
      'This crescent palm emblem marks the hidden Oasis of Living Ink—lost beyond the western cliffs for three centuries!',
      'شعار النخلة والهلال هذا يدلّ على واحة الحبر الحي المخفية وراء الجروف الغربية منذ ثلاثة قرون!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'With ink from that spring, every child’s star-scroll will glow brightly enough to read even at midnight!',
      'وبحبر ذلك النبع ستضيء برديات الأطفال جميعاً بنورٍ يُقرأ حتى في قلب الليل!',
    ),
    narr(
      { x: 52, y: 51, maxW: 28 },
      'Setting white sail across the Nile, Tariq and his young apprentices followed the falcon west.',
      'فرفع طارق وتلميذاه الشراع الأبيض فوق النيل يتبعون الصقر نحو الغرب.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Trim the sail, young scribes—our Star Falcon spots the sandstone canyon ahead!',
      'اضبطوا الشراع أيها الكتّاب الصغار… صقر النجوم لمح وادي الصخر الذهبي أمامنا!',
    ),
  ],
  '/stories/sandglass-scribe/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Hidden between carved sandstone arches and tall palms gleamed a turquoise spring brimming with liquid stardust.',
      'وبين أقواس الصخر المنحوتة والنخيل الباسق، تلألأ نبعٌ فيروزي تسبح فيه ذرّات النجوم.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'The Oasis of Living Ink… the old desert poems were true after all!',
      'إنها واحة الحبر الحي… لقد صدقت قصائد الصحراء القديمة حقاً!',
    ),
    narr(
      { x: 2, y: 35, maxW: 38 },
      'When Tariq dipped his brass reed pen, constellations and a sparkling golden gazelle leapt right off their scrolls!',
      'وحين غمس طارق قلمه النحاسي في الماء، وثبت الكوكبات وغزالٌ ذهبي مضيء من فوق البرديات!',
    ),
    speech(
      { right: 2, y: 35, maxW: 29, tail: 'bottom-right' },
      'Look—our poems are dancing in the air like living starlight!',
      'انظروا… قصائدنا تتراقص في الهواء كأنها ضوء نجومٍ حيّ!',
    ),
    narr(
      { x: 2, y: 68, maxW: 36 },
      'By starlight, desert nomads and Nile scholars gathered around the pool sharing luminous stories.',
      'وتحت النجوم اجتمع علماء الصحراء وأطفال النيل حول النبع يتبادلون القصص المضيئة.',
    ),
    speech(
      { right: 2, y: 68, maxW: 36, tail: 'bottom-right' },
      'Fill every crystal bottle—this light belongs to every library across the sands!',
      'املؤوا كل قارورةٍ بلورية… هذا النور ملكٌ لكل مكتبةٍ على امتداد الصحراء!',
    ),
  ],
  '/stories/sandglass-scribe/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Next sunrise above the Great Nile Library, a new generation of young scribes raised scrolls glowing with living turquoise ink.',
      'وفي شروق اليوم التالي فوق المكتبة الكبرى، رفع جيلٌ جديد من الكتّاب الصغار بردياتٍ تضيء بالحبر الحي.',
    ),
    speech(
      { x: 2, y: 22, maxW: 36, tail: 'bottom-right' },
      'From river harbor to desert dune, every child now holds a piece of the sky!',
      'من ميناء النهر حتى كثبان الصحراء، بات كل طفلٍ يحمل قطعةً من السماء!',
    ),
    speech(
      { right: 2, y: 18, maxW: 34, tail: 'bottom-left' },
      'Fly high, Star Falcon—our stories will travel farther than any caravan!',
      'حلّق عالياً يا صقر النجوم… فقصصنا ستسافر أبعد من كل القوافل!',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 44, tail: 'top-right' },
      'Look, Tariq! Our scrolls glow just as brightly as the morning sun!',
      'انظر يا طارق! بردياتنا تتلألأ بضياءٍ يضاهي شمس الصباح!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 54 },
      'On the carved cedar desk shone the turquoise sandglass, astrolabe, living-ink crystal bottle, reed pen, and open Star Atlas.',
      'وعلى المكتب الخشبي المنحوت لمعت الساعة الرملية والإسطرلاب وقارورة الحبر الحي وقلم القصب وأطلس النجوم.',
    ),
  ],
};
