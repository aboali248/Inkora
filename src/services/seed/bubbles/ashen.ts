import { narr, speech, type StoryBubble } from './types';

/** Complete 3-chapter continuous script for The Ashen Crown (11 unified pages). */
export const ASHEN_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Return of the Exile (عودة المنفي) ──────────────────────────
  '/stories/ashen-crown/images/01.webp': [
    narr(
      { x: 28, y: 2, maxW: 44 },
      'Three winters after the siege, the capital still smoked behind its torn lion banners.',
      'بعد ثلاثة شتاءاتٍ من الحصار، ما زال الدخان يتصاعد من العاصمة خلف رايات الأسد الممزقة.',
    ),
    narr(
      { x: 3, y: 59, maxW: 44 },
      'They said the Ashen Crown burns any false heir to cinder. In Kaelen’s hands, it only glowed.',
      'قيل إن التاج الرمادي يحرق كل وريثٍ زائف… غير أنه في يدي كايلن توهّج بسلام.',
    ),
    speech(
      { right: 3, y: 60, maxW: 36, tail: 'top-left' },
      'The exile has returned… and the crown answered him.',
      'لقد عاد الأمير المنفي… واستجاب له التاج!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 44 },
      'Through a silent sea of survivors, the prince walked straight back to the throne.',
      'وسط بحرٍ صامت من الناجين، سار الأمير بثباتٍ نحو العرش.',
    ),
  ],
  '/stories/ashen-crown/images/02.webp': [
    narr(
      { x: 3, y: 2, maxW: 42 },
      'The high court knelt beneath a shattered roof—and not a single lord knelt honestly.',
      'ركع البلاط الملكي تحت السقف المهدم… ولم يكن بينهم سيدٌ واحد صادق.',
    ),
    speech(
      { x: 3, y: 35, maxW: 42, tail: 'bottom-right' },
      'Long live the king… may your reign be short enough to suit the council.',
      'يحيا الملك… وعسى أن يكون حكمك قصيراً كما يشتهي المجلس.',
    ),
    speech(
      { right: 3, y: 59, maxW: 42, tail: 'top-left' },
      'Drop the steel, Chancellor. The crown sees every blade hidden in this hall.',
      'ألقِ خنجرك أيها المستشار. فالتاج يرى كل نصلٍ مخبأٍ في هذه القاعة.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'He left them to their broken marble—a king is worthless if his people starve outside.',
      'تركهم لرخامهم المحطّم ومضى… فلا قيمة لملكٍ يجوع شعبه خارج أسواره.',
    ),
  ],
  '/stories/ashen-crown/images/03.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'While the lords plotted, the last bakery on the lower wall burned through its final sack of flour.',
      'وبينما كان السادة يتآمرون، كان آخر مخبزٍ عند السور السفلي يخبز آخر كيس دقيق.',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 50, tail: 'top-right' },
      'Take the warm half, little one. Tell your mother the prince opens the south road at dawn.',
      'خذي النصف الدافئ يا صغيرة، وأخبري أمك أن الأمير سيفتح طريق الجنوب عند الفجر.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 37 },
      'Outside the door, Kaelen left his royal signet—a pledge that no grain wagon would stay locked tonight.',
      'وعند الباب، ترك كايلن خاتم الأسد الملكي عهداً ألا يبقى مخزن قمحٍ موصداً الليلة.',
    ),
  ],
  '/stories/ashen-crown/images/06.webp': [
    narr(
      { x: 3, y: 2, maxW: 38 },
      'The council answered with knives—four masked killers dropping from the cathedral arches.',
      'ردّ المجلس بالخناجر… إذ هبط أربعة قتلةٍ ملثمين من أقواس الكاتدرائية.',
    ),
    speech(
      { x: 3, y: 63, maxW: 34, tail: 'top-right' },
      'Tell the Chancellor his blades are duller than his lies!',
      'أخبروا المستشار أن نصوله أضعف من أكاذيبه!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 44, tail: 'top-left' },
      'Stand with the King! The Old Guard still remembers the true Lion Banner!',
      'قفوا مع الملك! ما زال الحرس القديم يذكر راية الأسد الحقيقية!',
    ),
  ],

  // ── Chapter 2: The Exodus of Ash (مسيرة الرماد) ───────────────────────────
  '/stories/ashen-crown/images/07.webp': [
    speech(
      { x: 2, y: 2, maxW: 28, tail: 'bottom-left' },
      'Heave the winch! Break the council chains—open the South Gate!',
      'شدّوا الرافعة! حطّموا سلاسل المجلس وافتحوا البوابة الجنوبية!',
    ),
    speech(
      { x: 35, bottom: 2, maxW: 30, tail: 'top-left' },
      'Follow the torch! Nobody dies inside these burning walls tonight!',
      'اتبعوا الشعلة! لن يموت أحدٌ داخل هذه الأسوار المحترقة الليلة!',
    ),
    narr(
      { right: 2, y: 2, maxW: 28 },
      'By the hundreds, families poured through the arch into the snow.',
      'وبالمئات، تدفّقت العائلات عبر البوابة نحو طريق الثلج.',
    ),
  ],
  '/stories/ashen-crown/images/04.webp': [
    speech(
      { x: 30, y: 4, maxW: 36, tail: 'bottom-left' },
      'Leave the stone to the fire! The kingdom is whoever still breathes!',
      'اتركوا الحجارة للنار! فالمملكة هي كل إنسانٍ ما زال يتنفس!',
    ),
    narr(
      { right: 3, bottom: 4, maxW: 38 },
      'Ten thousand followed his cloak out of the ash—toward the frozen northern pass.',
      'تبع عشرة آلافٍ عباءته خارج الرماد نحو الممر الجليدي الشمالي.',
    ),
  ],
  '/stories/ashen-crown/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Behind them thundered the Chancellor’s heavy horse—spears lowered into the snowy gorge.',
      'وخلفهم اندفع فرسان المستشار المدرّعون برماحهم داخل الممر الجليدي.',
    ),
    speech(
      { x: 2, y: 52, maxW: 44, tail: 'bottom-left' },
      'Hold my shoulder, grandfather—just over the ridge, the harbor’s waiting!',
      'استند إلى كتفي يا جدي… خلف هذه القمة ينتظرنا الميناء!',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 44, tail: 'top-left' },
      'I see your torch, Kaelen! Let the ancient phoenix answer the call!',
      'أرى شعلتك يا كايلن! لتلبِّ عنقاء الملوك النداء الآن!',
    ),
  ],
  '/stories/ashen-crown/images/00.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'Ahead at the frozen ridge, Kaelen’s sworn sentinel Rina waited for his signal.',
      'وأمامهم عند القمة المتجمدة، كانت رينا حارسة العهد تنتظر إشارته.',
    ),
    speech(
      { x: 57, y: 30, maxW: 40, tail: 'bottom-right' },
      'You kept them alive, Your Majesty… Now I keep my half of the old oath.',
      'حفظت أرواحهم يا مولاي… والآن حان دوري لأفي بنصفي من القسم القديم.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'The talisman flared—and the guardian phoenix of the first kings shattered the ice to clear their road.',
      'توهّج الطلسم… فحطّمت عنقاء الملوك الأوائل الجليد لتفتح لهم الطريق.',
    ),
  ],

  // ── Chapter 3: A Crown Across the Water (تاجٌ على الضفة الأخرى) ────────────
  '/stories/ashen-crown/images/09.webp': [
    speech(
      { x: 2, y: 23, maxW: 30, tail: 'top-left' },
      'Stop him! If he drops that bridge, the crown is lost forever!',
      'أوقفوه! إن أسقط ذلك الجسر ضاع التاج إلى الأبد!',
    ),
    speech(
      { right: 3, y: 2, maxW: 40, tail: 'bottom-left' },
      'Keep your dead marble, Chancellor—my people are already across!',
      'احتفظ برخامك الميت أيها المستشار… فقد عبر شعبي إلى الضفة الأخرى!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'One blazing stroke severed the iron anchor chain, dropping the old capital into a wall of flame.',
      'شطرت ضربةٌ مشتعلة السلسلة الحديدية، ففصلت العاصمة القديمة بجدارٍ من اللهب.',
    ),
  ],
  '/stories/ashen-crown/images/05.webp': [
    narr(
      { x: 27, y: 2, maxW: 46 },
      'At the last bridge out of the capital, Kaelen stood alone between the fire and his people.',
      'فوق آخر جسرٍ يخرج من العاصمة، وقف كايلن وحده بين النار وشعبه.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 21, tail: 'top-left' },
      'The lords won’t forgive a burned bridge.',
      'لن يغفر السادة إحراق الجسر.',
    ),
    speech(
      { x: 27, bottom: 2, maxW: 46, tail: 'top-left' },
      'Good. Let the old throne turn to ash—we’re building a new crown across the water.',
      'حسناً. فليتحول العرش القديم إلى رماد… سنبني مملكةً جديدة على الضفة الأخرى.',
    ),
    narr(
      { right: 2, y: 48, maxW: 21 },
      'For once, they knelt by choice.',
      'ولأول مرّة ركعوا بإرادتهم.',
    ),
  ],
  '/stories/ashen-crown/images/10.webp': [
    narr(
      { x: 3, y: 2, maxW: 42 },
      'Golden dawn broke over calm fjord waters as the last refugee sails touched green shore.',
      'بزغ الفجر الذهبي فوق المياه الهادئة حين بلغت آخر سفن الناجين الشاطئ الأخضر.',
    ),
    narr(
      { right: 3, y: 51, maxW: 38 },
      'Beside a sprouting oak, the Ashen Crown finally cooled—its curse ended.',
      'بجانب شجرةٍ فتية، برد التاج الرمادي أخيراً… وانتهت لعنته.',
    ),
    speech(
      { right: 3, y: 65, maxW: 42, tail: 'bottom-left' },
      'No palaces of ash this time, Rina… just roofs, bread, and a sky nobody owns.',
      'لا قصور من رماد هذه المرّة يا رينا… فقط بيوتٌ وخبز وسماءٌ حرة للجميع.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Beneath new sun-and-ash banners, ten thousand survivors cheered the first morning of their free kingdom.',
      'وتحت رايات الشمس الجديدة، هتف عشرة آلاف ناجٍ لأول صباحٍ في مملكتهم الحرة.',
    ),
  ],

  // ── Chapter 4: The Harbor of Sun and Ash (ميناء الشمس والرماد) ────────────
  '/stories/ashen-crown/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'One spring after building the free fjord harbor, five iron warships under tattered purple council sails broke through the sea-fog.',
      'وبعد ربيعٍ واحد من بناء الميناء الحر، انشقت غيوم الضباب عن خمس سفنٍ حربية حديدية ترفع رايات المجلس الأرجوانية الممزقة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'The old Chancellor’s surviving lords tracked us across the strait… they brought heavy iron hulls!',
      'لقد تتبّعنا سادة المجلس الباقون عبر المضيق… وجاؤوا بسفنهم الحديدية الثقيلة!',
    ),
    speech(
      { x: 2, y: 55, maxW: 46, tail: 'top-right' },
      'Get the fishing boats and children up to the stone ridge, Rina! Nobody panics on my dock!',
      'أخرجوا القوارب والأطفال إلى المرتفع الصخري يا رينا! لا ذعر على رصيف مينائنا!',
    ),
    narr(
      { right: 2, y: 35, maxW: 38 },
      'Up on the mossy cliff beside the young oak, one amber ember rekindled along the rim of the Ashen Crown.',
      'وفوق الصخرة المكسوة بالطحالب بجوار شجرة البلوط الفتية، اشتعلت جمرةٌ كهرمانية واحدة على حافة التاج الرمادي.',
    ),
    speech(
      { x: 2, y: 68, maxW: 36, tail: 'bottom-right' },
      'They think we’re still terrified exiles hiding in the snow.',
      'يظنون أننا ما زلنا منفيين مذعورين نختبئ في الثلج.',
    ),
    speech(
      { right: 2, y: 68, maxW: 34, tail: 'bottom-left' },
      'Then let’s walk down to the shore and remind them who built this harbor.',
      'إذن فلننزل إلى الشاطئ ونذكّرهم بمن بنى هذا الميناء.',
    ),
  ],
  '/stories/ashen-crown/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'An ironclad council herald rowed ashore and threw a black-sealed decree onto the wet pebbles at Kaelen’s boots.',
      'جدّف رسول المجلس المدرّع نحو الشاطئ وألقى مرسوماً مختوماً بالشمع الأسود عند قدمي كايلن.',
    ),
    speech(
      { x: 42, y: 2, maxW: 38, tail: 'bottom-right' },
      'Surrender the Ashen Crown and your harbor roofs before dusk—or our fleet burns every plank to cinder!',
      'سلّم التاج الرمادي ومنازل مينائك قبل الغسق… وإلا أحرق أسطولنا كل لوحٍ خشبي هنا إلى رماد!',
    ),
    speech(
      { x: 2, y: 56, maxW: 42, tail: 'top-right' },
      'You speak to a free town, not slaves of a burned palace! Look behind me before you threaten us!',
      'إنك تخاطب مدينةً حرة، لا عبيد قصرٍ محترق! انظر خلفي قبل أن تهدّدنا!',
    ),
    speech(
      { right: 2, y: 56, maxW: 44, tail: 'top-left' },
      'Bakers, sailors, and Old Guard alike—we raise the Sun Banner! We will never kneel to the council again!',
      'خبازون وبحارة وحرس قديم… نرفع جميعاً راية الشمس! لن نركع للمجلس بعد اليوم أبداً!',
    ),
    narr(
      { right: 2, y: 69, maxW: 40 },
      'Furious at their defiance, the herald leaped back into his skiff and lifted a burning crimson flare toward the flagship.',
      'غضب الرسول من تحدّيهم، فوثب عائداً إلى قاربه ورفع شعلةً قرمزية نحو سفينة القيادة.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Sound the iron horns!! Loose fire arrows on the wooden docks!',
      'أطلقوا أبواق الحرب!! أمطروا الأرصفة الخشبية بسهام النار!',
    ),
  ],
  '/stories/ashen-crown/images/13.webp': [
    narr(
      { x: 6, y: 2, maxW: 38 },
      'A hundred flaming pitch arrows arched across the stormy dusk sky straight toward the harbor’s wooden piers.',
      'انطلقت مئة سهمٍ مشتعل في سماء الغسق العاصفة مباشرةً نحو أرصفة الميناء الخشبية.',
    ),
    speech(
      { right: 6, y: 2, maxW: 36, tail: 'bottom-left' },
      'Hold the breakwater, Rina! Not one spark touches our roofs tonight!',
      'اثبتي فوق حاجز الأمواج يا رينا! لن تمسّ شرارةٌ واحدة أسقف بيوتنا الليلة!',
    ),
    speech(
      { x: 2, y: 58, maxW: 40, tail: 'top-right' },
      'Answer the free kingdom, Phoenix of the First Kings—sweep their fire out of the sky!',
      'لبّي نداء المملكة الحرة يا عنقاء الملوك الأوائل… بدّدي نارهم في عرض السماء!',
    ),
    narr(
      { right: 2, y: 59, maxW: 40 },
      'Wings of radiant golden flame unfurled above the breakwater, turning every hostile arrow into drifting stardust.',
      'فُردت أجنحة اللهب الذهبي فوق حاجز الأمواج، فتحوّل كل سهمٍ معادٍ إلى شراراتٍ بريئة متلاشية.',
    ),
    narr(
      { x: 6, bottom: 2, maxW: 42 },
      'Guided by Kaelen’s restraint, the golden flame shattered only the flagship’s iron ram above the waves.',
      'وبحكمة كايلن، لم تضرب الشعلة الذهبية سوى مقدمة السفينة الحديدية فحطّمتها فوق الأمواج.',
    ),
    speech(
      { right: 6, bottom: 2, maxW: 38, tail: 'top-left' },
      'He spared our hull… he spared every sailor on deck! Drop the purple banners!!',
      'لقد أبقى على سفينتنا… وأبقى على أرواح كل البحارة! أنزلوا الرايات الأرجوانية!!',
    ),
  ],
  '/stories/ashen-crown/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Golden dawn broke over a calm fjord as the council ships raised white peace cloths and rowed quietly to the welcoming docks.',
      'بزغ فجرٌ ذهبي فوق مضيقٍ هادئ حين رفعت السفن رايات السلام البيضاء وجدّف بحارتها نحو الأرصفة المرحّبة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Even the council’s own sailors were tired of starving for dead lords—they came for bread and peace.',
      'حتى بحارة المجلس أنفسهم سئموا الجوع لأجل سادةٍ ظالمين… لقد جاؤوا بحثاً عن الخبز والسلام.',
    ),
    narr(
      { x: 2, y: 38, maxW: 40 },
      'Beside the thriving green oak sapling, the Ashen Crown slept cool and quiet once more—its duty fulfilled.',
      'وإلى جوار شجرة البلوط اليانعة، هدأ التاج الرمادي بارداً ساكناً من جديد بعد أن أدّى واجبه.',
    ),
    speech(
      { x: 2, y: 66, maxW: 36, tail: 'bottom-right' },
      'You won a battle without taking a single life, Kaelen… the old kings could never have imagined that.',
      'انتصرت في معركةٍ من دون أن تزهق روحاً واحدة يا كايلن… ما كان الملوك القدامى ليتخيّلوا ذلك أبداً.',
    ),
    speech(
      { right: 2, y: 66, maxW: 36, tail: 'bottom-left' },
      'Because this crown belongs to the people down there, Rina—and a free harbor never falls.',
      'لأن هذا التاج ملكٌ للناس هناك في الأسفل يا رينا… والميناء الحر لا يسقط أبداً.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'Beneath white golden-sun banners, former foes broke warm bread together beside the peaceful sea.',
      'وتحت رايات الشمس البيضاء، تقاسم الأعداء السابقون الخبز الدافئ معاً على ضفة البحر الهادئ.',
    ),
  ],
};
