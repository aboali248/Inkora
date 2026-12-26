import { narr, speech, type StoryBubble } from './types';

/** Expanded 2-chapter script for The Clockwork Cat (9 unique pages, 5–6 Fus'ha sentences per page). */
export const CLOCKWORK_CAT_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: The Clockwork Cat (قطة التروس) ─────────────────────────────
  '/stories/clockwork-cat/images/01.webp': [
    narr(
      { x: 2, y: 2, maxW: 48 },
      'Every Tuesday, another prize vanished from Sunbell Square—first the mayor’s watch, then the glass bell, now the train whistle.',
      'في كل ثلاثاء، كان يختفي غرضٌ ثمين من ساحة الجرس… أولاً ساعة العمدة، ثم الجرس الزجاجي، والآن صفارة القطار.',
    ),
    speech(
      { x: 2, y: 17, maxW: 48, tail: 'bottom-right' },
      'My brass whistle was locked in that case five minutes ago!',
      'كانت صفارتي النحاسية محفوظةً في هذه الخزانة قبل خمس دقائق فقط!',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Hold on, Stationmaster—not a single lock was scratched or forced!',
      'مهلاً يا مدير المحطة… لم يُخدش أو يُكسر قفلٌ واحد في الخزانة!',
    ),
    narr(
      { right: 2, y: 40, maxW: 40 },
      'Only tiny brass gear-tracks and one curled steel whisker remained.',
      'لم يبقَ سوى آثار تروسٍ نحاسية صغيرة وشاربٍ معدني ملتفٍّ على النافذة.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 34, tail: 'top-right' },
      'Oiled 8-tooth gears? Heh—a clockwork culprit won’t get far!',
      'تروسٌ مزيتة بثماني أسنان؟ هاه… إنه لصٌّ ميكانيكي ولن يفلت مني!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Look up on the gutter—a calico flash heading straight for the roofs!',
      'انظروا إلى حافة السطح… وميضٌ معدني يركض مسرعاً فوق القرميد!',
    ),
  ],
  '/stories/clockwork-cat/images/02.webp': [
    speech(
      { x: 2, y: 2, maxW: 42, tail: 'bottom-right' },
      'Hey! Hold it, you tin-plated furball—drop that whistle!',
      'توقّفي مكانكِ أيتها القطة المعدنية… أفلتي تلك الصفارة!',
    ),
    speech(
      { x: 2, y: 26, maxW: 36, tail: 'top-right' },
      'Who built springs that fast?! She’s clearing whole alleys in one leap!',
      'من صنع نوابض بهذه السرعة؟! إنها تقفز فوق أزقةٍ كاملة بوثبةٍ واحدة!',
    ),
    narr(
      { x: 2, y: 63, maxW: 34 },
      'She vaulted a clothesline like a feathered pocket watch.',
      'قفزت فوق حبل الغسيل بخفة ساعة جيبٍ لها جناحان.',
    ),
    speech(
      { right: 2, y: 55, maxW: 38, tail: 'bottom-left' },
      'Wait—she’s not fleeing out of town… she’s climbing higher!',
      'مهلاً… إنها لا تهرب خارج المدينة… بل تتسلّق نحو الأعلى!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 40, tail: 'top-right' },
      'The old silent clocktower?! Wait—what’s she hiding up there?',
      'برج الساعة القديم الصامت؟! مهلاً… ماذا تخبّئ في الأعلى؟',
    ),
  ],
  '/stories/clockwork-cat/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Inside the dusty belfry, Sora froze—she wasn’t hoarding loot at all.',
      'داخل برج الساعة المغبرّ، تجمّد سورا مذهولاً… لم تكن تسرق شيئاً قط.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Every missing spring, chime, and whistle—arranged with watchmaker precision!',
      'كل نابضٍ وجرسٍ وصفارةٍ مفقودة… مرتّبةٌ هنا بدقة صانع ساعاتٍ بارع!',
    ),
    speech(
      { x: 2, y: 48, maxW: 52, tail: 'top-right' },
      'That’s Master Goro’s unfinished chime heart… you were trying to finish his song?!',
      'هذا قلب رنين المعلم غورو الذي لم يكتمل… أكنتِ تحاولين إتمام لحنه؟!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 44 },
      'One last brass note left—and her winding key ticked to a stop.',
      'بقيت نغمةٌ نحاسية واحدة فقط… ثم توقّف مفتاح نابضها عن الدوران.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Easy now, partner. Let’s wind you back up—and ring it for the whole town!',
      'اهدئي يا رفيقتي… دعيني أدير مفتاحكِ مجدداً، لنُسمع اللحن للمدينة بأسرها!',
    ),
  ],
  '/stories/clockwork-cat/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'At high noon, the forgotten chimes burst across Sunbell Square in ribbons of gold.',
      'وعند الظهيرة، دوّى الرنين المنسي فوق ساحة الجرس بأمواجٍ من الذهب.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Listen! After twenty silent years, the great clocktower is singing again!',
      'اسمعوا! بعد عشرين عاماً من الصمت، عاد برج الساعة العظيم يغني من جديد!',
    ),
    speech(
      { right: 2, y: 46, maxW: 40, tail: 'bottom-left' },
      'That’s Master Goro’s old song! Who on earth fixed the tower?!',
      'إنه لحن المعلم غورو القديم! من الذي أصلح البرج يا ترى؟!',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 40, tail: 'top-right' },
      'Not bad for a midnight thief, huh? Ready to fix the baker’s cuckoo clock next?',
      'عملٌ رائع بالنسبة لصّة منتصف الليل، أليس كذلك؟ أمستعدةٌ لإصلاح ساعة الخباز الآن؟',
    ),
    narr(
      { x: 2, bottom: 1, maxW: 46 },
      'Every borrowed treasure went home—except one calico mechanic who chose Sora’s workbench.',
      'عادت كل الأمانات إلى أصحابها… إلا مهندسةً صغيرة اختارت طاولة سورا لتكون بيتها.',
    ),
  ],

  // ── Chapter 2: The Night the City Stopped (الليلة التي توقّفت فيها المدينة) ─
  '/stories/clockwork-cat/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'One twilight a month later, every clock, streetlamp, and chime in Sunbell Square stopped at the exact same heartbeat.',
      'في مساءٍ بعد شهرٍ واحد، توقّفت جميع الساعات والمصابيح والأجراس في ساحة الجرس في اللحظة ذاتها.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Look at the grand tower—not a single hand is moving!',
      'انظروا إلى البرج العظيم… لم يعد عقربٌ واحد يتحرك فيه!',
    ),
    narr(
      { x: 2, y: 51, maxW: 34 },
      'Inside his workshop, Sora’s brass pendulum froze stiff in mid-swing.',
      'وداخل ورشته، تجمّد بندول سورا النحاسي ساكناً في منتصف حركته.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Even my pocket mainsprings stopped?! Mika—what do your gears sense down below?',
      'حتى نوابض ساعاتي توقّفت؟! ميكا… ما الذي تشعرين به تحت الأرض؟',
    ),
    narr(
      { right: 2, y: 51, maxW: 42 },
      'Out on the cobbles, Mika’s emerald eyes locked onto an ancient bronze floor grate.',
      'وعلى الحجارة، اتجهت عينا ميكا الزمرديتان نحو غطاءٍ برونزي قديم يعلو منه بخارٌ خافت.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Warm blue steam beneath the square… there’s a hidden engine running the whole city!',
      'بخارٌ دافئ يتصاعد من تحت الساحة… ثمة محركٌ خفي يُشغّل المدينة بأكملها!',
    ),
  ],
  '/stories/clockwork-cat/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Descending a spiral iron staircase beneath the cobbles, Sora stepped into a cathedral of sleeping bronze gears.',
      'هبط سورا درجاً حديدياً حلزونياً تحت الساحة، ليكتشف صرحاً هائلاً من التروس البرونزية النائمة.',
    ),
    speech(
      { x: 2, y: 55, maxW: 42, tail: 'top-right' },
      'Master Goro told legends about the Great Heart Wheel… I never dreamed it was real!',
      'حدّثنا المعلم غورو عن أسطورة دولاب القلب العظيم… ولم أحلم قط أنه حقيقي!',
    ),
    narr(
      { right: 2, y: 2, maxW: 40 },
      'Coiled tightly through the central mainspring grew luminous silver roots of an ancient square tree.',
      'وعبر النابض الرئيسي المركزي التفت جذورٌ فضية مضيئة لشجرة الساحة العتيقة فأوقفته.',
    ),
    speech(
      { right: 2, y: 55, maxW: 42, tail: 'top-left' },
      'If we cut those roots, the great silver tree above the plaza will wither!',
      'إن قطعنا هذه الجذور، فستذبل الشجرة الفضية الكبرى فوق الساحة!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Hold on, Mika—look at these tiny brass mice bringing white blossoms to the roots!',
      'مهلاً يا ميكا… انظري إلى هذه الفئران النحاسية الصغيرة وهي تحمل الأزهار للجذور!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'The miniature clockwork caretakers weren’t sabotaging the wheel—they were guiding Sora to a spring.',
      'لم تكن الفئران الميكانيكية تخرب الدولاب… بل كانت ترشد سورا إلى نبعٍ قريب.',
    ),
  ],
  '/stories/clockwork-cat/images/07.webp': [
    speech(
      { x: 2, y: 2, maxW: 36, tail: 'bottom-right' },
      'Hang tight, Mika! One quick oil pass on the upper bearings first!',
      'تمسّكي جيداً يا ميكا! سأزيّت المحاور العلوية أولاً بأقصى سرعة!',
    ),
    narr(
      { right: 2, y: 2, maxW: 34 },
      'Sora swung boldly across the brass chasm on a suspended iron chain.',
      'تأرجح سورا بشجاعة فوق هاوية التروس متشبثاً بسلسلةٍ حديدية معلقة.',
    ),
    narr(
      { x: 2, y: 42, maxW: 30 },
      'Mika leapt gracefully along the bronze teeth to realign the crystal weight.',
      'وقفزت ميكا برشاقة بين التروس لتعيد الثقل البلوري إلى مساره.',
    ),
    speech(
      { right: 2, y: 50, maxW: 33, tail: 'top-left' },
      'Bullseye! Now let’s lift these silver roots without snapping a single strand!',
      'أحسنتِ يا ميكا! والآن لنرفع هذه الجذور الفضية برفقٍ دون أن نؤذي خيطاً واحداً!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Into the mossy spring-pool you go—plenty of fresh water, and room for the gears to sing!',
      'استقري هنا في بركة النبع العذب… ماءٌ وفيرٌ لكِ، ومساحةٌ حرة للتروس كي تغني!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'The instant the roots drank from the pool, golden energy surged back through the bronze core.',
      'وما إن ارتوت الجذور من النبع، حتى تدفق النور الذهبي مجدداً في قلب التروس.',
    ),
  ],
  '/stories/clockwork-cat/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'With a thunderous warm chime, every colossal wheel in the underground vault roared back into motion!',
      'وبدويِّ رنينٍ دافئ، عادت جميع الدواليب العملاقة في القبو الأرضي تدور ببهاءٍ مذهل!',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'We did it, Mika!! Both the silver tree AND the Great Heart Wheel are shining together!',
      'نجحنا يا ميكا!! الشجرة الفضية ودولاب القلب العظيم يتألقان معاً الآن!',
    ),
    speech(
      { x: 2, y: 40, maxW: 40, tail: 'top-right' },
      'Hear that rhythm? Sunbell Square is waking up right above our heads!',
      'أتسمعين ذلك الإيقاع؟ ساحة الجرس تستيقظ الآن فوق رؤوسنا مباشرةً!',
    ),
    narr(
      { x: 2, y: 51, maxW: 42 },
      'Above ground, golden lamps and fountains erupted into evening light as joyful hats flew skyward.',
      'وفوق الأرض، اشتعلت المصابيح الذهبية والنوافير معاً فارتفعت القبعات فرحاً في السماء.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'The fountain! The streetlamps! Even the tower chimes are warmer than before!',
      'النافورة! المصابيح! وحتى رنين البرج بات أدفأ من أي وقتٍ مضى!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'By decree of the Mayor, Sora and Miss Mika are officially Chief Keepers of Sunbell Time!',
      'بمرسومٍ من العمدة، يُعيّن سورا والآنسة ميكا رسمياً حارسين لوقت ساحة الجرس!',
    ),
  ],
  '/stories/clockwork-cat/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'By golden sunrise, white doves wheeled happily around a tower that never missed a beat.',
      'ومع شروق الشمس الذهبي، حلّق الحمام الأبيض بسعادة حول برجٍ لا يخطئ نبضةً واحدة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'One tiny tune-up on this music-box… and our morning shift is officially done!',
      'ضبطةٌ صغيرة أخيرة لصندوق الموسيقى هذا… وتنتهي مناوبتنا الصباحية رسمياً!',
    ),
    speech(
      { right: 2, y: 31, maxW: 34, tail: 'bottom-left' },
      'Think those brass mice downstairs want extra blossom oil tonight, Mika?',
      'أتظنين أن الفئران النحاسية في الأسفل ستطلب مزيداً من زيت الأزهار الليلة يا ميكا؟',
    ),
    speech(
      { x: 2, bottom: 17, maxW: 34, tail: 'top-right' },
      'Heh… purring already? Take your sunny nap, Chief Mechanic.',
      'هاه… أتخرخرين بالفعل؟ استمتعي بقيلولتكِ المشمسة يا كبيرة المهندسين.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 34 },
      'Outside the workshop hung a new carved oak crest—one smiling calico cat framed by golden gears.',
      'وخارج الورشة تدلّت لافتةٌ خشبية منحوتة جديدة: قطةٌ مبتسمة تحيط بها تروسٌ ذهبية.',
    ),
  ],

  // ── Chapter 3: The Sun-Bell Festival (مهرجان الساعة الشمسية) ──────────────
  '/stories/clockwork-cat/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Minutes before the Sun-Bell Festival, a sharp sea gust knocked the tower’s golden Sun-Prism tumbling down the roofs!',
      'قبل انطلاق مهرجان الساعة الشمسية بدقائق، أطاحت هبّة ريحٍ بمنشور الشمس الذهبي فتدحرج فوق الأسطح!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Almost got it, Mika! Don’t let that crystal slip off the tiled eaves!',
      'كدتِ تلتقطينه يا ميكا! لا تدعي البلورة تسقط عن حافة القرميد!',
    ),
    narr(
      { right: 2, y: 2, maxW: 42 },
      'Out of the bell arch swooped a gleaming brass clockwork magpie—snatching the prism in mid-air!',
      'ومن قوس الجرس انقضّ طائر عقعقٍ نحاسي آلي، فخطف المنشور المتلألئ في الهواء!',
    ),
    speech(
      { right: 2, y: 39, maxW: 44, tail: 'top-left' },
      'Wait—that’s one of Master Goro’s old brass belfry birds! Why is its left wing wobbling?!',
      'مهلاً… ذاك أحد طيور المعلم غورو النحاسية القديمة! لماذا يرتجف جناحه الأيسر؟!',
    ),
    speech(
      { right: 2, y: 52, maxW: 38, tail: 'bottom-left' },
      'Ring the shiny tuning-bell softly, Mika—he loves anything that sparkles!',
      'حرّكي الجرس النحاسي برفقٍ يا ميكا… إنه ينجذب لكل شيءٍ لامع!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Easy now, little brass friend… trade us that crystal for a fresh drop of blossom oil!',
      'اهدأ يا صديقنا النحاسي الصغير… بادلنا تلك البلورة بقطرةٍ طازجة من زيت التروس!',
    ),
  ],
  '/stories/clockwork-cat/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Charmed by Mika’s gentle purr, the little mechanical magpie fluttered down and dropped the prism right into Sora’s scarf.',
      'اطمأن الطائر النحاسي لخرخرة ميكا الهادئة، فهبط وأسقط المنشور الذهبي بأمان داخل وشاح سورا.',
    ),
    speech(
      { x: 2, y: 35, maxW: 36, tail: 'top-right' },
      'Got it—not a single scratch! And look at that rusty hinge on your left wing…',
      'التقطته من دون أي خدش! وانظر إلى هذا المفصل الصدئ في جناحك الأيسر…',
    ),
    speech(
      { x: 52, y: 49, maxW: 30, tail: 'top-left' },
      'Two drops of warm oil—good as brand new! Ready to fly with us?',
      'قطرتان من الزيت الدافئ… وعدتَ جديداً تماماً! أمستعدٌّ للطيران معنا؟',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Two minutes to high noon! Carry the brass lock-pin up to the spire, little buddy!',
      'بقيت دقيقتان على الظهيرة! احمل دبوس القفل النحاسي إلى القمة يا صديقي الصغير!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Watchmaker, calico cat, and gleaming brass bird raced upward together as the noon bells drew breath.',
      'فتسابق صانع الساعات والقطة والطائر النحاسي معاً نحو قمة البرج قبل دقّات الظهيرة.',
    ),
  ],
  '/stories/clockwork-cat/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'At the exact stroke of twelve, the restored Sun-Prism erupted in golden beams and rainbow rings across Sunbell Square!',
      'وعند الضربة الثانية عشرة تماماً، تفجّر منشور الشمس بأشعةٍ ذهبية وأقواس قزح فوق ساحة الجرس!',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Look up at the tower! The grand Sun-Prism hasn’t shone that bright in fifty years!',
      'انظروا إلى قمة البرج! لم يسطع منشور الشمس بهذا البهاء منذ خمسين عاماً!',
    ),
    speech(
      { x: 2, y: 49, maxW: 42, tail: 'top-right' },
      'Three cheers for our Chief Keepers of Sunbell Time—and their new golden wingman!',
      'تحيةً لحارسَي وقت ساحة الجرس… ولصديقهما الذهبي الجديد ذي الجناحين!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Haha—hold still, Mika! I think our little brass magpie just claimed your head as his favorite perch!',
      'هاها… اثبتي يا ميكا! أظن أن الطائر النحاسي الصغير اختار رأسكِ مقعداً دائماً له!',
    ),
    narr(
      { right: 2, y: 60, maxW: 42 },
      'Down in the sunlit plaza, festival stalls overflowed with laughter and flowers.',
      'وفي الأسفل امتلأت أروقة الساحة المشرقة بالضحكات والأزهار.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Encore, Miss Mika! Dance one more waltz with the tiny brass mice!',
      'أعيدي الرقصة يا آنسة ميكا! ارقصي مع الفئران النحاسية الصغيرة مرةً أخرى!',
    ),
  ],
  '/stories/clockwork-cat/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'As amber-rose sunset painted the bay, peace settled gently over terracotta roofs and shimmering sea.',
      'ومع غروب الشمس الوردي فوق الخليج، عمّ السلام الأسطح القرميدية والبحر المتلألئ.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Every clock in Sunbell Square is ticking in perfect harmony tonight.',
      'كل ساعةٍ في ساحة الجرس تدق الليلة بانسجامٍ تام.',
    ),
    speech(
      { right: 2, y: 31, maxW: 34, tail: 'bottom-left' },
      'Looks like our new brass friend plans to watch the harbor right beside us.',
      'يبدو أن صديقنا النحاسي الجديد قرّر حراسة الميناء إلى جوارنا.',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 34, tail: 'top-right' },
      'Good work today, Mika—no adventure is too tall when we climb together.',
      'أحسنتِ اليوم يا ميكا… لا قمةٌ تعلو علينا ما دمنا نصعد معاً.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 34 },
      'On the sunlit bench gleamed Master Goro’s watch, a prism charm, a brass feather, and Mika’s key.',
      'وعلى الطاولة لمعت ساعة غورو ومنشورٌ صغير وريشةٌ نحاسية ومفتاح ميكا.',
    ),
  ],

  // ── Chapter 4: The Harbor Lighthouse Automaton (منارة الميناء الميكانيكية) ──
  '/stories/clockwork-cat/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Beyond Sunbell Square stood the white Harbor Lighthouse—whose ancient revolving lantern had fallen silent before dusk.',
      'وخلف ساحة الجرس انتصبت منارة الميناء البيضاء… غير أن مصباحها الدوّار العتيق توقّف فجأةً قبل الغسق.',
    ),
    speech(
      { x: 18, y: 34, maxW: 30, tail: 'bottom-right' },
      'Our lighthouse gear sheared in half—without the beacon, fishing boats cannot clear the reef tonight!',
      'انكسر ترس المنارة إلى نصفين… ومن دون الشعاع لن تجتاز قوارب الصيد الصخور الليلة!',
    ),
    narr(
      { right: 2, y: 53, maxW: 34 },
      'Racing up the steps, Mika spotted brass moths hovering over loose cogs.',
      'هرعت ميكا صعوداً، فلمحت فراشاتٍ نحاسيةً تحوم حول تروسٍ مفككة.',
    ),
    speech(
      { right: 2, y: 68, maxW: 44, tail: 'bottom-left' },
      'Whoa—look inside the lantern glass! A miniature bronze sailor automaton right at the lens wheel!',
      'يا للعجب… انظروا داخل قبة المنارة! ثمة بحّارٌ برونزي آلي صغير يمسك بعجلة العدسة!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 40, tail: 'top-right' },
      'Another hidden masterpiece of Master Goro—and his mainspring has slept for forty years!',
      'تحفةٌ خفية أخرى من صنع المعلم غورو… وقد نام نابضه الرئيسي أربعين عاماً كاملة!',
    ),
  ],
  '/stories/clockwork-cat/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 30 },
      'At the sunlit bench, Sora brushed sea-salt from every joint while Mika fetched oil.',
      'على الطاولة المشمسة، أزال سورا ملح البحر عن كل مفصلٍ وأحضرت ميكا الزيت.',
    ),
    speech(
      { x: 2, y: 24, maxW: 32, tail: 'top-right' },
      'Catch those tiny brass screws, little magpie—not one part gets left behind!',
      'التقط تلك البراغي النحاسية الصغيرة أيها الطائر… لن نترك قطعةً واحدةً ناقصة!',
    ),
    speech(
      { x: 2, y: 51, maxW: 36, tail: 'top-right' },
      'Master Goro’s spare sun-gear fits the sailor’s heart!',
      'ترس المعلم غورو الاحتياطي يطابق قلب البحّار تماماً!',
    ),
    narr(
      { right: 2, y: 36, maxW: 26 },
      'One gentle turn of the golden key—and emerald light sparked alive behind the sailor’s visor!',
      'دورةٌ رقيقة للمفتاح الذهبي… فاشتعل نورٌ زمردي حيّ في عيني البحّار النحاسي!',
    ),
    speech(
      { x: 2, y: 65, maxW: 38, tail: 'bottom-right' },
      'Look at him salute! Captain Brass is back on watch at the helm!',
      'انظروا إليه وهو يؤدّي التحية! القبطان النحاسي عاد إلى نوبته عند الدفّة!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 40 },
      'As his polished hands gripped the wheel, the great crystal lens began to hum with pure gold.',
      'ومع إمساك يديه المصقولتين بالعجلة، بدأت العدسة البلورية الكبرى تدور وتتوهّج بالذهب.',
    ),
  ],
  '/stories/clockwork-cat/images/16.webp': [
    narr(
      { x: 30, y: 2, maxW: 42 },
      'As twilight settled over the bay, a sweeping golden beam burst across the waves to greet Sunbell Tower!',
      'ومع هبوط الشفق فوق الخليج، انطلق شعاعٌ ذهبي واسع فوق الأمواج ليصافح برج ساحة الجرس!',
    ),
    speech(
      { x: 2, y: 35, maxW: 38, tail: 'bottom-right' },
      'The Harbor Beacon is shining again! Ring every boat bell—clear passage straight to pier!',
      'شعاع المنارة يضيء من جديد! اقرعوا أجراس القوارب… الطريق آمنٌ تماماً نحو الرصيف!',
    ),
    speech(
      { right: 2, y: 35, maxW: 36, tail: 'bottom-left' },
      'Three cheers for Sunbell’s clockmakers—no fog can hide our harbor now!',
      'تحيةً لصانعي ساعات ساحة الجرس… لن يحجب الضباب ميناءنا بعد اليوم!',
    ),
    speech(
      { x: 2, y: 67, maxW: 29, tail: 'bottom-right' },
      'Even the little brass mouse climbed up to applaud our Captain!',
      'حتى الفأر النحاسي الصغير صعد ليصفّق لقبطاننا البارع!',
    ),
    speech(
      { right: 2, y: 67, maxW: 34, tail: 'bottom-left' },
      'Rainbow light across every pane—Master Goro would be beaming from ear to ear!',
      'أطياف قوس قزح تملأ كل زجاج… لا بد أن المعلم غورو فخورٌ بنا الليلة!',
    ),
    narr(
      { x: 28, bottom: 2, maxW: 44 },
      'Tower chime and harbor light ticked together as one joyful heartbeat.',
      'وهكذا نبضت ساعة البرج ومنارة الميناء معاً في إيقاعٍ واحدٍ سعيد.',
    ),
  ],
  '/stories/clockwork-cat/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'From the flower-lined terrace, Sora watched Sunbell Clocktower and the Harbor Lighthouse share the golden dusk.',
      'ومن الشرفة المزيّنة بالأزهار، تأمّل سورا برج الساعة ومنارة الميناء يتقاسمان ضياء الغسق الذهبي.',
    ),
    speech(
      { right: 2, y: 2, maxW: 32, tail: 'bottom-left' },
      'Clocktower chiming on the hour, lighthouse sweeping the bay—not a single gear out of place.',
      'البرج يدق في موعده والمنارة تمسح الخليج بنورها… كل ترسٍ في مكانه الأمثل.',
    ),
    speech(
      { x: 2, y: 20, maxW: 32, tail: 'bottom-right' },
      'Every clock we mend keeps a whole town connected, doesn’t it?',
      'كل ساعةٍ نصلحها تصل قلوب البلدة كلها ببعضها، أليس كذلك؟',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 42, tail: 'top-right' },
      'Rest easy, Chief Mechanic Mika—our brass crew will wake us whenever the next adventure chimes.',
      'استريحي يا كبيرة المهندسين ميكا… سيوقظنا طاقمنا النحاسي فور بدء المغامرة القادمة.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 44 },
      'Beside Master Goro’s watch, the prism, feather, and key now stood a tiny gleaming brass lighthouse charm.',
      'وإلى جوار ساعة غورو والمنشور والريشة والمفتاح، استقرّ اليوم تذكارٌ نحاسي مصغّر لمنارة الميناء.',
    ),
  ],
};
