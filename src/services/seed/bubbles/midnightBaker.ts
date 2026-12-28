import { narr, speech, type StoryBubble } from './types';

/** Expanded 2-chapter script for The Midnight Baker (8 unique pages, 5–6 Fus'ha sentences per page). */
export const MIDNIGHT_BAKER_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Bread of Memories (خبز الذكريات) ───────────────────────────
  '/stories/midnight-baker/images/01.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Rain pattered across the sleeping rooftops as the great tower clock approached midnight.',
      'كان المطر يطرق أسطح البلدة النائمة مع اقتراب عقارب برج الساعة من منتصف الليل.',
    ),
    narr(
      { right: 2, y: 2, maxW: 40 },
      'Only at the twelfth chime did the tiny alley bakery ignite its warm amber lantern.',
      'وحين تدق الساعة الثانية عشرة تماماً، يُضيء المخبز الصغير في آخر الزقاق مصباحه الدافئ.',
    ),
    speech(
      { x: 2, y: 38, maxW: 34, tail: 'bottom-right' },
      'A bakery open at midnight… who on earth bakes in this storm?',
      'مخبزٌ مفتوح في منتصف الليل… من يخبز وسط هذه العاصفة؟',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Three winters since Grandmother passed… I can’t even remember her old lullaby.',
      'ثلاثة أعوامٍ منذ رحيل جدتي… ولم أعد أذكر حتى لحنها القديم.',
    ),
    speech(
      { right: 2, y: 47, maxW: 42, tail: 'bottom-left' },
      'Step in from the rain, young musician—your coat is drenched through.',
      'ادخل من المطر أيها العازف الشاب… فقد تبلّل معطفك تماماً.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Sit by the fire; this honey loaf was baked especially for a lost melody.',
      'اجلس قرب النار؛ فقد خُبز هذا الرغيف بالعسل لأجل لحنٍ ضائع.',
    ),
  ],
  '/stories/midnight-baker/images/02.webp': [
    narr(
      { right: 2, y: 2, maxW: 36 },
      'The moment the warm crust split, shimmering golden steam rose humming into the air.',
      'وما إن شطر الرغيف الساخن، حتى ارتفع بخارٌ ذهبي يهمس بنغمٍ دافئ في الهواء.',
    ),
    speech(
      { right: 2, y: 17, maxW: 32, tail: 'bottom-left' },
      'Wait… why does this smell like her sunlit kitchen?!',
      'مهلاً… لماذا تفوح منه رائحة مطبخها المشرق؟!',
    ),
    speech(
      { x: 2, y: 53, maxW: 34, tail: 'top-right' },
      'Play it gently, Sami—every warm melody knows its way home.',
      'اعزفها بتمهّلٍ يا سامي… فكل لحنٍ دافئ يعرف طريقه إلى البيت.',
    ),
    speech(
      { right: 2, y: 35, maxW: 30, tail: 'bottom-left' },
      'Grandmother… I can hear your voice beside the strings again!',
      'جدتي… أسمع صوتكِ من جديد إلى جوار الأوتار!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 40, tail: 'top-right' },
      'I remember every single note… Thank you, kind baker.',
      'لقد تذكّرت كل نغمةٍ فيها… شكراً لك أيها الخباز الطيب.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Then open your case, my boy—the sleeping street could use a warm song tonight.',
      'افتح صندوق كمانك إذن يا بنيّ… فالحارة النائمة تحتاج الليلة إلى لحنٍ دافئ.',
    ),
  ],
  '/stories/midnight-baker/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Outside the glowing doorstep, Sami’s bow drew a river of golden notes into the starry mist.',
      'وعند عتبة المخبز المضيئة، رسم قوس كمان سامي نهراً من النغم الذهبي في سماء الليل.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-right' },
      'Look out the window—the whole lane is glowing like fireflies!',
      'انظروا من النافذة… الحارة بأكملها تتلألأ كاليراعات المضيئة!',
    ),
    speech(
      { right: 2, y: 29, maxW: 34, tail: 'top-right' },
      'What a tender lullaby… it feels like coming home after winter.',
      'يا له من لحنٍ حنون… كأننا عدنا إلى الديار بعد شتاءٍ طويل.',
    ),
    speech(
      { right: 2, bottom: 16, maxW: 46, tail: 'top-left' },
      'Come back tomorrow night, master baker—I promise to play a song just for you!',
      'سأعود غداً في الموعد ذاته أيها الخباز… وأعدك أن أعزف لحناً لك وحدك!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 50 },
      'At sunrise the oven cooled, and the old baker smiled softly—never guessing how soon he would need that promise.',
      'وعند الفجر برد الفرن، فابتسم الخباز العجوز بهدوء… غير مدركٍ كم سيحتاج قريباً إلى ذلك الوعد.',
    ),
  ],

  // ── Chapter 2: The Night the Oven Went Cold (الليلة التي برد فيها الفرن) ──
  '/stories/midnight-baker/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'The very next midnight, Sami hurried back down the alley—and stopped cold at the dark doorway.',
      'في منتصف الليلة التالية، أسرع سامي عائداً إلى الزقاق… لكنه تجمّد أمام الباب المظلم.',
    ),
    speech(
      { x: 2, y: 55, maxW: 42, tail: 'top-right' },
      'The amber lantern isn’t lit… and there’s no scent of fresh bread anywhere.',
      'المصباح الدافئ مطفأ… ولا أثر لرائحة الخبز الطازج في المكان.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Master baker? Are you alright? The brick hearth is completely cold!',
      'أيها الخباز؟ هل أنت بخير؟ لقد برد الفرن الحجري تماماً!',
    ),
    speech(
      { right: 2, y: 56, maxW: 44, tail: 'top-left' },
      'Forgive me, Sami… I bake memories for everyone else, yet tonight I cannot recall my own.',
      'سامحني يا سامي… أخبز الذكريات للجميع، غير أنني عجزت الليلة عن تذكر ذكراي.',
    ),
    narr(
      { x: 2, y: 68, maxW: 32 },
      'In his flour-dusted palms rested a tarnished locket and one dried rosemary sprig.',
      'وفي كفّيه المكسوّتين بالدقيق استقرّت قلادةٌ عتيقة وغصن إكليل جبلٍ مجفف.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 46, tail: 'top-left' },
      'My wife Clara’s rosemary bread… forty years have faded the taste from my mind.',
      'خبز إكليل الجبل الذي كانت تصنعه زوجتي كلارا… لقد باعدت أربعون عاماً بيني وبين طعمه.',
    ),
  ],
  '/stories/midnight-baker/images/05.webp': [
    speech(
      { x: 2, y: 2, maxW: 38, tail: 'bottom-right' },
      'Not tonight! Roll up your sleeves—let’s wake this old hearth together!',
      'ليس الليلة! ارفع كمّيك أيها الخباز… لنوقظ هذا الفرن العتيق معاً!',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-right' },
      'Wait, my boy—dry oak kindling alone cannot restore a forgotten recipe!',
      'مهلاً يا بنيّ… الحطب وحده لا يستطيع استعادة وصفةٍ منسية!',
    ),
    narr(
      { right: 2, y: 27, maxW: 35 },
      'Sami lifted his violin—sending gentle golden notes drifting across the fresh dough.',
      'رفع سامي كمانه، فانطلقت ألحانٌ ذهبية ناعمة تنساب فوق العجين الطازج.',
    ),
    speech(
      { x: 2, y: 48, maxW: 35, tail: 'top-right' },
      'You gave my melody back with bread… now let my violin carry her warmth back to you.',
      'لقد أعدت إليّ لحني بالخبز… فدع كمانتي تعيد إليك دفء ذكراها الآن.',
    ),
    speech(
      { x: 46, y: 58, maxW: 42, tail: 'bottom-left' },
      'By all the stars… the dough is glowing with music and rising on its own!',
      'يا للنجوم… العجين يتوهّج بالنغم ويرتفع من تلقاء نفسه!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'As golden sparks sank into the flour, the forgotten scent of summer herbs filled the room.',
      'ومع تسرّب الشرار الذهبي إلى الدقيق، ملأت الغرفة رائحة أعشاب الصيف المنسية.',
    ),
  ],
  '/stories/midnight-baker/images/06.webp': [
    narr(
      { right: 2, y: 2, maxW: 38 },
      'Side by side, master and apprentice braided fresh rosemary into the shining dough.',
      'جنباً إلى جنب، ضفر الشيخ والفتى أغصان إكليل الجبل في العجين المتلألئ.',
    ),
    speech(
      { x: 2, y: 2, maxW: 38, tail: 'bottom-right' },
      'Steady on the peel, Sami—straight into the heart of the embers!',
      'أحكم قبضتك على اللوح يا سامي… مباشرةً نحو قلب الجمر المتقد!',
    ),
    speech(
      { right: 2, y: 38, maxW: 42, tail: 'top-left' },
      'Look at that golden crust—I think the whole neighborhood can smell it already!',
      'انظر إلى تلك القشرة الذهبية… أظن أن الحي بأكمله يشتمّ عبيرها الآن!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 44 },
      'Inside the stone hearth, the braided loaf bloomed with radiant honey-gold steam.',
      'وداخل الفرن الحجري، انتفخ الرغيف المضفر ببخارٍ ذهبي يفيض بالدفء.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Clara… there you are, laughing in the meadow just like the morning we met.',
      'كلارا… ها أنتِ تضحكين في المرج تماماً كما في صباح لقائنا الأول.',
    ),
  ],
  '/stories/midnight-baker/images/07.webp': [
    speech(
      { x: 2, y: 2, maxW: 28, tail: 'bottom-left' },
      'Forty years of silence… and her laughter sounds clearer than ever.',
      'أربعون عاماً من الصمت… وضحكتها اليوم أوضح من أي وقتٍ مضى.',
    ),
    narr(
      { x: 2, y: 63, maxW: 28 },
      'Tears of gratitude fell softly beside the brass locket.',
      'تساقطت دموع الامتنان بهدوء إلى جوار القلادة النحاسية.',
    ),
    narr(
      { x: 35, y: 2, maxW: 28 },
      'Outside, golden music and warm aroma drifted down the snowy lane.',
      'وفي الخارج، انساب النغم الذهبي والعبير الدافئ على طول الزقاق المثلج.',
    ),
    speech(
      { x: 35, bottom: 2, maxW: 28, tail: 'top-left' },
      'Follow the golden trail—the midnight bakery is open again!',
      'اتبعوا هذا الخيط الذهبي… لقد فتح مخبز منتصف الليل من جديد!',
    ),
    speech(
      { right: 2, y: 2, maxW: 28, tail: 'bottom-left' },
      'Take a seat everyone—fresh rosemary loaves straight from the fire!',
      'تفضلوا بالجلوس جميعاً… أرغفة إكليل الجبل الساخنة خارجةٌ للتو من الفرن!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 28 },
      'Strangers became neighbors beneath one warm timber roof.',
      'فتآلف الغرباء كجيرانٍ تحت سقفٍ خشبي دافئ واحد.',
    ),
  ],
  '/stories/midnight-baker/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Every night thereafter, when the tower struck twelve, violin light and warm steam rose together to the stars.',
      'ومنذ تلك الليلة، كلما دقت الساعة الثانية عشرة، ارتفع نور الكمان وبخار الخبز معاً نحو النجوم.',
    ),
    speech(
      { x: 4, y: 31, maxW: 36, tail: 'bottom-right' },
      'Fresh travelers arriving from the south road—shall I play the rosemary waltz?',
      'مسافرون جدد يصلون من الطريق الجنوبي… أأعزف لهم لحن إكليل الجبل؟',
    ),
    speech(
      { right: 4, y: 27, maxW: 34, tail: 'bottom-left' },
      'Play loud, partner! No one leaves our lane cold tonight!',
      'اعزف بملء قلبك يا شريكي! لن يغادر أحدٌ حارتنا جائعاً أو وحيداً الليلة!',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 44, tail: 'top-right' },
      'A baker who shares memories and a violinist who keeps them alive—not a bad team!',
      'خبازٌ يهب الذكريات وعازفٌ يبقيها حيّة… لستما فريقاً عادياً أبداً!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'Above the door swung a newly carved oak sign: a violin bow crossed with golden wheat.',
      'وفوق الباب تأرجحت لافتةٌ خشبية جديدة تحمل قوس كمانٍ يتقاطع مع سنابل القمح الذهبية.',
    ),
  ],

  // ── Chapter 3: The Winter Solstice Loaf (رغيف ليلة الشتاء) ────────────────
  '/stories/midnight-baker/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'On Winter Solstice Eve, a fierce blizzard froze the hilltop watermill solid and plunged every hearth into cold.',
      'في ليلة الانقلاب الشتوي، جمّدت عاصفةٌ ثلجية قاسية طاحونة التل وأطفأت مواقد البلدة كلها.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'The mill wheel hasn’t turned since noon… how will our families stay warm tonight?',
      'لم تدُر عجلة الطاحونة منذ الظهيرة… كيف ستتدفأ عائلاتنا هذه الليلة؟',
    ),
    speech(
      { x: 2, y: 40, maxW: 40, tail: 'top-right' },
      'Only one warm lantern still glows at the end of the lane—let’s try the Midnight Bakery!',
      'ثمة مصباحٌ دافئ واحد ما زال يضيء آخر الزقاق… لنتّجه إلى مخبز منتصف الليل!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Please, master baker… the snow trapped the supply wagons and our hearth has nothing left.',
      'أرجوك أيها الخباز… لقد حاصر الثلج عربات المؤن ولم يبقَ في بيتنا طعامٌ دافئ.',
    ),
    narr(
      { x: 52, y: 51, maxW: 34 },
      'Only one last half-sack of flour remained—until Sami lifted a glowing jar of summer rosemary.',
      'لم يبقَ سوى نصف كيسٍ أخير من الدقيق… حتى رفع سامي قارورة إكليل جبلٍ تتوهّج بالدفء.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'We’ve got enough flour for one giant Solstice loaf—and my violin has plenty of summer songs left!',
      'لدينا دقيقٌ يكفي لرغيف شتاءٍ عظيم واحد… وفي كمانتي ما يكفي من ألحان الصيف للبلدة كلها!',
    ),
  ],
  '/stories/midnight-baker/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'As neighbors gathered inside from the frost, Sami’s bow wove glowing golden ribbons straight into the rising dough.',
      'وبينما تجمّع الجيران داخل المخبز الدافئ، نسج قوس كمان سامي شرائط ذهبية تنساب مباشرةً في العجين.',
    ),
    speech(
      { x: 2, y: 55, maxW: 44, tail: 'top-right' },
      'Look how fast it grows! Every sweet note makes the Solstice loaf double in size!',
      'انظروا كيف يتضاعف حجمه! كل نغمةٍ عذبة تجعل رغيف الشتاء يرتفع ويتوهّج أكثر!',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Into the hottest heart of the brick hearth—bake bright enough to warm the whole valley!',
      'إلى أدفأ موضعٍ في قلب الفرن الحجري… انضج بنورٍ يدفئ الوادي بأكمله!',
    ),
    narr(
      { x: 52, y: 36, maxW: 34 },
      'Up from the snowy chimney swirled golden cinnamon-and-rosemary steam beneath the winter stars.',
      'وارتفع من المدخنة المثلجة بخارٌ ذهبي بعبير القرفة وإكليل الجبل نحو نجوم الشتاء.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Everyone takes a hand on the next batch—there’ll be warm bread for every child in town!',
      'ليساهم الجميع في الدفعة التالية… سيكون هناك خبزٌ ساخن لكل طفلٍ في البلدة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Look through the frosted window, Mama! The whole bakery is shining like the morning sun!',
      'انظري عبر النافذة يا أمي! المخبز بأكمله يتلألأ كشمس الصباح!',
    ),
  ],
  '/stories/midnight-baker/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'When the iron hearth swung wide, radiant golden steam burst out carrying a shower of warm star-sparks!',
      'وحين فُتح باب الفرن الحديدي، اندفع بخارٌ ذهبي باهر ينثر شراراً دافئاً كالنجوم!',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'Hurry outside, Sami—carry this warmth down every frozen street!',
      'أسرع إلى الخارج يا سامي… احمل هذا الدفء إلى كل زقاقٍ متجمد!',
    ),
    narr(
      { right: 2, y: 28, maxW: 34 },
      'Ribbons of luminous melody swept across the sleeping rooftops, lighting every icy street lamp!',
      'فانطلقت شرائط اللحن المضيء فوق الأسطح لتشعل كل مصباحٍ متجمد في الشوارع!',
    ),
    speech(
      { x: 2, y: 60, maxW: 38, tail: 'top-right' },
      'Wake up, winter town! Follow the golden music—the Midnight Bakery is serving a feast!',
      'استيقظي أيتها البلدة الشتوية! اتبعوا النغم الذهبي… مخبز منتصف الليل أعدّ لكم وليمةً دافئة!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Look at the clocktower—even the icicles are melting in that warm golden breeze!',
      'انظروا إلى برج الساعة… حتى الجليد يذوب أمام هذا النسيم الذهبي الدافئ!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Lantern after lantern stepped onto the snow as the whole town answered the call.',
      'فخرجت العائلات بفوانيسها واحدةً تلو الأخرى لتلبّي نداء النور.',
    ),
  ],
  '/stories/midnight-baker/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Beneath glowing string lanterns and gentle snowfall, the snowy lane turned into the warmest table in the kingdom.',
      'وتحت الفوانيس المعلّقة والثلج الهادئ، تحوّل الزقاق المثلج إلى أدفأ مائدةٍ في البلدة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Plenty of golden Solstice slices for everyone—no empty baskets tonight!',
      'شرائح الخبز الذهبي تكفي الجميع… لن يبقى أي بيتٍ بارداً هذه الليلة!',
    ),
    speech(
      { x: 2, y: 54, maxW: 40, tail: 'top-right' },
      'It tastes like summer meadows and roasted honey—best Winter Solstice we’ve ever known!',
      'طعمه كأنه مروج الصيف والعسل الدافئ… أجمل ليلة شتاءٍ عرفناها على الإطلاق!',
    ),
    speech(
      { x: 7, bottom: 2, maxW: 40, tail: 'top-left' },
      'Here you are, little one—extra rosemary and honey right off the warm stones.',
      'تفضّلي يا صغيرتي… رغيفٌ إضافي بالعسل وإكليل الجبل خارجٌ للتو من الفرن.',
    ),
    speech(
      { right: 2, y: 67, maxW: 42, tail: 'bottom-left' },
      'Hold the bow gently like this—listen closely and you’ll hear the hearth sing along!',
      'أمسكي القوس برفق هكذا… وأنصتي جيداً لتسمعي النار تغني مع الأوتار!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'By the crackling fire, young sparks of music passed into brand-new hands.',
      'وعند الموقد المتوهّج، انتقلت شرارة النغم إلى أيادٍ صغيرة جديدة.',
    ),
  ],
  '/stories/midnight-baker/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'When the blizzard finally cleared, every window across the snowy hillside glowed peacefully beneath the stars.',
      'وحين انقشعت العاصفة أخيراً، تلألأت نوافذ البلدة كلها بسلامٍ ودفءٍ تحت سماء النجوم.',
    ),
    speech(
      { right: 3, y: 11, maxW: 36, tail: 'bottom-right' },
      'Not one hearth went dark tonight, Sami—Clara would have loved that melody.',
      'لم ينطفئ موقدٌ واحد الليلة يا سامي… كانت كلارا ستحبّ ذلك اللحن كثيراً.',
    ),
    speech(
      { x: 2, y: 40, maxW: 34, tail: 'bottom-right' },
      'And tomorrow night we bake again—until spring reaches every hill!',
      'وغداً نخبز معاً من جديد… حتى يصل الربيع إلى كل تلال البلدة!',
    ),
    speech(
      { right: 3, y: 30, maxW: 36, tail: 'bottom-right' },
      'As long as one oven burns and one string sings, no winter is too long.',
      'ما دام فرنٌ واحد يتقد ووترٌ واحد يغني، فلن يطول أي شتاءٍ أبداً.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'Inside on the oak table rested warm braided bread, a wooden violin, Clara’s locket, and fresh green rosemary.',
      'وداخل المخبز استقر على الطاولة الخشبية رغيفٌ ساخن وكمانٌ وقلادة كلارا وغصن إكليل جبلٍ أخضر.',
    ),
  ],

  // ── Chapter 4: The Spring Harvest Loaf (رغيف موسم الربيع) ─────────────────
  '/stories/midnight-baker/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'When the first spring thaw arrived, a fallen oak trunk jammed the hilltop waterwheel—leaving every village sack empty.',
      'مع أول ذوبانٍ لثلوج الربيع، سقط جذع بلوطٍ ضخم فعطّل طاحونة التل وأفرغ أكياس القرية كلها.',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'Not a spoonful of fresh flour left… how can we celebrate Spring Harvest Eve?',
      'لم يبقَ لدينا دقيقٌ طازج… كيف نحتفل بليلة حصاد الربيع؟',
    ),
    speech(
      { x: 2, y: 36, maxW: 24, tail: 'bottom-right' },
      'I picked wild chamomile and brought honey for the harvest loaf!',
      'قطفتُ أزهار البابونج البرّي وأحضرتُ العسل لرغيف الربيع!',
    ),
    speech(
      { right: 2, y: 56, maxW: 36, tail: 'top-left' },
      'Grab the lanterns and coiled ropes, Sami—if the mill is stuck, we free it tonight!',
      'أحضر الفوانيس والحبال يا سامي… إن كانت الطاحونة عالقةً فسنحررها هذه الليلة!',
    ),
    narr(
      { x: 2, y: 67, maxW: 40 },
      'Up by the icy brook, the old miller strained alone against the heavy mossy trunk.',
      'وعند الجدول الجبلي، كان الطحان العجوز يشدّ الجذع الثقيل وحيداً بلا جدوى.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 40, tail: 'top-right' },
      'Too heavy for one pair of hands… unless the whole lane lends a shoulder!',
      'أثقل من أن يحرّكه رجلٌ واحد… ما لم تتكاتف أيدي القرية كلها!',
    ),
  ],
  '/stories/midnight-baker/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Beneath a glowing string of golden lanterns, baker, miller, violinist, and neighbors hauled together in rhythm!',
      'وتحت صفٍّ من الفوانيس المضيئة، تكاتف الخباز والطحان وسامي والجيران يشدّون معاً بإيقاعٍ واحد!',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'On three—heave together! One… two… up and clear of the paddles!',
      'عند العدّ إلى ثلاثة… ارفعوا معاً! واحد… اثنان… لقد تحررت العجلة!',
    ),
    narr(
      { x: 2, y: 36, maxW: 30 },
      'With a joyful splash of starlit spray, the wooden waterwheel roared back to life.',
      'وباندفاع الماء المتلألئ تحت النجوم، عادت عجلة الطاحونة تدور بحيويةٍ مبهجة.',
    ),
    speech(
      { right: 2, y: 53, maxW: 36, tail: 'top-right' },
      'Look at that river of golden spring flour—finest grind in twenty years!',
      'انظر إلى شلّال دقيق الربيع الذهبي… أنعم طحنٍ شهدناه منذ عشرين عاماً!',
    ),
    narr(
      { x: 36, y: 67, maxW: 28 },
      'Back at the hearth, Sami’s melody swirled into braided chamomile dough.',
      'وفي المخبز، انساب لحن سامي الذهبي داخل عجين البابونج المضفّر.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Just pinch the golden braid gently like this, little one—listen to it glow!',
      'اضفري العجين الذهبي برفقٍ هكذا يا صغيرتي… وانظري كيف يتوهّج بالنغم!',
    ),
  ],
  '/stories/midnight-baker/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'When the Spring Harvest Loaf left the embers, ribbons of honey-chamomile light drifted right out the open window.',
      'وحين خرج رغيف موسم الربيع من الفرن، تسللت شرائط النور بعبير العسل والبابونج عبر النافذة المفتوحة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Fly across the rooftops, golden breeze—tell every soul that spring has come!',
      'انطلق فوق الأسطح أيها النسيم الذهبي… وبشّر الجميع بقدوم الربيع!',
    ),
    narr(
      { x: 2, y: 35, maxW: 40 },
      'Glowing musical staves curled past the clocktower, coaxing pink blossoms open along the eaves.',
      'التفّت النوتات المضيئة حول برج الساعة، فأيقظت براعم الأزهار الوردية فوق الشرفات.',
    ),
    speech(
      { x: 2, y: 53, maxW: 40, tail: 'top-right' },
      'Smell that sweet chamomile and honey? Follow the music to the Midnight Bakery!',
      'أتشتمّون عبير البابونج والعسل الدافئ؟ اتبعوا اللحن نحو مخبز منتصف الليل!',
    ),
    speech(
      { x: 40, y: 67, maxW: 36, tail: 'bottom-right' },
      'Break the harvest bread together—every neighbor helped turn that mill tonight!',
      'تقاسموا رغيف الحصاد معاً… فكل جارٍ في القرية أسهم في تدوير الطاحونة الليلة!',
    ),
    speech(
      { x: 30, bottom: 1.5, maxW: 38, tail: 'top-right' },
      'Your turn on the strings, young apprentice—play the spring waltz for everyone!',
      'جاء دوركِ على الأوتار يا تلميذتنا الصغيرة… اعزفي لحن الربيع للجميع!',
    ),
  ],
  '/stories/midnight-baker/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Beneath blooming white jasmine and a river of starlit music, master, apprentice, and newest violinist welcomed the spring.',
      'وتحت الياسمين الأبيض المتفتح ونهرٍ من النغم المضيء، استقبل الخباز وسامي وتلميذتهما الصغيرة موسم الربيع.',
    ),
    speech(
      { right: 8, y: 28, maxW: 34, tail: 'bottom-right' },
      'Fresh chamomile loaves on the tray—two violins make the bread rise twice as bright!',
      'أرغفة البابونج الساخنة جاهزة… عزف كمانين يجعل الخبز يرتفع بضياءٍ مضاعف!',
    ),
    speech(
      { x: 24, y: 32, maxW: 34, tail: 'bottom-right' },
      'Steady bow, steady heart—hear how the stars answer our duet?',
      'قوسٌ ثابت وقلبٌ مطمئن… أتسمعين كيف تجيب النجوم على عزفنا الثنائي؟',
    ),
    speech(
      { x: 2, y: 46, maxW: 28, tail: 'bottom-right' },
      'Every note smells like warm honey and spring flowers!',
      'كل نغمةٍ تفوح منها رائحة العسل الدافئ وأزهار الربيع!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 50 },
      'Inside by candlelight rested the braided harvest loaf, wild chamomile, rosemary, Clara’s locket, and a singing violin.',
      'وداخل المخبز على ضوء الشمعة استقر الرغيف المضفّر والبابونج وإكليل الجبل وقلادة كلارا والكمان.',
    ),
  ],
};
