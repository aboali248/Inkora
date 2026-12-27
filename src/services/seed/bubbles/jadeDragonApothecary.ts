import { narr, speech, type StoryBubble } from './types';

/** Illustrated story script for The Jade Dragon Apothecary (15 unique pages across 4 chapters, 5–6 Fus'ha sentences per page). */
export const JADE_DRAGON_APOTHECARY_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Tea of the Moon-Orchid (شاي سحلبية القمر) ──────────────────
  '/stories/jade-dragon-apothecary/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 38 },
      'High on the misty jade cliffs, young apothecary Mei-Lin brewed quiet cures beside her miniature emerald dragon Qing.',
      'فوق جروف اليشم الضبابية، كانت الصيدلانية الشابة مي لين تحضّر الأعشاب الشافية برفقة تنينها الصغير تشينغ.',
    ),
    speech(
      { x: 3, y: 43, maxW: 42, tail: 'top-right' },
      'Out of the jasmine tea jar, Qing! You’ll get emerald scales in the blossoms again!',
      'اخرج من جرة شاي الياسمين يا تشينغ! ستملأ الأزهار بومضاتك الذهبية مجدداً!',
    ),
    speech(
      { right: 3, y: 43, maxW: 40, tail: 'top-left' },
      'Wait—someone’s knocking at our lantern gate so late in the evening…',
      'مهلاً… ثمة من يطرق بوابة الفانوس في هذه الساعة المتأخرة…',
    ),
    speech(
      { x: 3, y: 55, maxW: 38, tail: 'bottom-left' },
      'Forgive me, Miss Mei-Lin… winter chill stole my voice, and the children wait for tomorrow’s tale.',
      'اعذريني يا آنسة مي لين… لقد سلبني برد الشتاء صوتي، والأطفال ينتظرون حكاية الغد.',
    ),
    speech(
      { x: 3, bottom: 3, maxW: 44, tail: 'top-right' },
      'Your pulse is faint from mountain frost… ordinary ginger won’t warm this chill in time.',
      'نبضك ضعيفٌ بسبب صقيع الجبل… ولن يكفي الزنجبيل العادي لردّ الدفء قبل الفجر.',
    ),
    speech(
      { right: 3, bottom: 3, maxW: 44, tail: 'top-left' },
      'Only two petals of the midnight Moon-Orchid can mend a frost-bound voice—pack your sparks, Qing!',
      'وحدهما بتلتان من سحلبية القمر تُعيدان الصوت الدافئ… استعد بومضاتك يا تشينغ!',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/02.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Under a silver full moon, Mei-Lin climbed the mossy bamboo steps while tiny Qing lit the mist with golden sparks.',
      'وتحت بدرٍ فضيٍّ مكتمل، صعدت مي لين درجات الخيزران المبللة بينما أضاء تشينغ الضباب بشراره الذهبي.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 46, tail: 'top-right' },
      'Careful on the wet moss, Qing—we can already hear the waterfall crag just ahead!',
      'انتبه على الطحالب المبللة يا تشينغ… لقد اقتربنا من شلال الصخرة العليا!',
    ),
    narr(
      { right: 3, y: 3, maxW: 36 },
      'Beside the silver pool bloomed one luminous Moon-Orchid—guarded by an ancient mossy stone-turtle.',
      'وبجوار البركة الفضية تفتّحت سحلبية القمر المضيئة… يحرسها سلحفاةٌ حجرية عتيقة.',
    ),
    speech(
      { right: 3, y: 41, maxW: 40, tail: 'top-left' },
      'What a magnificent mountain guardian… we must never pluck from his pool without asking.',
      'يا له من حارس جبلٍ مهيب… لن نقطف شيئاً من بركته من دون استئذان.',
    ),
    speech(
      { right: 3, y: 52, maxW: 40, tail: 'bottom-left' },
      'Honored Elder of the Mist—please accept this sweet honey-ginger sachet for just two petals to heal a kind storyteller.',
      'يا شيخ الضباب الجليل… تفضّل كيس العسل والزنجبيل هذا مقابل بتلتين فقط لشفاء راوٍ طيب.',
    ),
    speech(
      { right: 3, bottom: 3, maxW: 40, tail: 'top-left' },
      'Hehe—look how politely Qing is bowing with his tiny paws too!',
      'انظر كيف ينحني تشينغ بأدبٍ شديد بيديه الصغيرتين أيضاً!',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Touched by their respect, the gentle stone-turtle smiled and parted the silver mist around the flower.',
      'سرّ الحارس العجوز بأدبهما، فابتسم وأزاح الضباب الفضي برفق عن الزهرة المضيئة.',
    ),
    speech(
      { x: 2, y: 35, maxW: 36, tail: 'top-right' },
      'Just two petals, gently clipped—leaving the Moon-Orchid whole to bloom for many moons.',
      'بتلتان اثنتان فقط برفق… لتبقى سحلبية القمر كاملةً وتزهر لليالٍ طويلة.',
    ),
    narr(
      { x: 2, y: 49, maxW: 34 },
      'Back inside the pavilion, Qing breathed a soft swirl of emerald fire beneath the clay teapot.',
      'وبالعودة إلى الصيدلية، نفث تشينغ لهباً زمردياً لطيفاً أسفل إبريق الفخار.',
    ),
    speech(
      { x: 22, y: 69, maxW: 38, tail: 'top-right' },
      'Steady heat, Qing—not too fierce! Watch the silver petals release their starlight.',
      'حرارةٌ هادئة يا تشينغ لا تبالغ! انظر كيف تذوب البتلات الفضية بنورها العذب.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Oh… warmth is rushing back through my chest already! My voice feels twenty winters younger!',
      'آه… الدفء يعود إلى صدري بالفعل! أشعر أن صوتي استعاد شبابه من جديد!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Fragrant silver-emerald mist curled through the room as the storyteller’s smile returned.',
      'فانساب البخار الفضي العطر في الغرفة وعادت الابتسامة الدافئة إلى وجه الراوي.',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'By golden-teal sunrise, plum blossoms drifted over the courtyard as the storyteller’s clear voice rang out again.',
      'وعند الشروق الذهبي، تساقطت أزهار البرقوق فوق الفناء بينما عاد صوت الراوي الصافي يملأ الجبل.',
    ),
    speech(
      { x: 2, y: 40, maxW: 40, tail: 'bottom-left' },
      '“…and so the tiny emerald dragon bowed to the ancient turtle of the mist!”',
      '«…وهكذا انحنى التنين الزمردي الصغير إجلالاً لحارس الضباب العتيق!»',
    ),
    speech(
      { right: 2, y: 41, maxW: 38, tail: 'top-left' },
      'Hear that, Qing? He already turned our midnight errand into his newest legend!',
      'أتسمع ذلك يا تشينغ؟ لقد حوّل رحلتنا الليلية بالفعل إلى أحدث حكاياته!',
    ),
    speech(
      { x: 2, bottom: 14, maxW: 52, tail: 'top-right' },
      'Tell us the part about the glowing silver flower again, Grandpa!',
      'أعِد علينا جزء الزهرة الفضية المضيئة مجدداً يا جدي!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 54 },
      'On Mei-Lin’s sunlit desk rested the clay teapot, one glowing petal vial, and her jade hairpin.',
      'وعلى مكتب مي لين المشرق استقر إبريق الشاي وقارورة البتلة المضيئة ودبوس اليشم الأخضر.',
    ),
  ],

  // ── Chapter 2: The Sleeping Bell of the Bamboo Bridge (جرس جسر الخيزران النائم) ──
  '/stories/jade-dragon-apothecary/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'A few mornings later, a breathless young lantern-maker hurried into Mei-Lin’s sunlit cliffside apothecary.',
      'وبعد بضعة صباحات، هرع صانع فوانيسٍ شاب لاهثاً إلى صيدلية مي لين المشرقة فوق الجرف.',
    ),
    speech(
      { x: 6, y: 49, maxW: 38, tail: 'top-left' },
      'Miss Mei-Lin! Strange blue frost crept over our bronze fog-bell—now it won’t ring!',
      'يا آنسة مي لين! زحف صقيعٌ أزرق غريب فوق جرس الضباب… ولم يعد يرنّ أبداً!',
    ),
    narr(
      { right: 6, y: 39, maxW: 36 },
      'Far below in the valley, thick silver fog swallowed the Bamboo Bridge and the riverboats trying to cross.',
      'وفي الأسفل غمر ضبابٌ فضي كثيف جسر الخيزران وقوارب النهر التي تحاول العبور.',
    ),
    speech(
      { right: 6, y: 56, maxW: 38, tail: 'top-left' },
      'Without the warning bell’s chime, the lantern-boats could drift right onto the canyon rocks!',
      'ومن دون رنين جرس التحذير، قد تنجرف قوارب الفوانيس نحو صخور الوادي!',
    ),
    speech(
      { x: 2, y: 68, maxW: 38, tail: 'bottom-right' },
      'That’s not winter frost—Qing smells gentle spirit-chill clinging to the bronze!',
      'هذا ليس صقيع شتاءٍ عادياً… تشينغ يشمّ برودة روحٍ لطيفة عالقة بالنحاس!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Pack sweet osmanthus and cinnamon! Let’s warm whoever is hiding in that bell!',
      'لنحزم الأوسمانثوس الحلو والقرفة! سندفّئ من يختبئ داخل ذلك الجرس!',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Guided by Mei-Lin’s brass lantern and Qing’s golden sparks, they stepped out across the misty Bamboo Bridge.',
      'وبهدي فانوس مي لين النحاسي وشرار تشينغ الذهبي، عبروا معاً فوق جسر الخيزران الغارق في الضباب.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Stay close to the lantern glow—the central bell-pavilion is just ahead in the mist!',
      'ابقَ قريباً من ضوء الفانوس… فجناح الجرس الأوسط أمامنا مباشرةً وسط الضباب!',
    ),
    narr(
      { right: 4, y: 3, maxW: 36 },
      'High under the carved wooden eaves hung the grand bronze fog-bell, sealed completely silent beneath pale icicles.',
      'وعالياً تحت السقف الخشبي المنقوش تدلّى جرس الضباب الكبير صامتاً تماماً تحت قشور الجليد.',
    ),
    speech(
      { right: 4, y: 58, maxW: 28, tail: 'bottom-left' },
      'Oh, look! A tiny shivering mist-fox spirit curled around the clapper just to stay out of the wind!',
      'آه انظروا! ثعلب ضبابٍ صغير مرتجف يلتفّ حول لسان الجرس هرباً من الريح!',
    ),
    speech(
      { x: 57, bottom: 1, maxW: 36, tail: 'top-right' },
      'Don’t be scared, little spirit—Qing and I brought a cozy warm remedy just for you!',
      'لا تخف أيها الروح الصغير… لقد أحضرتُ لك أنا وتشينغ شراباً دافئاً مريحاً!',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/07.webp': [
    narr(
      { x: 40, y: 5, maxW: 30 },
      'Over her portable brazier warmed by Qing’s soft emerald flame, Mei-Lin poured fragrant cinnamon-osmanthus tea.',
      'وفوق موقدها الصغير الذي أشعله تشينغ بلهبٍ زمردي هادئ، صبّت مي لين شاي القرفة والأوسمانثوس العطر.',
    ),
    speech(
      { x: 6, y: 30, maxW: 34, tail: 'top-right' },
      'Line that wicker basket with warm red silk—our little guest deserves a softer bed than cold bronze!',
      'بطّن تلك السلة بالحرير الأحمر الدافئ… ضيفنا الصغير يستحق فراشاً أنعم من النحاس البارد!',
    ),
    speech(
      { x: 6, y: 53, maxW: 30, tail: 'top-right' },
      'There you go, little mist-fox! Sip slowly—look how all the frost is melting into golden sparkles!',
      'تفضّل يا ثعلب الضباب الصغير! ارتشف بهدوء… انظر كيف يذوب الصقيع كله في شراراتٍ ذهبية!',
    ),
    speech(
      { x: 37, y: 64, maxW: 34, tail: 'bottom-left' },
      'Listen!! The bronze bell is ringing clear—sweeping the whole fog away!',
      'أصغوا!! عاد الجرس النحاسي يرنّ بصفاء… وصداه الذهبي يبدّد الضباب كله!',
    ),
    speech(
      { x: 6, bottom: 3, maxW: 38, tail: 'top-left' },
      'He looks so happy beside my lantern! I’ll guard his warm basket every night!',
      'يبدو سعيداً جداً بجوار فانوسي! سأرعى سلّته الدافئة كل ليلة!',
    ),
    narr(
      { right: 6, bottom: 3, maxW: 42 },
      'Below the singing bridge, relieved riverboats glided safely along the clear waters.',
      'وتحت الجسر الصادح، انسابَت قوارب النهر مطمئنةً فوق المياه الفيروزية الصافية.',
    ),
  ],

  // ── Chapter 3: Festival of the Jade Lanterns (مهرجان فوانيس اليشم — الجزء الأول) ──
  '/stories/jade-dragon-apothecary/images/08.webp': [
    narr(
      { x: 4, y: 2, maxW: 36 },
      'At dusk, the mountain courtyard glowed beneath blooming plum trees for the annual Jade Lantern Festival.',
      'وعند الغسق، أضاء فناء القرية الجبلية تحت أشجار البرقوق المزهرة احتفالاً بمهرجان فوانيس اليشم السنوي.',
    ),
    speech(
      { right: 4, y: 2, maxW: 36, tail: 'bottom-left' },
      'Behold our grand silk dragon-lantern! Tonight its light will lead the whole village procession!',
      'تأملوا فانوس التنين الحريري العظيم! الليلة سيقود نوره موكب القرية بأكملها!',
    ),
    narr(
      { x: 5, y: 37, maxW: 38 },
      'Suddenly a sharp mountain wind swept across the blossoms, snuffing the great dragon-lantern’s wick into smoke!',
      'وفجأة هبّت ريح جبلية عاتية بين الأزهار، فأطفأت فتيل فانوس التنين العظيم في سحابة دخان!',
    ),
    speech(
      { x: 54, y: 58, maxW: 40, tail: 'top-left' },
      'My flint won’t hold in this gust! How can the festival begin if the dragon-lantern stays dark?!',
      'لن تصمد شرارة القداحة في هذه الريح! كيف يبدأ المهرجان وفانوس التنين مطفأ؟!',
    ),
    speech(
      { x: 5, y: 71, maxW: 30, tail: 'bottom-right' },
      'Don’t worry—Moon-Orchid shimmer and golden osmanthus hold steady light even in mountain wind!',
      'لا تقلقوا… فبريق سحلبية القمر والأوسمانثوس الذهبي يحفظ الضوء ثابتاً حتى في ريح الجبل!',
    ),
    narr(
      { right: 5, y: 74, maxW: 30 },
      'Beside the cheering mist-fox, tiny Qing flared with emerald sparks—ready to ignite the festival sky.',
      'وإلى جوار ثعلب الضباب المبتهج، تأهّب تشينغ بشراره الزمردي لإشعال سماء المهرجان.',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/09.webp': [
    narr(
      { right: 4, y: 3, maxW: 32 },
      'Mei-Lin sprinkled shimmering Moon-Orchid dust and golden osmanthus onto the lantern’s brass hearth.',
      'نثرت مي لين بريق سحلبية القمر وأزهار الأوسمانثوس الذهبية فوق موقد الفانوس النحاسي.',
    ),
    speech(
      { x: 4, y: 21, maxW: 36, tail: 'top-right' },
      'Hold the silk frame steady—now, Qing, give it your gentlest emerald flame!',
      'ثبّت الإطار الحريري جيداً… والآن يا تشينغ، أطلق ألطف لهبٍ زمردي!',
    ),
    speech(
      { x: 36, y: 36, maxW: 32, tail: 'bottom-left' },
      'Look at that starlight fire—the mountain wind can’t touch it!',
      'انظروا إلى اللهب النجمي… لم تعد ريح الجبل تقوى على إطفائه!',
    ),
    narr(
      { x: 5, y: 53, maxW: 38 },
      'With one soaring swirl from Qing, the great silk dragon blazed to life in steady jade-gold light.',
      'وبدورةٍ محلّقة واحدة من تشينغ، اشتعل التنين الحريري العظيم بنورٍ يشمي وذهبي ثابت.',
    ),
    speech(
      { x: 5, y: 67, maxW: 36, tail: 'bottom-right' },
      'Hurray!! The Jade Dragon Lantern is glowing brighter than the full moon itself!',
      'مرحى!! لقد أضاء فانوس التنين اليشمي أشد سطوعاً من البدر المكتمل نفسه!',
    ),
    narr(
      { right: 5, y: 66, maxW: 34 },
      'As pink plum petals danced around the cheering crowd, the little mist-fox leaped happily into the night.',
      'وبينما تراقصت بتلات البرقوق الوردية حول الحشد المبتهج، قفز ثعلب الضباب الصغير فرحاً في الليل.',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/10.webp': [
    narr(
      { x: 4, y: 2, maxW: 42 },
      'From her cliffside balcony, Mei-Lin watched jade and amber lanterns rise across the valley.',
      'ومن شرفة جناحها، تأملت مي لين الفوانيس اليشمية والعنبرية تصعد في سماء الوادي.',
    ),
    speech(
      { x: 24, y: 18, maxW: 36, tail: 'bottom-right' },
      'Look down there, Qing—the Bamboo Bridge, waterfall, and courtyard are glowing as one!',
      'انظر هناك يا تشينغ… جسر الخيزران والشلال وفناء القرية تتوهّج كلها معاً!',
    ),
    speech(
      { right: 5, y: 62, maxW: 38, tail: 'top-left' },
      'Shh… our little mist-fox fell fast asleep beside the warm brass lantern.',
      'صه… لقد غفا ثعلب الضباب الصغير بعمقٍ بجوار الفانوس النحاسي الدافئ.',
    ),
    speech(
      { x: 4, bottom: 18, maxW: 40, tail: 'top-right' },
      'Whatever winter chill or mountain mist visits tomorrow, our apothecary door will stay warm and open.',
      'ومهما زار الجبلَ من صقيعٍ أو ضبابٍ غداً، سيبقى باب صيدليتنا دافئاً ومفتوحاً للجميع.',
    ),
    narr(
      { x: 4, bottom: 2, maxW: 42 },
      'On the quiet desk rested the clay teapot, the Moon-Orchid vial, a tiny bronze bell charm, and her jade hairpin.',
      'وعلى المكتب الهادئ استقر إبريق الشاي وقارورة سحلبية القمر وجرسٌ نحاسي صغير ودبوس اليشم الأخضر.',
    ),
  ],

  // ── Chapter 4: The Spring of the Emerald Lotus (نبع اللوتس الزمردي) ───────
  '/stories/jade-dragon-apothecary/images/11.webp': [
    narr(
      { x: 3, y: 3, maxW: 46 },
      'One misty morning, the stream feeding the tea-gardens slowed to a thin trickle.',
      'في صباحٍ ضبابي، تباطأ جدول مدرّجات الشاي حتى غدا خيطاً رفيعاً.',
    ),
    speech(
      { x: 3, y: 27, maxW: 38, tail: 'bottom-left' },
      'Even the golden garden blossoms are drooping… the spring has never been so quiet.',
      'حتى الأزهار الذهبية بدأت تذبل… لم يهدأ النبع هكذا من قبل.',
    ),
    speech(
      { x: 3, bottom: 4, maxW: 44, tail: 'top-right' },
      'The water isn’t dry—it feels chilled and tangled upstream. Qing senses something sleeping in the high cavern.',
      'الماء لم يجفّ… بل يبدو عالقاً وبارداً عند المنبع. تشينغ يستشعر شيئاً نائماً في الكهف العالي.',
    ),
    narr(
      { right: 3, y: 4, maxW: 24 },
      'On the stepping-stones, the little mist-fox spotted a faint trail of glowing emerald pollen drifting from the waterfall.',
      'وعند الحجارة، لمح ثعلب الضباب خيطاً مضيئاً من غبار الزمرد ينساب من الشلال.',
    ),
    speech(
      { x: 51, y: 64, maxW: 22, tail: 'bottom-right' },
      'Osmanthus, ginger, and Moon-Orchid vial—packed and ready!',
      'أوسمانثوس وزنجبيل وقارورة القمر… كل شيءٍ جاهز!',
    ),
    speech(
      { right: 3, y: 64, maxW: 23, tail: 'bottom-left' },
      'Hop in—onward to the Lotus Grotto!',
      'اقفز لسلّتك… هيا إلى كهف اللوتس!',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/12.webp': [
    narr(
      { x: 4, y: 3, maxW: 44 },
      'Crossing an ancient wisteria-draped stone bridge, Mei-Lin followed Qing’s emerald fireflies toward the veiled waterfall.',
      'عبرت مي لين جسراً حجرياً عتيقاً تكسوه أزهار الوستارية، تتبع يراعات تشينغ الزمردية نحو الشلال المخفي.',
    ),
    speech(
      { right: 4, y: 3, maxW: 30, tail: 'bottom-left' },
      'Right behind that shimmering curtain of mist lies the mountain’s heart!',
      'خلف ستار الضباب المضيء هذا يرقد قلب الجبل!',
    ),
    narr(
      { x: 4, y: 35, maxW: 38 },
      'Inside the sunlit limestone grotto rested a giant dormant Emerald Lotus wrapped tightly in knotted silver water-roots.',
      'وداخل الكهف المضاء بشعاع الشمس استقر برعم لوتسٍ زمردي عملاق تلتفّ حوله جذورٌ فضية متشابكة.',
    ),
    speech(
      { right: 4, y: 35, maxW: 38, tail: 'bottom-left' },
      'No wonder the spring slowed down—winter roots knotted around the Emerald Lotus before it could bloom!',
      'لا عجب أن النبع تباطأ… فقد التفّت جذور الشتاء حول اللوتس الزمردي ومنعته من التفتّح!',
    ),
    speech(
      { x: 4, y: 68, maxW: 36, tail: 'bottom-right' },
      'Look beneath the water—an ancient golden koi is trying all alone to loosen the knots!',
      'انظروا تحت الماء… سمكة كوي ذهبية عتيقة تحاول وحدها فكّ هذه العقد!',
    ),
    narr(
      { x: 4, bottom: 3, maxW: 44 },
      'Gazing up through the crystal pool, the gentle golden koi welcomed Mei-Lin with hopeful eyes.',
      'وبنظرةٍ هادئة مليئة بالأمل من أعماق البركة الصافية، رحّبت السمكة الذهبية بمي لين.',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/13.webp': [
    narr(
      { x: 5, y: 4, maxW: 40 },
      'Kneeling beside the turquoise pool, Mei-Lin measured golden osmanthus, warm ginger, and two drops of Moon-Orchid shimmer.',
      'جثت مي لين فوق الصخرة المكسوة بالطحالب، تخلط أزهار الأوسمانثوس والزنجبيل وقطرتين من بريق سحلبية القمر.',
    ),
    speech(
      { x: 14, y: 27, maxW: 36, tail: 'top-right' },
      'We must never cut living spring roots—a warm herbal tonic will gently coax them to let go.',
      'لن نقطع جذور النبع الحية أبداً… بل سيحملها شراب الأعشاب الدافئ على الاسترخاء برفق.',
    ),
    speech(
      { x: 5, y: 57, maxW: 40, tail: 'top-left' },
      'Watch closely, little fox—the mortar is already glowing with emerald warmth!',
      'راقب عن قرب أيها الثعلب الصغير… لقد بدأ الهاون يتوهّج بدفءٍ زمردي!',
    ),
    narr(
      { right: 5, y: 39, maxW: 32 },
      'Three lotus-leaf bowls of golden elixir drifted softly across the pool beside the joyful koi.',
      'طفت ثلاث أوراق لوتسٍ ممتلئة بالإكسير الذهبي نحو الجذور برفقة السمكة المبتهجة.',
    ),
    speech(
      { right: 5, y: 68, maxW: 38, tail: 'bottom-left' },
      'Now, Qing—warm the surface with your softest jade starlight flame!',
      'والآن يا تشينغ… دفّئ سطح الماء بألطف لهبٍ يشمي نجمي عندك!',
    ),
    narr(
      { x: 5, bottom: 4, maxW: 44 },
      'Touched by warm elixir and dragon-light, the stiff silver roots softened and unfurled like golden silk.',
      'ومع لمسة الإكسير الدافئ وضوء التنين، لانت الجذور الفضية وانفرجت كخيوط الحرير.',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/14.webp': [
    narr(
      { x: 5, y: 4, maxW: 36 },
      'Petal by luminous petal, the giant Emerald Lotus opened wide, sending a spiral of radiant droplets through the cavern skylight.',
      'وبتلةً تلو أخرى، تفتّح اللوتس الزمردي العملاق مطلقاً لولباً من القطرات المضيئة نحو سماء الكهف.',
    ),
    speech(
      { right: 5, y: 4, maxW: 26, tail: 'bottom-right' },
      'Oh… it’s even brighter than the legends said!',
      'آه… إنه أشد إشراقاً مما روته الأساطير!',
    ),
    speech(
      { x: 5, y: 53, maxW: 38, tail: 'top-right' },
      'Look at the golden koi leaping through the rainbow mist—Qing and our fox are dancing!',
      'انظروا للسمكة الذهبية تقفز عبر قوس المطر… تشينغ وثعلبنا يرقصان فرحاً!',
    ),
    narr(
      { right: 5, y: 41, maxW: 28 },
      'Fresh turquoise currents surged out of the grotto back down the sunlit mountain.',
      'فتدفّقت المياه الفيروزية العذبة من الكهف عائدةً إلى سفوح الجبل المشمسة.',
    ),
    speech(
      { x: 24, y: 69, maxW: 38, tail: 'bottom-right' },
      'The waterfall is singing again!! Look how green the terraces turned!',
      'عاد الشلال يشدو من جديد!! انظروا كيف اخضرّت المدرّجات في الحال!',
    ),
    narr(
      { x: 5, bottom: 3, maxW: 44 },
      'Laughing villagers cupped the sweet sparkling water of the awakened spring.',
      'واغترف القرويون المبتهجون من ماء النبع العذب المتجدّد.',
    ),
  ],
  '/stories/jade-dragon-apothecary/images/15.webp': [
    narr(
      { x: 4, y: 2, maxW: 44 },
      'Above the rushing waterfalls, Mei-Lin poured fragrant Emerald Lotus tea on her balcony.',
      'فوق الشلالات المتدفقة، صبّت مي لين شاي اللوتس الزمردي العطر في شرفتها.',
    ),
    speech(
      { x: 6, y: 35, maxW: 38, tail: 'bottom-right' },
      'This cup tastes like spring sunshine—thank you for saving our stream, Miss Mei-Lin!',
      'مذاق هذا الكوب كدفء الربيع… شكراً على إنقاذ نبعنا يا آنسة مي لين!',
    ),
    speech(
      { right: 4, y: 20, maxW: 38, tail: 'bottom-left' },
      'Not me alone—every creature on this cliff helped the spring remember its song!',
      'ليس وحدي… بل ساعد كل كائنٍ على هذا الجرف النبعَ كي يتذكر لحنه!',
    ),
    speech(
      { x: 4, bottom: 18, maxW: 40, tail: 'top-right' },
      'Look at our little mist-fox curled by his lotus bowl… peace returns to the mountains.',
      'انظروا لثعلب الضباب غافياً قرب وعائه… أمسيةٌ هانئة جديدة في جبال اليشم.',
    ),
    narr(
      { x: 4, bottom: 2, maxW: 42 },
      'Beside teapot, vial, bell, and hairpin now glowed one translucent Emerald Lotus petal.',
      'وبجوار الإبريق والقارورة والجرس والدبوس، تألقت الآن بتلةُ لوتسٍ زمردية شفافة.',
    ),
  ],
};
