import { narr, speech, type StoryBubble } from './types';


/**
 * Story #20 — The Gate of Three Lanterns / بوابة الفوانيس الثلاثة
 * Inkora's first Interactive Choose-Your-Path Manga (12 pages, 3 decision nodes, 3 endings).
 * Visually aligned to characters across pages 01–12.
 */
export const GATE_OF_THREE_LANTERNS_BUBBLES: Record<string, StoryBubble[]> = {
  '/stories/gate-of-three-lanterns/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 50 },
      'Above moonlit Old Cairo, the Great Brass Beacon of Bab Zuweila flickered—and died into smoke.',
      'فوق القاهرة القديمة تحت ضوء القمر، خبت المنارة النحاسية الكبرى لباب زويلة وتحوّل نورها إلى دخان.',
    ),
    speech(
      { x: 3, y: 30, maxW: 36, tail: 'bottom-right' },
      'Look, Salma! Grandfather’s star-compass opened a hidden map to the gate!',
      'انظري يا سلمى! بوصلة جدي النجمية فتحت خريطةً سريةً تقود إلى البوابة!',
    ),
    speech(
      { right: 3, y: 30, maxW: 37, tail: 'bottom-left' },
      'If the beacon stays dark until dawn, the whole souk loses its guiding light!',
      'إن بقيت المنارة مطفأةً حتى الفجر، فستفقد السوق كلها ضوءها الهادي!',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 41, tail: 'top-left' },
      'Grab your lantern—we reach Bab Zuweila before the moon sets!',
      'احملي فانوسك… سنصل إلى باب زويلة قبل غروب القمر!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 41, tail: 'top-right' },
      'Right behind you, Kareem! Tonight belongs to us!',
      'أنا خلفك مباشرةً يا كريم! هذه الليلة لنا!',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/02.webp': [
    narr(
      { x: 3, y: 2, maxW: 48 },
      'Beneath the limestone arches stood the silver-cloaked Sentinel—unblinking guardian of Bab Zuweila.',
      'أسفل الأقواس الحجرية وقف الحارس ذو العباءة الفضية… الحارس اليقظ لباب زويلة.',
    ),
    speech(
      { x: 3, y: 25, maxW: 35, tail: 'top-left' },
      'Stay low… his brass halberd hears every footstep on these stones.',
      'اخفضي رأسك… رمحه النحاسي يلتقط وقع كل خطوةٍ على الحجر.',
    ),
    speech(
      { right: 4, y: 40, maxW: 45, tail: 'bottom-left' },
      'Who wanders beneath the darkened gate at midnight?',
      'من يتجول تحت البوابة المطفأة في منتصف الليل؟',
    ),
    speech(
      { x: 3, y: 67, maxW: 42, tail: 'bottom-left' },
      'Psst, Kareem! Look at those cyan fireflies drifting out of the sunken stairs!',
      'هس يا كريم! انظر إلى تلك اليراعات الفيروزية الخارجة من الدرج الغارق!',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/03.webp': [
    narr(
      { x: 3, y: 2, maxW: 46 },
      'Two paths shimmered before them—one wrapped in quiet shadow, the other lit by moonlight and truth.',
      'تراءى أمامهما طريقان… أحدهما يلفّه الظل الصامت، والآخر يغمره ضوء القمر والجرأة.',
    ),
    speech(
      { right: 3, y: 3, maxW: 40, tail: 'bottom-right' },
      'We can slip past him through the firefly tunnel without a single fight!',
      'بوسعنا التسلل من خلفه عبر نفق اليراعات دون أي مواجهة!',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 42, tail: 'top-left' },
      'Follow the cyan light—these old aqueducts lead straight under the minarets!',
      'اتبع الضوء الفيروزي… هذه القنوات العتيقة تصل مباشرةً أسفل المئذنتين!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 42, tail: 'top-left' },
      'Or we walk out with our heads high and tell the Sentinel why we came.',
      'أو نخرج مرفوعي الرأس ونصارح الحارس بما جئنا لأجله.',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/04.webp': [
    narr(
      { right: 3, y: 2, maxW: 50 },
      'Beneath the courtyard slept a sunken limestone cistern where moonlight danced over turquoise water.',
      'تحت الساحة رقد صهريجٌ حجريٌّ عتيق يتراقص فيه ضوء القمر فوق ماءٍ فيروزيٍّ صافٍ.',
    ),
    speech(
      { x: 26, y: 21, maxW: 36, tail: 'bottom-left' },
      'It’s breathtaking… like a whole hidden sky buried under Cairo!',
      'يا للروعة… كأنها سماءٌ خفية كاملة مدفونة تحت القاهرة!',
    ),
    speech(
      { x: 3, y: 35, maxW: 35, tail: 'bottom-right' },
      'Take my hand, Salma—the stepping-stones are slick with moss!',
      'أمسكي بيدي يا سلمى… الحجارة زلقةٌ بالطحلب!',
    ),
    speech(
      { x: 25, y: 69, maxW: 38, tail: 'bottom-left' },
      'Freeze! Heavy boots just crossed the courtyard right above our heads!',
      'توقفي! وقع خطواتٍ ثقيلة يعبر الساحة فوق رأسينا تماماً!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 42, tail: 'top-left' },
      'Ahead—the circular bronze seal! Your compass is pulling us straight inside!',
      'أمامنا الختم البرونزي المستدير! بوصلتك تجذبنا نحوه مباشرةً!',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/05.webp': [
    narr(
      { x: 3, y: 2, maxW: 45 },
      'Inside the silent vault, a single moonbeam fell between two stone pedestals.',
      'داخل القبو الصامت، سقط شعاع قمرٍ وحيد بين قاعدتين من الحجر المنحوت.',
    ),
    speech(
      { x: 3, y: 38, maxW: 40, tail: 'bottom-left' },
      'There it is—the Golden Sun-Lens! And the spiral stairs go straight to the minaret!',
      'ها هي عدسة الشمس الذهبية! والدرج الحلزوني يصعد مباشرةً إلى المئذنة!',
    ),
    speech(
      { right: 3, y: 38, maxW: 42, tail: 'bottom-right' },
      'Wait, Kareem… look inside that cracked brass cage! Something alive is trapped!',
      'انتظر يا كريم… انظر داخل ذلك القفص النحاسي المتشقق! ثمة كائنٌ حيٌّ محبوس!',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 40, tail: 'top-left' },
      'Dawn is minutes away… if I pick this ancient lock, we might miss the beacon!',
      'لم يبقَ للفجر سوى دقائق… إن فتحت هذا القفل العتيق قد تفوتنا المنارة!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 40, tail: 'top-right' },
      'Look at its trembling little eyes… what if it’s the true heart of the lantern?',
      'انظر إلى عينيه المرتجفتين… ماذا لو كان هو القلب الحقيقي للفانوس؟',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/06.webp': [
    narr(
      { x: 3, y: 2, maxW: 46 },
      'With the Sun-Lens glowing against Kareem’s chest, they raced the rising lavender dawn.',
      'وعدسة الشمس تضيء على صدر كريم، تسابقا مع خيوط الفجر البنفسجي الصاعد.',
    ),
    speech(
      { right: 3, y: 3, maxW: 39, tail: 'bottom-left' },
      'Almost at the top! Don’t let the wind blow out your lantern!',
      'أوشكنا على القمة! لا تدعي الريح تطفئ فانوسك!',
    ),
    speech(
      { x: 3, y: 37, maxW: 42, tail: 'bottom-right' },
      'Steady, Kareem! I’ll hold the light right on the brass grooves!',
      'اثبت يا كريم! سأسلّط الضوء تماماً على مجاري النحاس!',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 42, tail: 'top-right' },
      'One final turn… lock in and burn bright!',
      'لفةٌ أخيرة… استقرّي وأشرقي!',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/07.webp': [
    narr(
      { x: 3, y: 2, maxW: 48 },
      'A golden beam burst from Bab Zuweila’s minaret, sweeping across Cairo’s waking domes.',
      'انفجر شعاعٌ ذهبيٌّ من مئذنة باب زويلة، يجوب قباب القاهرة المستيقظة.',
    ),
    speech(
      { x: 3, y: 42, maxW: 40, tail: 'bottom-right' },
      'We made it before sunrise! Look at the souk lighting up below!',
      'نجحنا قبل الشروق! انظري إلى السوق وهي تضيء بالأسفل!',
    ),
    speech(
      { right: 3, y: 56, maxW: 41, tail: 'top-right' },
      'Every alley lantern answered our beacon like a constellation!',
      'كل فانوسٍ في الأزقة لبّى نداء منارتنا كأنه نجمٌ في السماء!',
    ),
    speech(
      { x: 3, y: 72, maxW: 44, tail: 'bottom-right' },
      'Fleet of foot and bold of heart… Bab Zuweila still has worthy youth.',
      'خفيفا الخطى وجريئا القلب… ما زال لباب زويلة شبابٌ جديرون بنوره.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Ending 1 unlocked: Dawn of the Sky-Beacon.',
      'النهاية الأولى: فجر المنارة السماوية.',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/08.webp': [
    narr(
      { x: 3, y: 2, maxW: 48 },
      'Choosing courage over shadows, Kareem and Salma stepped into the open moonlight.',
      'آثرا الشجاعة على الظلال، فخرجا معاً إلى ساحة القمر المكشوفة.',
    ),
    speech(
      { x: 32, y: 17, maxW: 35, tail: 'bottom-left' },
      'We’re not thieves! My grandfather crafted this compass to keep the beacon alive!',
      'لسنا لصوصاً! جدي صنع هذه البوصلة ليحافظ على نور المنارة حياً!',
    ),
    speech(
      { right: 3, y: 39, maxW: 36, tail: 'bottom-left' },
      'A clockmaker’s grandson… and you walked straight toward my halberd instead of hiding.',
      'حفيد صانع الساعات… وقد أقبلت نحو رمحي بصدقٍ بدلاً من الاختباء.',
    ),
    speech(
      { x: 3, y: 65, maxW: 38, tail: 'bottom-left' },
      'Then look upon the Star-Seal of Bab Zuweila—no liar has ever turned its rings.',
      'تأمّل إذن ختم النجوم على باب زويلة… لم يُدِر حلقاته كاذبٌ قط.',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 41, tail: 'top-right' },
      'Kareem… those brass constellations match the exact markings inside your compass!',
      'كريم… تلك الأبراج النحاسية تطابق تماماً النقوش داخل بوصلتك!',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/09.webp': [
    speech(
      { x: 3, y: 3, maxW: 44, tail: 'bottom-right' },
      'Prove your craft upon the Star-Seal, and the key to the rooftop beacon is yours.',
      'أثبت براعتك على ختم النجوم، وسيكون مفتاح المنارة العليا لكما.',
    ),
    speech(
      { right: 3, y: 32, maxW: 42, tail: 'bottom-left' },
      'Yet remember… gears alone never kept this gate warm through three hundred winters.',
      'لكن تذكّر… لم تحفظ التروس وحدها دفء هذه البوابة عبر ثلاثمئة شتاء.',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 41, tail: 'top-left' },
      'I know these escapement pins by heart—I can unlock the Star-Seal in two minutes!',
      'أعرف مسامير هذه التروس عن ظهر قلب… سأفتح ختم النجوم في دقيقتين!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 42, tail: 'top-right' },
      'Wait… look at his own lantern trembling. He isn’t angry—he’s grieving something hidden.',
      'انتظر… انظر إلى فانوسه المرتجف. إنه ليس غاضباً، بل يخفي حزناً قديماً.',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/10.webp': [
    speech(
      { x: 3, y: 3, maxW: 44, tail: 'bottom-right' },
      'Hold your lantern steady, Salma—third ring left, star-pin clicks right now!',
      'ثبّتي الفانوس يا سلمى… الحلقة الثالثة يساراً، ومسمار النجمة يلتقط الآن!',
    ),
    speech(
      { right: 3, y: 37, maxW: 42, tail: 'bottom-left' },
      'The great doors are opening—and the rooftop beacon caught the dawn spark!',
      'الأبواب الكبرى تنفتح… والمنارة العليا التقطت شرارة الفجر!',
    ),
    speech(
      { x: 3, y: 65, maxW: 41, tail: 'bottom-right' },
      'Well earned, young artisans. Receive the Star-Key—Bab Zuweila has its new keepers.',
      'أحسنتما أيها الصانعان الشابان. تسلّما مفتاح النجوم… لقد وجد باب زويلة حارسيه الجديدين.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Ending 2 unlocked: Heir of the Gate Key.',
      'النهاية الثانية: وريث مفتاح البوابة.',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/11.webp': [
    narr(
      { x: 3, y: 2, maxW: 48 },
      'When kindness outweighed haste, the Sentinel lowered his hood and led them to the broken cage.',
      'حين رجحت الرحمة على العجلة، أنزل الحارس قلنسوته وقادهما نحو القفص المتشقق.',
    ),
    speech(
      { x: 3, y: 20, maxW: 40, tail: 'bottom-left' },
      'Easy now… my grandfather’s pick fits the brass latch—there, you’re free!',
      'على مهلك… أداة جدي تناسب القفل النحاسي تماماً… ها أنت حرٌّ الآن!',
    ),
    speech(
      { right: 3, y: 38, maxW: 42, tail: 'bottom-left' },
      'Warm hands… gentle hearts! After a hundred dark nights, I can fly again!',
      'أيدٍ دافئة وقلوبٌ رحيمة! بعد مئة ليلةٍ مظلمة، أستطيع التحليق من جديد!',
    ),
    speech(
      { x: 3, y: 70, maxW: 44, tail: 'bottom-left' },
      'Forgive me, little Noor… I locked you away fearing the storm would steal your flame.',
      'سامحني يا نور الصغير… حبستك خوفاً أن تسرق العاصفة لهبك.',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 42, tail: 'top-right' },
      'Light was never meant to be caged—it grows stronger when shared!',
      'لم يُخلق النور ليُحبس في قفص… بل يزداد إشراقاً حين نتشاركه!',
    ),
  ],
  '/stories/gate-of-three-lanterns/images/12.webp': [
    narr(
      { x: 3, y: 2, maxW: 50 },
      'At turquoise-gold dawn, all three lanterns blazed together over Bab Zuweila’s twin minarets.',
      'عند الفجر الفيروزي الذهبي، اشتعلت الفوانيس الثلاثة معاً فوق مئذنتَي باب زويلة.',
    ),
    speech(
      { x: 3, y: 19, maxW: 41, tail: 'top-right' },
      'Look, Cairo! Three lights—memory, courage, and kindness—shining as one!',
      'انظري يا قاهرة! ثلاثة أنوار… الذكرى والشجاعة والرحمة، تتلألأ معاً!',
    ),
    speech(
      { x: 3, y: 64, maxW: 40, tail: 'bottom-right' },
      'Secret Ending unlocked: Pact of the Three Lanterns—our favorite path by far!',
      'النهاية السرية: ميثاق الفوانيس الثلاثة… أجمل مسارٍ كان يمكن أن نختاره!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 42, tail: 'top-right' },
      'And whenever the night grows heavy, Bab Zuweila will remember our promise.',
      'وكلما اشتدّ سواد الليل، سيتذكر باب زويلة عهدنا المضيء.',
    ),
  ],
};
