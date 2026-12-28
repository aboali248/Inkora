import { narr, speech, type StoryBubble } from './types';

/** Complete 3-chapter continuous script for Starbound Teahouse (12 unique pages). */
export const STARBOUND_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Open After Midnight (مفتوحٌ بعد منتصف الليل) ────────────────
  '/stories/starbound-teahouse/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'At the edge of the city, one small teahouse only unlocks its doors after midnight.',
      'على أطراف المدينة، مقهىً صغير لا يفتح أبوابه إلا بعد منتصف الليل.',
    ),
    speech(
      { x: 2, y: 28, maxW: 25, tail: 'bottom-right' },
      'Sit by the window, traveler. First cup’s on the house.',
      'اجلس قرب النافذة أيها المسافر. الكوب الأول ضيافةٌ منا.',
    ),
    speech(
      { x: 48, y: 27, maxW: 34, tail: 'bottom-right' },
      'I’ve been walking for months… I forgot stars could look this close.',
      'أسير منذ شهور… حتى نسيت أن النجوم تبدو قريبةً إلى هذا الحد.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 48 },
      'Outside, a shooting star cut the dark—and for the first time, Haru didn’t want to leave.',
      'وفي الخارج، شقّ شهابٌ عتمة الليل… ولأول مرّة، لم يشأ هارو الرحيل.',
    ),
  ],
  '/stories/starbound-teahouse/images/07.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Earlier that night, Haru had wandered miles along the silent lakeside road with nowhere left to go.',
      'في مطلع تلك الليلة، سار هارو أميالاً على طريق البحيرة الساكن بلا وجهةٍ يقصدها.',
    ),
    speech(
      { x: 3, y: 58, maxW: 40, tail: 'top-left' },
      'A lantern still burning at this hour…?',
      'مصباحٌ ما زال مضاءً في هذه الساعة المتأخرة…؟',
    ),
    narr(
      { x: 52, y: 58, maxW: 42 },
      'The cedar door slid open to the warm scent of roasted green tea.',
      'انفتح باب الأَرز الخشبي ليفوح منه عبق الشاي الأخضر المحمّص الدافئ.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'Inside waited a sleeping tabby, a steaming kettle, and shelves of hand-thrown cups.',
      'في الداخل قطةٌ نائمة، وإبريقٌ يتصاعد بخاره، ورفوفٌ من الأكواب الخزفية المصنوعة يدوياً.',
    ),
  ],
  '/stories/starbound-teahouse/images/02.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Every night the teahouse filled with strays, regulars, and quiet stories.',
      'كل ليلةٍ يمتلئ المقهى بالعابرين والزوار الدائمين والحكايات الدافئة.',
    ),
    speech(
      { x: 3, y: 56, maxW: 46, tail: 'top-left' },
      'Did you hear? The new helper draws a star map for every wish!',
      'هل سمعتِ؟ المساعد الجديد يرسم خريطة نجومٍ لكل أمنية!',
    ),
    speech(
      { x: 55, y: 25, maxW: 29, tail: 'bottom-right' },
      'One more line… then it’s ready.',
      'خطٌّ أخير… وتصبح جاهزة.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 48 },
      'Beyond the window, lanterns floated up to meet the sky.',
      'وخلف النافذة، ارتفعت الفوانيس المضيئة لتعانق السماء.',
    ),
  ],
  '/stories/starbound-teahouse/images/03.webp': [
    narr(
      { x: 43, y: 4, maxW: 38 },
      'By summer, Haru carried tea down the lantern pier himself.',
      'ومع حلول الصيف، بات هارو يحمل صينية الشاي بنفسه فوق الرصيف المضاء.',
    ),
    speech(
      { x: 3, bottom: 4, maxW: 40, tail: 'top-right' },
      'A paper boat passed the last post—tonight’s wish is away.',
      'اجتاز القارب الورقي آخر فانوس… أمنية الليلة في طريقها الآن.',
    ),
  ],

  // ── Chapter 2: The Paper Boat Wish (أمنية القارب الورقي) ───────────────────
  '/stories/starbound-teahouse/images/08.webp': [
    speech(
      { right: 3, y: 24, maxW: 40, tail: 'top-left' },
      'Easy wrist, Haru—foam like moonlight on water. You’re a natural!',
      'بمعصمٍ خفيف يا هارو… رغوةٌ كضوء القمر على الماء. أصبحت ماهراً بحق!',
    ),
    speech(
      { x: 26, y: 57, maxW: 23, tail: 'top-left' },
      'Fold both corners in like this…',
      'اطوِ الطرفين إلى الداخل هكذا…',
    ),
    speech(
      { right: 3, y: 59, maxW: 44, tail: 'top-right' },
      'Haha, yours leans a bit to the left—still totally seaworthy!',
      'هاها، قاربك يميل قليلاً نحو اليسار… لكنه صالحٌ للإبحار تماماً!',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 42 },
      'One tiny candle inside, and their first paper boat drifted out into the stars.',
      'شمعةٌ صغيرة في داخله… ثم أبحر أول قاربٍ ورقي صنعاه معاً بين النجوم.',
    ),
  ],
  '/stories/starbound-teahouse/images/04.webp': [
    narr(
      { right: 14, y: 3, maxW: 36 },
      'Autumn brought crisp nights and steaming bowls of soup.',
      'جاء الخريف بليالٍ باردة… وحساءٍ دافئ يجمع القلوب.',
    ),
    speech(
      { x: 2, y: 23, maxW: 24, tail: 'bottom-right' },
      'You said one week… that was three seasons ago.',
      'قلت أسبوعاً واحداً… وقد مرّت ثلاثة فصول.',
    ),
    speech(
      { right: 2, y: 44, maxW: 36, tail: 'top-right' },
      'What can I say? Best tea—and best company—under the Milky Way.',
      'ماذا عساي أقول؟ أطيب شاي وأجمل رفقة تحت درب التبانة.',
    ),
    narr(
      { right: 3, bottom: 3, maxW: 46 },
      'Above the sleepy roofs, the river of stars poured down like an invitation.',
      'وفوق الأسطح الساكنة، تدفّق نهر النجوم في السماء كأنه دعوةٌ للبقاء.',
    ),
  ],
  '/stories/starbound-teahouse/images/09.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Then a sudden autumn squall blew across the lake, rattling every lantern along the dock.',
      'ثم هبّت عاصفةٌ خريفية مفاجئة فوق البحيرة فهزّت كل فانوسٍ على الرصيف.',
    ),
    speech(
      { x: 3, y: 56, maxW: 42, tail: 'top-left' },
      'Grab the lower rope, Hana—don’t let the wind steal them!',
      'أمسكي الحبل السفلي يا هانا… لا تدعي الريح تسرقها!',
    ),
    speech(
      { right: 2, y: 34, maxW: 32, tail: 'bottom-right' },
      'We’re completely soaked… good thing the tea’s still hot!',
      'تبلّلنا تماماً… لحسن الحظ أن الشاي ما زال ساخناً!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 36 },
      'And by the doorway, one tiny drenched stray found a warm towel—and a new home.',
      'وعند العتبة، وجدت قطةٌ صغيرة مبللة منشفةً دافئة… وبيتاً جديداً.',
    ),
  ],
  '/stories/starbound-teahouse/images/10.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'When the first winter snow drifted over the lake, the teahouse grew quiet.',
      'وحين تساقط أول ثلوج الشتاء فوق البحيرة، خيّم السكون على المقهى.',
    ),
    speech(
      { x: 3, y: 59, maxW: 44, tail: 'top-right' },
      'My return ticket south… it expires after the Lantern Festival.',
      'تذكرة عودتي إلى الجنوب… تنتهي صلاحيتها بعد مهرجان الفوانيس.',
    ),
    speech(
      { right: 2, y: 59, maxW: 36, tail: 'top-right' },
      'Drink it while it’s warm, Haru… whatever you decide.',
      'اشربه ما دام ساخناً يا هارو… مهما كان قرارك.',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 38, tail: 'top-left' },
      'There—a second star charm by the door. For our newest partner.',
      'هكذا أفضل… تعليقة نجمةٍ ثانية عند الباب لشريكنا الجديد.',
    ),
  ],

  // ── Chapter 3: Under the Same Galaxy (تحت المجرة ذاتها) ───────────────────
  '/stories/starbound-teahouse/images/05.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'On the night of the Lantern Festival, Hana brewed their rarest silver-leaf tea.',
      'في ليلة مهرجان الفوانيس، أعدّت هانا أندر أنواع الشاي الفضي لديها.',
    ),
    speech(
      { x: 50, y: 3, maxW: 24, tail: 'bottom-right' },
      'One golden star for your road… if you wander again.',
      'نجمةٌ ذهبية لطريقك… إن ارتحلت من جديد.',
    ),
    narr(
      { x: 3, bottom: 3, maxW: 33 },
      'Even the night owl waited on the eaves for the lights to rise.',
      'حتى بومة الليل انتظرت فوق السطح لترى الأضواء ترتفع.',
    ),
    narr(
      { right: 3, bottom: 3, maxW: 48 },
      'One by one, the whole riverside town sent its lanterns drifting into the stars.',
      'فانوساً تلو آخر، أرسلت البلدة بأكملها أنوارها لتسبح نحو النجوم.',
    ),
  ],
  '/stories/starbound-teahouse/images/11.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'Beneath the swirling Milky Way, hundreds of paper wishes lit the dark lake like gold.',
      'تحت مجرة درب التبانة، أضاءت مئات القوارب الورقية البحيرة المظلمة كالذهب.',
    ),
    speech(
      { x: 2, y: 55, maxW: 22, tail: 'top-right' },
      'Best use for an old train ticket—one last wish.',
      'أفضل ما يُصنع بتذكرةٍ قديمة… أمنيةٌ أخيرة.',
    ),
    speech(
      { right: 3, y: 58, maxW: 42, tail: 'top-left' },
      'Wait—that was your ticket?! Does that mean you’re staying?!',
      'مهلاً… هل كانت تلك تذكرتك؟! أيعني ذلك أنك باقٍ معنا؟!',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 40 },
      'Side by side on the pier, two glowing boats drifted out into the same galaxy.',
      'جنباً إلى جنب فوق الرصيف، أبحر قاربان مضيئان معاً تحت المجرة ذاتها.',
    ),
  ],
  '/stories/starbound-teahouse/images/06.webp': [
    narr(
      { x: 3, y: 2, maxW: 42 },
      'Under a spinning sky, the little teahouse kept every lantern burning till dawn.',
      'تحت سماءٍ تدور بالنجوم، أبقى المقهى الصغير كل مصابيحه مضاءةً حتى الفجر.',
    ),
    speech(
      { x: 3, y: 51, maxW: 44, tail: 'bottom-right' },
      'To the nights we don’t have to spend alone anymore.',
      'في نخب الليالي التي لم نعد نقضيها وحيدين بعد اليوم.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 42 },
      'And on the water, one paper boat carried a quiet wish: stay.',
      'وفوق الماء، حمل قاربٌ ورقي أمنيةً هادئة: «ابقَ هنا».',
    ),
  ],
  '/stories/starbound-teahouse/images/12.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'Sunrise broke peach and gold over the still water—a brand-new season beginning.',
      'أشرق الصبح بلون الذهب فوق الماء الساكن… معلناً بداية فصلٍ جديد.',
    ),
    speech(
      { x: 3, y: 54, maxW: 42, tail: 'top-left' },
      'Morning, lake! Time to get the kettle boiling!',
      'صباح الخير أيتها البحيرة! حان وقت إشعال النار لإبريق الشاي!',
    ),
    speech(
      { right: 2, y: 33, maxW: 26, tail: 'bottom-left' },
      'Fresh curtain’s up—and both cats claimed the sunbeam!',
      'عُلّقت الستارة الجديدة… واحتلت القطتان شعاع الشمس!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Between plum blossoms and morning steam, the midnight teahouse finally felt like home.',
      'وبين أزهار البرقوق وبخار الصباح، غدا مقهى النجوم بيتاً حقيقياً أخيراً.',
    ),
  ],

  // ── Chapter 4: The Guest Under the Comet (ضيفُ المذنّب) ───────────────────
  '/stories/starbound-teahouse/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'One crisp spring midnight, a rare silver comet trailed across the Milky Way above the lakeside teahouse.',
      'وفي منتصف ليلة ربيعٍ صافية، عبر مذنّبٌ فضي نادر سماء درب التبانة فوق مقهى البحيرة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'A comet night always brings someone who walked farther than they planned, Haru.',
      'ليلة المذنّب تجلب دائماً مسافراً سار أبعد مما خطّط يا هارو.',
    ),
    speech(
      { x: 6, y: 57, maxW: 34, tail: 'top-right' },
      'Then we’ll keep the roasted green tea piping hot—look, both cats already heard footsteps!',
      'إذن سنُبقي الشاي الأخضر المحمّص ساخناً… انظري، لقد سمعت القطتان خطواتٍ بالفعل!',
    ),
    narr(
      { right: 3, y: 57, maxW: 30 },
      'Outside the glowing doorway paused a shy young traveler clutching a worn violin case.',
      'وعند العتبة المضاءة بالفوانيس، توقّفت مسافرةٌ شابة خجولة تضمّ صندوق كمانٍ عتيق.',
    ),
    speech(
      { x: 6, bottom: 3, maxW: 40, tail: 'top-right' },
      'Welcome in from the lake breeze! Sit by the star window—first cup’s always on the house.',
      'أهلاً بكِ من نسيم البحيرة! اجلسي قرب نافذة النجوم… الكوب الأول ضيافةٌ دائمة منا.',
    ),
    speech(
      { right: 6, bottom: 3, maxW: 38, tail: 'top-left' },
      'Oh… thank you! Even your little orange cat came over to say hello!',
      'آه… شكراً لك! حتى قطتكم البرتقالية الصغيرة جاءت للترحيب بي!',
    ),
  ],
  '/stories/starbound-teahouse/images/14.webp': [
    narr(
      { right: 2, y: 2, maxW: 40 },
      'Beside the wide window facing the silver comet, the warm teacup and purring ginger tabby eased her tired shoulders.',
      'وبجوار النافذة العريضة المقابلة للمذنّب الفضي، خفّف الكوب الدافئ والقطة البرتقالية من تعب رحلتها.',
    ),
    speech(
      { x: 2, y: 54, maxW: 44, tail: 'top-left' },
      'I missed the last coastal train to my audition… maybe I wasn’t meant to play on stage.',
      'فاتني آخر قطارٍ ساحلي نحو اختبار المعهد… لعلّي لم أُخلق للعزف على المسرح.',
    ),
    speech(
      { right: 2, y: 54, maxW: 44, tail: 'top-left' },
      'Nonsense! Take this golden wishing boat—and Haru drew you a star map for the morning ferry!',
      'لا تقولي هذا! إليكِ قارب الأمنيات الذهبي… وقد رسم هارو لكِ خريطة نجومٍ لعبّارة الفجر!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 36 },
      'Touching her violin latches, she felt a quiet spark return.',
      'لامست أقفال الكمان فعاد الأمل الهادئ إلى قلبها.',
    ),
    speech(
      { x: 35, y: 66, maxW: 32, tail: 'bottom-right' },
      'Want a midnight stage? Our lantern pier has the best acoustics on the lake!',
      'أتريدين مسرحاً في منتصف الليل؟ رصيف الفوانيس يملك أجمل صدى فوق البحيرة!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'A stage under a silver comet? Then… let me play one song for this teahouse!',
      'مسرحٌ تحت مذنّبٍ فضي؟ إذن… دعوني أعزف لحناً واحداً إهداءً لهذا المقهى!',
    ),
  ],
  '/stories/starbound-teahouse/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Out on the lantern-lit pier beneath the blazing comet, her bow drew a shimmering golden melody across the quiet water.',
      'وفوق رصيف الفوانيس تحت المذنّب المتألق، أطلق قوس كمانها لحناً ذهبياً صافياً انساب فوق الماء الساكن.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Every note is making ripples around the wishing boats… it feels like the whole sky is listening!',
      'كل نغمةٍ ترسم تموجاتٍ حول قوارب الأمنيات… كأن السماء بأكملها تصغي إليها!',
    ),
    speech(
      { x: 2, y: 58, maxW: 38, tail: 'top-left' },
      'Hear that clarity, Grandma? Nobody who plays with a heart like hers could ever give up.',
      'أتسمعين هذا الصفاء يا جدتي؟ من تعزف بقلبٍ كهذا لن تستسلم أبداً.',
    ),
    speech(
      { x: 48, y: 58, maxW: 36, tail: 'top-left' },
      'Sometimes a traveler only needs one warm cup and a sky full of stars to remember their song.',
      'أحياناً لا يحتاج المسافر إلا لكوبٍ دافئ وسماءٍ عامرة بالنجوم كي يتذكر لحنه.',
    ),
    narr(
      { x: 2, y: 74, maxW: 38 },
      'Across the mirror-dark lake, her golden wishing boat drifted out to join the glowing fleet.',
      'وفوق البحيرة الصافية كالمرآة، أبحر قاربها الورقي الذهبي لينضمّ إلى أسطول الأنوار.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Under the fading trail of the silver comet, every ripple carried her music toward dawn.',
      'وتحت ذيل المذنّب الفضي المتلاشي، حملت الأمواج الهادئة موسيقاها نحو الفجر.',
    ),
  ],
  '/stories/starbound-teahouse/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'At peach-gold sunrise, the smiling violinist stepped aboard the morning boat clutching Haru’s star map beside her violin.',
      'وعند شروقٍ بلون الخوخ والذهب، استقلّت العازفة المبتسمة قارب الصباح محتضنةً كمانها وخريطة نجوم هارو.',
    ),
    speech(
      { right: 2, y: 3, maxW: 34, tail: 'bottom-left' },
      'I’ll make the afternoon audition—and next spring I’ll return for an encore!!',
      'سألحق باختبار المساء… وفي الربيع القادم سأعود لأعزف لحني الجديد!!',
    ),
    speech(
      { x: 24, y: 36, maxW: 36, tail: 'bottom-right' },
      'Safe travels!! Don’t forget—your seat by the star window is always waiting!',
      'رحلةً سعيدة!! لا تنسي… مقعدكِ قرب نافذة النجوم بانتظاركِ دائماً!',
    ),
    speech(
      { right: 6, y: 58, maxW: 40, tail: 'top-right' },
      'Even the cats are waving her off… time to put fresh leaves in the kettle, Haru!',
      'حتى القطتان تودّعانها معنا… حان وقت وضع أوراق شايٍ جديدة في الإبريق يا هارو!',
    ),
    narr(
      { x: 2, y: 68, maxW: 40 },
      'Fresh white smoke curled from the cedar chimney between blooming pink cherry boughs.',
      'تصاعد دخانٌ أبيض نقي من مدخنة المقهى الخشبي بين أغصان الكرز الوردية المزهرة.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'Night after night, the Starbound Teahouse kept its lantern lit for every wandering dream.',
      'وليلةً بعد أخرى، أبقى مقهى النجوم فانوسه مضاءً لكل حلمٍ يبحث عن مرفأ.',
    ),
  ],
};
