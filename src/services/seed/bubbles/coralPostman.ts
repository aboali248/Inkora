import { narr, speech, type StoryBubble } from './types';

/** Expanded 2-chapter script for The Reef Postman (9 unique pages, 5–6 Fus'ha sentences per page). */
export const CORAL_POSTMAN_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Fifty Years Beneath the Waves (خمسون عاماً تحت الأمواج) ────
  '/stories/coral-postman/images/01.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Every morning beneath the Coral Sea, Marwan glided between sunken lantern-towns delivering bottled mail.',
      'في كل صباحٍ تحت بحر المرجان، كان مروان يسبح بين المدن الغارقة ليوصّل الرسائل الزجاجية.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Morning, Pearl Market! Three kelp-sealed parcels and two tide-charts right on schedule!',
      'صباح الخير يا سوق اللؤلؤ! ثلاث رسائل مختومة وخريطتا مدٍّ في الموعد تماماً!',
    ),
    speech(
      { right: 2, y: 36, maxW: 38, tail: 'bottom-left' },
      'Wait—what’s that golden glow pulsing beneath the old coral arch?!',
      'مهلاً… ما هذا التوهّج الذهبي الخافت أسفل قوس المرجان العتيق؟!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 44 },
      'Beneath a mossy stone arch gleamed a barnacle-covered bottle untouched for fifty years.',
      'وتحت قوسٍ حجري مكسوٍّ بالطحالب، لمعت زجاجةٌ عتيقة لم يمسّها أحد منذ خمسين عاماً.',
    ),
    speech(
      { right: 2, bottom: 1, maxW: 44, tail: 'top-left' },
      'Addressed to the old Lighthouse Keeper up on the surface… I’m delivering this before sunset!',
      'مرسلةٌ إلى حارس المنارة العجوز على السطح… سأوصلها إليه قبل الغروب!',
    ),
  ],
  '/stories/coral-postman/images/02.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Winter currents churned through the abyssal trench—too fierce for any diver alone.',
      'كانت تيارات الشتاء تعصف بالخندق العميق… أقوى من أن يواجهها غواصٌ وحده.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'The undertow is pulling me backward… hold tight to the mail satchel!',
      'التيار السفلي يجرفني إلى الخلف… تشبّث بحقيبة البريد بقوة!',
    ),
    narr(
      { right: 2, y: 38, maxW: 44 },
      'Out of the indigo deep glided a luminous blue whale—lighting the kelp like starlight.',
      'ومن أعماق المحيط المظلم، انساب حوتٌ أزرق مضيء أنار الأعشاب البحرية كنور النجوم.',
    ),
    speech(
      { x: 2, y: 66, maxW: 40, tail: 'top-right' },
      'A starlight whale?! You’re clearing the current for me?!',
      'حوت النجوم المضيء؟! أتفتح لي طريقاً عبر هذا التيار العنيف؟!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Thank you, friend! Straight up toward the sun!',
      'شكراً لك أيها الصديق العملاق! انطلق بنا نحو ضوء الشمس!',
    ),
  ],
  '/stories/coral-postman/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Bursting into golden twilight spray, Marwan broke the surface beside the cliff harbor.',
      'اندفع مروان خارج الموج وسط رذاذ الغروب الذهبي قرب ميناء الجرف.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Made it! Harbor pier right ahead!',
      'وصلت أخيراً! رصيف الميناء أمامي مباشرةً!',
    ),
    speech(
      { right: 2, y: 57, maxW: 40, tail: 'top-left' },
      'Fifty years late, sir… a bottled letter from your old shipmate!',
      'متأخرةٌ خمسين عاماً يا سيدي… رسالةٌ في زجاجة من رفيق سفينتك القديم!',
    ),
    speech(
      { right: 2, y: 73, maxW: 40, tail: 'bottom-left' },
      '“Keep the harbor bell shining until we meet again…” He never forgot.',
      '«أبقِ جرس الميناء لامعاً حتى نلتقي مجدداً…» لم ينسَ وعده قط.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Half a century beneath the sea, and the ink is still dry—would you help me ring it once more?',
      'نصف قرنٍ في قاع البحر ولم يبتلّ الحبر… أتساعدني في قرع الجرس مرةً أخرى؟',
    ),
  ],
  '/stories/coral-postman/images/04.webp': [
    narr(
      { right: 2, y: 2, maxW: 46 },
      'Together they rang the great harbor bell—and far on the horizon, the blue whale leapt in answer.',
      'قرعا معاً جرس الميناء الكبير… ومن بعيدٍ في الأفق، قفز الحوت الأزرق يردُّ التحية.',
    ),
    speech(
      { x: 2, y: 2, maxW: 40, tail: 'bottom-right' },
      'Look at the horizon! Even the ocean itself heard our bell!',
      'انظر إلى الأفق! حتى المحيط نفسه سمع رنين جرسنا!',
    ),
    speech(
      { x: 2, y: 63, maxW: 44, tail: 'bottom-right' },
      'Rest well tonight, Keeper—I’ve got another hundred letters waiting beneath the waves!',
      'تصبح على خير أيها الحارس… أمامي مئة رسالةٍ أخرى تنتظر تحت الأمواج!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Safe tides, young courier—and thank you for carrying fifty years of friendship home!',
      'رحلةً آمنة يا ساعي البحر… وشكراً لأنك أعدت صداقة خمسين عاماً إلى بر الأمان!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 40 },
      'No message is ever truly lost—not while the reef postman still swims.',
      'لا تضيع رسالةٌ بحق… ما دام ساعي بريد الشعاب المرجانية يسبح في الأعماق.',
    ),
  ],

  // ── Chapter 2: The Sunken Music Box (صندوق الموسيقى الغارق) ───────────────
  '/stories/coral-postman/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'The next afternoon in the sunlit coral canyon, a little golden sea-turtle flagged Marwan down.',
      'في ظهيرة اليوم التالي بوادي المرجان، لوّحت سلحفاةٌ ذهبية صغيرة لمروان لتجذب انتباهه.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'What did you find inside that purple anemone, little turtle?',
      'ماذا وجدتِ داخل شقائق النعمان البنفسجية هذه أيتها السلحفاة الصغيرة؟',
    ),
    speech(
      { x: 2, y: 40, maxW: 40, tail: 'top-right' },
      'A pearl-inlaid brass music box?! And there’s a tiny lighthouse crest carved on the lid!',
      'صندوق موسيقى نحاسي مرصّع باللؤلؤ؟! وعلى غطائه شعار منارةٍ صغيرة محفور بدقة!',
    ),
    narr(
      { x: 2, y: 51, maxW: 42 },
      'Marwan freed the glowing heirloom carefully and carried it straight up to the cliff pier.',
      'حرّر مروان الصندوق المضيء برفق وصعد به مباشرةً إلى رصيف الميناء.',
    ),
    speech(
      { right: 2, y: 51, maxW: 34, tail: 'bottom-left' },
      'My wife’s wedding music box… lost in a gale forty years ago!',
      'صندوق موسيقى زواج زوجتي… فقدناه في عاصفةٍ قبل أربعين عاماً!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'It’s only missing its crystal seahorse key—probably drifted down into the Kelp Labyrinth!',
      'ينقصه فقط مفتاح فرس البحر البلوري… ربما انجرَف إلى متاهة الأعشاب البحرية!',
    ),
  ],
  '/stories/coral-postman/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Beneath floating amber jellyfish-lanterns, Marwan dove deep into the towering emerald Kelp Labyrinth.',
      'وتحت قناديل البحر المضيئة كالفوانيس، غاص مروان عميقاً داخل متاهة الأعشاب الزمردية.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Sunken marble pillars everywhere… wait, something crystal is sparkling inside that gazebo!',
      'أعمدة رخامية غارقة في كل مكان… مهلاً، ثمة شيءٌ بلوري يلمع داخل ذلك الجناح!',
    ),
    narr(
      { right: 2, y: 2, maxW: 44 },
      'Curled atop a glittering mound of pearls sat a curious lavender octopus cradling the crystal seahorse key.',
      'وفوق كومةٍ متلألئة من اللؤلؤ، جلس أخطبوطٌ فضولي يحتضن مفتاح فرس البحر البلوري.',
    ),
    speech(
      { right: 2, y: 40, maxW: 44, tail: 'top-left' },
      'Whoa—easy there, collector! You’ve got quite the shiny treasure hoard!',
      'مهلاً أيها الصديق الجامع للكنوز! لديك مجموعةٌ رائعة من الأشياء اللامعة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'How about a fair trade? One gleaming brass ship-bell that really rings—for that crystal key!',
      'ما رأيك في صفقةٍ عادلة؟ جرس سفينةٍ نحاسي يرنّ حقاً مقابل ذلك المفتاح البلوري!',
    ),
  ],
  '/stories/coral-postman/images/07.webp': [
    narr(
      { x: 2, y: 2, maxW: 24 },
      'Delighted by the bell’s chime, the octopus traded the crystal key.',
      'فرح الأخطبوط بالرنين وسلّم المفتاح البلوري.',
    ),
    speech(
      { x: 2, y: 24, maxW: 36, tail: 'top-right' },
      'Pleasure doing business with you, friend—enjoy your new bell!',
      'سعدت بالتبادل معك أيها الصديق… استمتع بجرسك الجديد!',
    ),
    narr(
      { x: 2, y: 36, maxW: 34 },
      'Suddenly, thermal vents erupted across the deep trench—until a familiar blue giant arrived!',
      'وفجأةً ثارت ينابيع القاع الحرارية… حتى أقبل الصديق الأزرق العملاق في الوقت المناسب!',
    ),
    speech(
      { right: 2, y: 53, maxW: 38, tail: 'top-left' },
      'Right on cue, Starlight Whale!! Carry us clear above the silt!',
      'في الموعد تماماً يا حوت النجوم!! اصعد بنا فوق هذا الغبار البركاني!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'One tiny test turn… Whoa! Even the dolphins and turtles came swimming to hear her song!',
      'دورةٌ تجريبية صغيرة فقط… يا للروعة! حتى الدلافين والسلاحف أقبلت لتستمع إلى اللحن!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Golden ribbons of music spiraled upward through the turquoise water.',
      'فارتفعت شرائط النغم الذهبية حلزونياً عبر المياه الفيروزية.',
    ),
  ],
  '/stories/coral-postman/images/08.webp': [
    narr(
      { right: 2, y: 2, maxW: 46 },
      'At rosy sunset beside the harbor bell, the Keeper wound the crystal key—and warm golden notes floated out across the bay.',
      'وعند الغروب الوردي بجوار جرس الميناء، أدار الحارس المفتاح البلوري فانساب النغم الذهبي فوق الخليج.',
    ),
    speech(
      { x: 2, y: 46, maxW: 42, tail: 'top-right' },
      'Forty winters under the waves, and it still plays her favorite harbor waltz without missing a note!',
      'أربعون شتاءً تحت الأمواج، وما زال يعزف لحنها المفضل من دون أن يفقد نغمةً واحدة!',
    ),
    speech(
      { right: 2, y: 42, maxW: 38, tail: 'top-left' },
      'Look at the seawall, sir—the whole harbor came out to listen!',
      'انظر إلى السور البحري يا سيدي… أهل الميناء بأكملهم خرجوا للاستماع!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Thank you, Marwan… you didn’t just bring back a box—you brought back her voice.',
      'شكراً لك يا مروان… لم تُعِد إليّ مجرد صندوق، بل أعدت إليّ صوتها الدافئ.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Beyond the harbor rocks, the starlight whale and her calf leapt together through the golden spray.',
      'وخلف صخور الميناء، قفز حوت النجوم وصغيره معاً وسط رذاذ الغروب الذهبي.',
    ),
  ],
  '/stories/coral-postman/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'That starry night, Marwan returned beneath the waves with a fresh satchel of glowing blue letters.',
      'وفي تلك الليلة المرصّعة بالنجوم، عاد مروان تحت الأمواج بحقيبةٍ جديدة من الرسائل المضيئة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Ready to guide my night route again, little golden turtle? Pearl Town never sleeps!',
      'أمستعدةٌ لإرشادي في جولة الليل مجدداً أيتها السلحفاة الذهبية؟ مدينة اللؤلؤ لا تنام!',
    ),
    speech(
      { x: 2, y: 54, maxW: 36, tail: 'top-right' },
      'Between the stars above and the coral towns below, every promise still finds its address.',
      'بين النجوم في الأعلى ومدن المرجان في الأسفل، يجد كل وعدٍ عنوانه دائماً.',
    ),
    speech(
      { right: 2, bottom: 16, maxW: 33, tail: 'top-left' },
      'Next stop: the eastern kelp lanterns—full swim ahead!',
      'المحطة التالية: فوانيس الأعشاب الشرقية… انطلاقاً إلى الأمام!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 33 },
      'On the lighthouse sill rested the pearl music box beside the fifty-year bottle.',
      'وعلى نافذة المنارة استقر صندوق اللؤلؤ إلى جوار زجاجة الخمسين عاماً.',
    ),
  ],

  // ── Chapter 3: The Lighthouse of the Deep (منارة الأعماق) ──────────────────
  '/stories/coral-postman/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'One stormy night, thick abyssal fog drifted over Pearl Town—and its grand Pearl-Dome Beacon went dark.',
      'في ليلةٍ عاصفة، زحف ضباب الأعماق الكثيف فوق مدينة اللؤلؤ… فانطفأت منارتها الكبرى فجأة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Without the Dome’s light, every night-current courier will lose the reef path!',
      'من دون نور القبة، سيتيه كل ساعي بريدٍ في تيارات الليل!',
    ),
    speech(
      { x: 2, y: 39, maxW: 42, tail: 'top-right' },
      'Send word to Marwan—only someone who knows the surface lighthouse can help!',
      'أرسلوا نداءً عاجلاً إلى مروان… وحده من يعرف منارة السطح يستطيع مساعدتنا!',
    ),
    narr(
      { x: 2, y: 52, maxW: 36 },
      'Deep below, the golden sea-turtle brought Marwan a glowing emergency bottle.',
      'وفي العمق، حملت السلحفاة الذهبية إلى مروان زجاجة نداءٍ مضيئة.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'The Pearl-Dome lens cracked?! Hold tight, little turtle—straight up to the Keeper!',
      'تصدّعت عدسة قبة اللؤلؤ؟! هيا أيتها السلحفاة… نصعد فوراً إلى حارس المنارة!',
    ),
    speech(
      { right: 2, y: 51, maxW: 36, tail: 'bottom-left' },
      'Take my spare brass prism-lens, Marwan—the sea and sky share one light tonight!',
      'خذ عدستي المنشورية الاحتياطية يا مروان… البحر والسماء يتقاسمان نوراً واحداً الليلة!',
    ),
  ],
  '/stories/coral-postman/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Down the bioluminescent coral chasm dove Marwan—shielded from trench currents by the colossal Starlight Whale.',
      'غاص مروان عبر هاوية المرجان المضيئة… بينما حماه حوت النجوم العملاق من تيارات الخندق.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Thank you for clearing the deep current, old friend—the Pearl-Dome is right ahead!',
      'شكراً لفتح الطريق في الأعماق يا صديقي… ها هي قبة اللؤلؤ أمامنا مباشرةً!',
    ),
    narr(
      { right: 2, y: 41, maxW: 44 },
      'Friendly lantern-fish lit the dark chamber while Marwan lifted away the shattered old glass.',
      'أنارت الأسماك المضيئة الغرفة المظلمة بينما أزال مروان العدسة القديمة المتصدّعة.',
    ),
    speech(
      { right: 2, y: 52, maxW: 44, tail: 'bottom-left' },
      'Steady now… slide the Keeper’s brass prism right into the bronze gear-ring!',
      'بهدوء الآن… نثبّت عدسة الحارس الذهبية داخل الترس البرونزي العتيق!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Click!! It locked in—watch your eyes, everyone, the Pearl-Dome is waking up!!',
      'أُحكم قفلها!! انتبهوا جميعاً… منارة اللؤلؤ تستيقظ من جديد!!',
    ),
  ],
  '/stories/coral-postman/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 32 },
      'A sunburst of gold and turquoise erupted from the restored dome!',
      'انفجر وهجٌ ذهبي وفيروزي ساطع من القبة المتجدّدة!',
    ),
    speech(
      { x: 2, y: 31, maxW: 32, tail: 'top-right' },
      'We did it!! Every shadow across the canyon is melting away!',
      'نجحنا!! كل ظلال الوادي المظلم تتلاشى الآن!',
    ),
    narr(
      { x: 2, y: 52, maxW: 34 },
      'Through ribbons of light glided the Starlight Whale and her calf as Pearl Town glowed back to life.',
      'وعبر شرائط النور انساب حوت النجوم وصغيره فتألّقت مدينة اللؤلؤ بأكملها.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 36, tail: 'top-right' },
      'Look straight up—our beam broke right through the ocean surface!',
      'انظروا إلى الأعلى… لقد اخترق شعاعنا سطح البحر نحو السماء!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 36 },
      'High under the stars, two golden arcs crossed—one from the cliff, one from the deep.',
      'وتحت النجوم تقاطع قوسان من ذهب: نور المنارة ونور الأعماق.',
    ),
  ],
  '/stories/coral-postman/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'Pearl Town erupted into a joyful Lantern Festival of glowing jellyfish and manta rays!',
      'احتفلت مدينة اللؤلؤ بمهرجان فوانيسٍ مبهج بين القناديل المضيئة!',
    ),
    speech(
      { right: 2, y: 2, maxW: 30, tail: 'bottom-left' },
      'Even our octopus friend is ringing his ship-bell to celebrate!',
      'حتى صديقنا الأخطبوط يقرع جرسه النحاسي احتفالاً بنا!',
    ),
    speech(
      { x: 34, y: 46, maxW: 32, tail: 'top-left' },
      'Three cheers for the Reef Postman!',
      'تحيةٌ كبرى لساعي بريد الشعاب المرجانية!',
    ),
    speech(
      { x: 4, bottom: 2, maxW: 40, tail: 'top-right' },
      'A whole basket of fresh dawn letters, Keeper—and the whole sea is bright again!',
      'سلةٌ كاملة من رسائل الفجر يا سيدي… وقد عاد البحر كله مضيئاً!',
    ),
    speech(
      { right: 4, bottom: 2, maxW: 40, tail: 'top-left' },
      'Wear this coral-star badge proudly, Marwan—keeper of every promise beneath the waves.',
      'ضع شارة نجم المرجان هذه بفخرٍ يا مروان… حارس كل وعدٍ تحت الأمواج.',
    ),
  ],
  '/stories/coral-postman/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'At golden sunrise, cliff lighthouse and sunken sea shone as one.',
      'عند الفجر الذهبي أشرقت منارة الجرف وأعماق البحر بنورٍ واحد.',
    ),
    speech(
      { x: 40, y: 2, maxW: 36, tail: 'bottom-left' },
      'Morning tides are clear—ready for a hundred more journeys, friends?!',
      'التيارات هادئة هذا الصباح… أمستعدون لمئة رحلةٍ جديدة يا أصدقائي؟!',
    ),
    speech(
      { right: 2, y: 36, maxW: 28, tail: 'bottom-left' },
      'Full swim ahead, Starlight Whale!',
      'انطلاقاً يا حوت النجوم!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 30, tail: 'top-right' },
      'No distance is too deep when light connects two worlds.',
      'لا مسافةٌ عميقةٌ حين يجمع النور عالمين.',
    ),
    narr(
      { x: 36, bottom: 2, maxW: 30 },
      'On the sunlit sill shone bottle, music box, and coral lantern.',
      'وعلى النافذة أشرقت الزجاجة وصندوق النغم وفانوس المرجان.',
    ),
  ],

  // ── Chapter 4: The Garden of Singing Shells (حديقة الأصداف المغنّية) ───────
  '/stories/coral-postman/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Through sunlit turquoise currents swam Marwan and his golden turtle, following ribbons of pearlescent musical bubbles.',
      'وعبر التيارات الفيروزية المشرقة سبح مروان وسلحفاته الذهبية يتبعان شرائط من الفقاعات الموسيقية اللؤلؤية.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Hear that soft lullaby drifting out of the sunken marble arch? Let’s find out who’s calling!',
      'أتسمعين تلك التهويدة العذبة القادمة من القوس الرخامي الغارق؟ لنكتشف من ينادينا!',
    ),
    narr(
      { x: 2, y: 51, maxW: 44 },
      'Inside the Garden of Singing Shells, heavy kelp vines tangled the giant pearl shells while a young whale calf watched sadly.',
      'وداخل حديقة الأصداف المغنّية، كبّلت أعشاب البحر الأصداف اللؤلؤية الضخمة أمام أنظار صغير حوت النجوم الحزين.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'No wonder the reef lullaby went quiet—these giant singing shells are trapped under storm kelp!',
      'لا عجب أن تهويدة الشعاب قد خفتت… فهذه الأصداف المغنّية محاصرةٌ تحت أعشاب العاصفة!',
    ),
    speech(
      { x: 52, bottom: 2, maxW: 44, tail: 'top-right' },
      'Heave together, octopus buddy—one last vine and the whole garden starts singing again!',
      'شدّ معنا أيها الأخطبوط الصديق… خيطٌ أخير وستعود الحديقة كلها إلى الغناء!',
    ),
  ],
  '/stories/coral-postman/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Freed from the kelp, the Singing Shells filled the sea with golden-violet melodies as mother and calf glided through!',
      'ومع تحرّرها، ملأت الأصداف المغنّية البحر بألحانٍ مضيئة فانساب حوت النجوم وصغيره بسعادة!',
    ),
    speech(
      { x: 2, y: 20, maxW: 44, tail: 'top-right' },
      'Listen to them harmonize across Pearl Town—we have to share one shell-song with the surface!',
      'اسمعوا هذا الانسجام فوق مدينة اللؤلؤ… لا بد أن نشارك لحن صدفةٍ واحدة مع أهل السطح!',
    ),
    speech(
      { x: 2, y: 35, maxW: 44, tail: 'bottom-right' },
      'Special dawn delivery, Keeper—a singing pearl-shell sealed fresh from the whale garden!',
      'رسالة فجرٍ خاصة يا سيدي… صدفةٌ لؤلؤية مغنّية قادمةٌ للتو من حديقة الحيتان!',
    ),
    speech(
      { right: 2, y: 53, maxW: 38, tail: 'top-left' },
      'By the seven tides, Marwan… I can feel its gentle music humming through the glass already!',
      'يا للعجب يا مروان… أشعر بنغمها الرقيق يهمس عبر الزجاج منذ الآن!',
    ),
    narr(
      { x: 24, y: 63, maxW: 34 },
      'At sunset, translucent wisps of whale-song curled around the pier.',
      'وعند الغروب التفّت أطياف أغنية الحيتان المضيئة حول الرصيف.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Can you hear them singing beneath the waves, Keeper?!',
      'أيمكنك سماع غنائهم تحت الأمواج يا سيدي؟!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Clear as starlight, lad… the ocean has never sounded so close to home.',
      'بوضوح النجوم يا بنيّ… لم يبدُ البحر يوماً بهذا القرب من القلب.',
    ),
  ],
  '/stories/coral-postman/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Where golden sunrise met turquoise sea, cliff lighthouse and singing ocean moved in perfect harmony.',
      'وحيث التقى شروق الشمس بالبحر الفيروزي، نبضت منارة الجرف وأعماق المحيط في تناغمٍ تام.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Another sunlit route open—every shore and reef connected by letters and song!',
      'طريقٌ مشرقٌ آخر فُتح… كل شاطئٍ وشعابٍ باتا متصلين بالرسائل والغناء!',
    ),
    speech(
      { x: 2, y: 26, maxW: 36, tail: 'bottom-right' },
      'Race you past the pearl domes, little whale calf—my mail satchel is full again!',
      'أُسابقك فوق قباب اللؤلؤ يا صغير الحوت… فحقيبة بريدي امتلأت من جديد!',
    ),
    speech(
      { x: 2, bottom: 13, maxW: 44, tail: 'top-right' },
      'Every letter we carry turns two distant horizons into one warm harbor.',
      'كل رسالةٍ نحملها تحوّل أفقين بعيدين إلى ميناءٍ دافئٍ واحد.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 48 },
      'On the sunlit sill shone glass bottle, seahorse music box, coral lantern, and a singing pearl shell.',
      'وعلى النافذة المشمسة تلألأت الزجاجة وصندوق النغم وفانوس المرجان وصدفة اللؤلؤ المغنّية.',
    ),
  ],
};
