import { narr, speech, type StoryBubble } from './types';

/** Complete 3-chapter unified Korean romance script for Lantern Alley (14 unique pages). */
export const LANTERN_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Under One Umbrella (تحت مظلةٍ واحدة) ────────────────────────
  '/stories/lantern-alley/images/01.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Chodong Alley always smelled like wet cedar whenever the evening rain rolled in.',
      'كان زقاق الفوانيس يفوح بعبق الخشب المبلل كلما هطل مطر المساء.',
    ),
    speech(
      { x: 3, y: 52, maxW: 42, tail: 'top-right' },
      'Wait—your groceries are getting soaked! Here, take mine.',
      'انتظر! ستبتل أغراضك تماماً… تفضّل، خذ مظلتي.',
    ),
    speech(
      { right: 3, y: 52, maxW: 42, tail: 'top-left' },
      'Only if you walk under it with me—we’re headed the same way.',
      'بشرط أن تسيري تحتها معي… فوِجهتنا واحدة على أي حال.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 44 },
      'Two strangers sharing one umbrella—and suddenly neither of them wanted the rain to stop.',
      'غريبان تحت مظلةٍ واحدة… وفجأةً لم يشأ أيٌّ منهما أن يتوقف المطر.',
    ),
  ],
  '/stories/lantern-alley/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'To thank her for the umbrella, Seojun invited Jiyeon inside his warm cedar ramen stall.',
      'وشكراً لها على المظلة، دعا سيوجون جيون إلى عربته الخشبية الدافئة للرامن.',
    ),
    speech(
      { right: 2, y: 46, maxW: 40, tail: 'top-right' },
      'Careful—the bowl is piping hot. Best remedy for a soaked autumn evening.',
      'احذري فالطبق ساخنٌ جداً… إنه أفضل دواءٍ لمساءٍ ممطر.',
    ),
    speech(
      { x: 2, y: 46, maxW: 40, tail: 'top-right' },
      'It smells incredible… I never knew this lane hid such a cozy corner.',
      'رائحته رائعة… لم أكن أعلم أن هذا الزقاق يخفي ركناً دافئاً كهذا.',
    ),
    speech(
      { x: 2, y: 59, maxW: 38, tail: 'bottom-right' },
      'One spoonful and all the rain-chill disappears… thank you, Seojun.',
      'ملعقةٌ واحدة وتلاشى برد المطر كله… شكراً لك يا سيوجون.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Anytime the clouds roll in, there’s always a warm seat waiting here for you.',
      'كلما تجمّعت الغيوم في السماء، سيبقى لكِ مقعدٌ دافئ ينتظركِ هنا.',
    ),
  ],
  '/stories/lantern-alley/images/07.webp': [
    speech(
      { x: 3, y: 39, maxW: 44, tail: 'top-right' },
      'Oh no… I think I left my spare scarf at the ramen stall again.',
      'يا إلهي… أظن أنني نسيت وشاحي مجدداً عند عربة الرامن.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 45 },
      'Beside the steaming broth pot, it waited neatly folded on the warm cedar wood.',
      'وبجانب قدر الحساء الساخن، كان مطويّاً بعناية ينتظرها فوق الخشب الدافئ.',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 44, tail: 'top-right' },
      'Good excuse to keep the broth warm a little longer tonight.',
      'عذرٌ لطيف لأبقي الحساء ساخناً وقتاً أطول هذه الليلة.',
    ),
  ],
  '/stories/lantern-alley/images/02.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'By November, stopping at Seojun’s late-night ramen stall became Jiyeon’s favorite habit.',
      'ومع نوفمبر، صار التوقف عند عربة سيوجون الليلية أجمل عادةٍ لدى جيون.',
    ),
    speech(
      { x: 25, y: 29, maxW: 25, tail: 'bottom-left' },
      'Extra broth and green onion—still on the house.',
      'حساءٌ إضافي وبصلٌ أخضر… ما زال ضيافةً مني.',
    ),
    speech(
      { right: 3, y: 51, maxW: 42, tail: 'top-right' },
      'At this rate, I’ll have to keep lending you umbrellas all winter.',
      'على هذا النحو سأضطر لإعارتك المظلات طوال الشتاء.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'After closing up, they always took the long way home beneath the warm paper glow.',
      'وبعد الإغلاق، كانا يختاران دوماً الطريق الأطول تحت وهج الفوانيس الدافئ.',
    ),
  ],
  '/stories/lantern-alley/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'On crisp golden afternoons, they wandered the ginkgo-lined riverside path before opening the stall.',
      'وفي أمسيات الخريف الذهبية، كانا يتنزهان على ممشى النهر قبل فتح العربة.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Every fallen leaf along this canal feels like a page from a quiet story.',
      'كل ورقةٍ ذهبية تسقط هنا تبدو كصفحةٍ من قصةٍ هادئة.',
    ),
    speech(
      { right: 2, y: 41, maxW: 44, tail: 'top-left' },
      'Warm chestnut tea for the artist—save room in your sketchbook for one golden leaf.',
      'شاي كستناء دافئ للفنانة… اتركي مكاناً في دفتركِ لورقةٍ ذهبية واحدة.',
    ),
    narr(
      { right: 2, y: 52, maxW: 42 },
      'As amber sunset lit the wooden bridge, neither realized how soon the seasons would pull them apart.',
      'ومع إضاءة الغروب للجسر الخشبي، لم يدرك أيٌّ منهما قرب موعد الفراق.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Promise me we’ll watch the cherry blossoms from this exact bridge next spring.',
      'عدني أن نشاهد أزهار الكرز من هذا الجسر ذاته في الربيع القادم.',
    ),
  ],

  // ── Chapter 2: The Long Rain (المطر الطويل) ───────────────────────────────
  '/stories/lantern-alley/images/04.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Then came the night she packed her bags for a transfer overseas—and tried to slip away quietly.',
      'ثم جاءت الليلة التي حزمت فيها حقائبها للسفر بعيداً… وحاولت الرحيل بصمت.',
    ),
    speech(
      { x: 3, y: 24, maxW: 36, tail: 'bottom-right' },
      'Seojun…? You shouldn’t have followed me out here.',
      'سيوجون…؟ لم يكن عليك أن تلحق بي في هذا المطر.',
    ),
    speech(
      { right: 3, y: 55, maxW: 38, tail: 'top-left' },
      'Don’t walk away without telling me when you’re coming back.',
      'لا ترحلي قبل أن تخبريني متى ستعودين.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 44 },
      'Closer than the rain, she promised to write the day she could return.',
      'أقرب من المطر نفسه، وعدته أن تكتب إليه في اليوم الذي تستطيع فيه العودة.',
    ),
  ],
  '/stories/lantern-alley/images/08.webp': [
    narr(
      { x: 2, y: 8, maxW: 28 },
      'Across the sea, she pressed dried spring petals between every page.',
      'وخلف البحر، حفظت بتلات الربيع المجففة بين أوراق يومياتها.',
    ),
    speech(
      { x: 35, bottom: 13, maxW: 30, tail: 'top-left' },
      'One red lantern every snowstorm—until you walk down this lane again.',
      'فانوسٌ أحمر كل ليلة ثلج… حتى تعودي للسير في هذا الزقاق مجدداً.',
    ),
    narr(
      { right: 2, y: 8, maxW: 28 },
      'One sunrise, a wax-sealed envelope—and a ticket home—arrived at her door.',
      'وفي صباحٍ مشرق، وصلت رسالةٌ مختومة وتذكرة عودة إلى بابها.',
    ),
  ],
  '/stories/lantern-alley/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'At twilight one year later, Jiyeon stepped onto the quiet hometown train platform clutching his sealed letter.',
      'وعند غسق عامٍ كامل، خطت جيون على رصيف محطة القطار قابضةً على رسالته المختومة.',
    ),
    speech(
      { x: 2, y: 24, maxW: 36, tail: 'top-right' },
      'Quarter to eight already… please still be lit when I reach the bridge!',
      'الساعة الثامنة إلا ربعاً… أرجو أن يكون الفانوس مضاءً حين أصل إلى الجسر!',
    ),
    narr(
      { x: 2, y: 44, maxW: 34 },
      'Under soft spring rain and early cherry petals, she hurried down the cobblestone hill.',
      'وتحت مطر الربيع الخفيف وبتلات الكرز المبكرة، أسرعت نزولاً فوق التل المرصوف.',
    ),
    speech(
      { right: 2, y: 44, maxW: 36, tail: 'bottom-left' },
      'That warm orange glow ahead… Chodong Alley hasn’t changed a bit.',
      'ذلك الوهج البرتقالي الدافئ أمامي… لم يتغير زقاق الفوانيس قيد أنملة.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Wait—that silhouette beneath the bridge lantern… Seojun?!',
      'مهلاً… ذلك الظل الواقف تحت فانوس الجسر… أهذا سيوجون؟!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'At eight sharp, the red bridge lantern shone across the wet stones—just as he had promised.',
      'وعند الثامنة تماماً أضاء الفانوس الأحمر فوق الحجارة المبللة… تماماً كما وعدها.',
    ),
  ],
  '/stories/lantern-alley/images/03.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'A whole year later, the lanterns along the quiet twilight bridge flickered on at eight sharp.',
      'بعد عامٍ كامل، أضاءت فوانيس الجسر الهادئ كلها عند الثامنة تماماً.',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 44, tail: 'top-right' },
      '“If the bridge lantern is lit at eight, I’m still waiting with your umbrella.”',
      '«إن أضاء فانوس الجسر عند الثامنة… فأنا ما زلت أنتظركِ بمظلتكِ».',
    ),
    speech(
      { right: 3, y: 63, maxW: 42, tail: 'top-left' },
      'Welcome home, Jiyeon. Right on time.',
      'أهلاً بعودتكِ يا جيون. وصلتِ في الموعد تماماً.',
    ),
  ],

  // ── Chapter 3: The Paper Lantern Road (طريق الفوانيس) ─────────────────────
  '/stories/lantern-alley/images/06.webp': [
    speech(
      { x: 3, y: 2, maxW: 34, tail: 'bottom-right' },
      'Jiyeon!! Don’t slip on the wet stones—I’ve got you!',
      'جيون!! احذري الانزلاق على الحجارة المبللة… أنا قادم إليكِ!',
    ),
    speech(
      { right: 3, y: 47, maxW: 36, tail: 'bottom-left' },
      'You actually waited under this lantern every single night?!',
      'هل انتظرتني حقاً تحت هذا الفانوس في كل ليلة؟!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 42 },
      'Cold evening rain, warm tangled fingers—and a year of distance gone in one heartbeat.',
      'مطرُ مساءٍ بارد، وأصابع دافئة متشابكة… وعامٌ من الغياب تلاشى في لحظة.',
    ),
  ],
  '/stories/lantern-alley/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'The next bright spring morning, both of them dressed the wooden eaves with freshly painted blossom lanterns.',
      'وفي صباح الربيع التالي، زيّنا معاً سقف العربة الخشبي بفوانيس مرسومة بأزهار الكرز.',
    ),
    speech(
      { right: 2, y: 50, maxW: 40, tail: 'top-right' },
      'Careful on that stool, chef—if you drop my hand-painted lantern, you owe me double broth!',
      'احذر فوق المقعد أيها الطاهي… إن أسقطت فانوسي المرسوم فستدين لي بطبقين!',
    ),
    speech(
      { x: 2, y: 50, maxW: 40, tail: 'top-right' },
      'Deal—and look, your cherry branches look brighter than every lamp in the alley!',
      'اتفقنا… وانظري، أزهاركِ المرسومة أبهى من كل مصابيح الزقاق!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Every petal I pressed while I was away finally has its true place right here.',
      'كل بتلةٍ حفظتها في غربتي وجدت أخيراً مكانها الحقيقي هنا.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Cheers to warm broth, spring rain, and never counting seasons apart again.',
      'نخب الحساء الدافئ ومطر الربيع… وألّا نعدّ فصول الغياب مجدداً أبداً.',
    ),
  ],
  '/stories/lantern-alley/images/05.webp': [
    narr(
      { x: 3, y: 44, maxW: 40 },
      'Spring returned softly to Chodong Alley—and the rain felt warm for once.',
      'عاد الربيع بهدوء إلى زقاق الفوانيس… ولأول مرّة بدا المطر دافئاً.',
    ),
    speech(
      { x: 48, y: 44, maxW: 44, tail: 'top-left' },
      'The white and blue ones, please—she likes flowers that match the twilight.',
      'الأزهار البيضاء والزرقاء من فضلكِ… فهي تحب الألوان الشبيهة بالغسق.',
    ),
    speech(
      { x: 3, y: 55, maxW: 36, tail: 'bottom-right' },
      'Wait… you remembered my favorite flowers?',
      'مهلاً… هل تذكرت أزهاري المفضلة؟',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'By the river, the lanterns flickered on—for two people who finally came home.',
      'وعند النهر، أضاءت الفوانيس… لاثنين عادا أخيراً إلى وطنهما.',
    ),
  ],
  '/stories/lantern-alley/images/09.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Under blooming cherry trees and paper lanterns, Chodong Alley glowed like gold after the rain.',
      'تحت أشجار الكرز المزهرة والفوانيس الورقية، تألّق الزقاق كالذهب بعد المطر.',
    ),
    speech(
      { right: 3, y: 50, maxW: 34, tail: 'top-left' },
      'Same umbrella, same lane… and this time, neither of us is leaving.',
      'المظلة ذاتها والطريق ذاته… وهذه المرّة لن يرحل أحدنا.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Inside the warm stall waited two matching mugs—and twilight flowers that never had to wait alone again.',
      'وداخل العربة الدافئة استقرّ كوبان متماثلان… وأزهار غسقٍ لن تنتظر وحيدةً بعد اليوم.',
    ),
  ],
  '/stories/lantern-alley/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'In full cherry-blossom spring, hundreds of paper lanterns lit the bridge like liquid gold.',
      'في ذروة ربيع الكرز، أضاءت مئات الفوانيس الجسر كالذهب المذاب فوق النهر.',
    ),
    speech(
      { x: 40, y: 2, maxW: 36, tail: 'bottom-left' },
      'You kept your promise—watching the petals drift from this bridge together.',
      'لقد وفيتَ بوعدك… نشاهد البتلات تطفو من فوق هذا الجسر معاً.',
    ),
    speech(
      { x: 40, y: 31, maxW: 28, tail: 'bottom-left' },
      'Every raindrop here led me back to your hand.',
      'كل قطرة مطرٍ في هذا الزقاق قادتني إلى يدكِ.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 34, tail: 'top-right' },
      'Then let’s keep the lanterns glowing for every spring to come.',
      'فلنُبقِ الفوانيس مضيئةً لكل ربيعٍ قادم إذن.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 28 },
      'On the cedar sill rested clear umbrella, blossom diary, and red lantern.',
      'وعلى النافذة استقرت المظلة ودفتر الزهور والفانوس الأحمر.',
    ),
  ],

  // ── Chapter 4: The Summer Lantern Festival (مهرجان فوانيس الصيف) ──────────
  '/stories/lantern-alley/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'By midsummer twilight, lush willow fronds framed Chodong Canal as Jiyeon painted fireflies onto their grand festival lantern.',
      'ومع غسق منتصف الصيف، تزيّنت قناة زقاق الفوانيس بالصفصاف بينما رسمت جيون اليراعات فوق فانوس المهرجان.',
    ),
    speech(
      { x: 16, y: 22, maxW: 34, tail: 'bottom-right' },
      'One steaming bowl for the artist—those golden fireflies already look ready to fly!',
      'طبقٌ ساخن للرسامة… تبدو هذه اليراعات الذهبية كأنها توشك على التحليق بالفعل!',
    ),
    speech(
      { x: 2, y: 51, maxW: 34, tail: 'bottom-right' },
      'Oh no—the evening breeze caught our red wish ribbon!',
      'يا إلهي… خطف نسيم المساء شريط الأمنيات القرمزي!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 38 },
      'The silk ribbon danced out over the wooden rail toward the shimmering canal.',
      'تراقص الشريط الحريري فوق السور الخشبي متجهاً نحو مياه القناة المتلألئة.',
    ),
    speech(
      { x: 52, y: 51, maxW: 28, tail: 'bottom-right' },
      'Careful, Seojun—you’ll soak your boots!',
      'احذر يا سيوجون… سيبتل حذاؤك بالماء!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-right' },
      'Got it! Not even the summer wind gets to steal our festival wish!',
      'أمسكتُ به! لن ندع حتى ريح الصيف تسرق أمنيتنا الليلة!',
    ),
  ],
  '/stories/lantern-alley/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 28 },
      'At the quiet wooden pier, they lowered their painted firefly lantern onto the dusk water.',
      'وعند الرصيف الخشبي الهادئ، أنزلا معاً فانوس اليراعات المرسوم فوق مياه الغسق.',
    ),
    speech(
      { right: 2, y: 2, maxW: 28, tail: 'bottom-left' },
      'Make a wish, Jiyeon—hundreds of lights are sailing beside ours.',
      'تمنّي أمنيةً يا جيون… مئات الفوانيس تبحر إلى جوار فانوسنا.',
    ),
    narr(
      { x: 2, y: 35, maxW: 36 },
      'Suddenly, golden, rose, and sapphire fireworks blossomed across the indigo sky and mirrored in the canal!',
      'وفجأةً تفتحت ألعابٌ نارية ذهبية ووردية وزرقاء في السماء وانعكست ببهاء فوق القناة!',
    ),
    speech(
      { right: 2, y: 56, maxW: 40, tail: 'top-left' },
      'Look at the water—it’s as if the whole starry sky came down to float through our alley!',
      'انظر إلى الماء… كأن سماء النجوم بأكملها هبطت لتطفو عبر زقاقنا!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 38, tail: 'top-right' },
      'Hold out your wrist—a silver cherry blossom so spring stays with you all year.',
      'مدّي معصمكِ… زهرة كرزٍ فضية ليبقى الربيع معكِ طوال العام.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 34, tail: 'top-left' },
      'Seojun… it’s the loveliest gift I’ve ever received!',
      'سيوجون… هذه أجمل هديةٍ تلقيتها في حياتي!',
    ),
  ],
  '/stories/lantern-alley/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Long after the last firework faded, golden fireflies guided them home down quiet, lantern-lit Chodong Alley.',
      'وبعد انطفاء آخر شرارةٍ في السماء، رافقتهما اليراعات الذهبية عائدين في زقاق الفوانيس الهادئ.',
    ),
    speech(
      { right: 4, y: 24, maxW: 38, tail: 'bottom-left' },
      'Remember when we were just two strangers hiding under one clear umbrella?',
      'أتذكر حين كنا مجرّد غريبين يحتميان تحت مظلةٍ شفافةٍ واحدة؟',
    ),
    speech(
      { x: 4, y: 29, maxW: 36, tail: 'bottom-right' },
      'Best rainstorm of my life—every season since has shone brighter because of you.',
      'كانت أجمل عاصفة مطرٍ في حياتي… فكل فصلٍ منذ ذلك اليوم أشرق بكِ.',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 34, tail: 'top-right' },
      'Shall I put the kettle on when we reach the stall?',
      'أأضع إبريق الشاي على النار فور وصولنا إلى العربة؟',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'On the warm cedar sill gleamed two steaming mugs, a folded umbrella, a firework sketchbook, and a silver blossom charm.',
      'وعلى العتبة الخشبية الدافئة تجمّع كوبان ساخنان ومظلةٌ ودفتر رسمٍ للألعاب النارية وتعليقة زهرةٍ فضية.',
    ),
  ],
};
