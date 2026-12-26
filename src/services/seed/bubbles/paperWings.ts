import { narr, speech, type StoryBubble } from './types';

/** Complete 4-chapter adventure script for Paper Wings (17 unique pages, 5–6 Fus'ha sentences per page). */
export const PAPER_WINGS_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Across the Storm (عبر العاصفة) ─────────────────────────────
  '/stories/paper-wings/images/01.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'When the autumn gale snapped the canyon bridge, the island lighthouse went completely dark.',
      'حين قطعت عاصفة الخريف الجسر الخشبي، انطفأت منارة الجزيرة تماماً وسط البحر.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 42 },
      'Below the canyon roared thirty-foot waves—leaving no road left on earth.',
      'وتحت الوادي هاجت الأمواج العاتية… ولم يبقَ أي طريقٍ على اليابسة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 46, tail: 'bottom-left' },
      'The keeper’s fever is rising—and no fishing boat can survive these rocks before midnight!',
      'حارس المنارة مريضٌ جداً… ولن ينجو أي قاربٍ بين هذه الصخور قبل منتصف الليل!',
    ),
    speech(
      { right: 2, y: 41, maxW: 42, tail: 'top-left' },
      'If that lighthouse stays dark, every merchant ship off the coast will strike the reef!',
      'إن بقيت المنارة مطفأة، فسترتطم السفن التجارية كلها بالشعاب الصخرية!',
    ),
    speech(
      { right: 2, y: 52, maxW: 44, tail: 'bottom-left' },
      'Relax, everyone—who ever said a courier needed a wooden bridge anyway?',
      'اهدؤوا جميعاً… ومن قال إن ساعية البريد تحتاج أصلاً إلى جسرٍ خشبي؟',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 46, tail: 'top-left' },
      'Strap that medicine tight to my back—my bamboo and paper wings are ready to fly!',
      'اربطوا علبة الدواء بإحكامٍ على ظهري… فأجنحة الخيزران والورق جاهزة للطيران!',
    ),
  ],
  '/stories/paper-wings/images/02.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'Thunder cracked over Windmill Cliff as Kai raced into the teeth of the gale.',
      'دوّى الرعد فوق جرف الطواحين حين انطلقت كاي في مواجهة الريح العاتية.',
    ),
    speech(
      { x: 2, y: 24, maxW: 34, tail: 'top-right' },
      'Six steps left on the plank—full speed, don’t blink!',
      'ست خطواتٍ فقط على الممشى… بأقصى سرعة، لا تترددي!',
    ),
    speech(
      { right: 2, y: 35, maxW: 36, tail: 'bottom-left' },
      'Catch the rising canyon gust—soar, you stubborn bamboo wings!!',
      'التقطي تيار الوادي الصاعد… حلّقي يا أجنحة الخيزران العنيدة!!',
    ),
    narr(
      { x: 2, y: 61, maxW: 36 },
      'White foam snapped beneath her boots as she banked hard between dark waves.',
      'تطاير زبد الموج أسفل حذائها وهي تميل بحدة بين الأمواج السوداء.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Lightning to starboard—only two hundred yards left! Hold on, lighthouse!',
      'برقٌ عن اليمين… لم يبقَ سوى مئتي خطوة! اصمدي أيتها المنارة!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 40 },
      'Against the pitch-black clouds, the stone tower waited silent and cold.',
      'وأمام الغيوم الداكنة، وقف البرج الحجري صامتاً في انتظار النجاة.',
    ),
  ],
  '/stories/paper-wings/images/03.webp': [
    speech(
      { x: 2, y: 2, maxW: 38, tail: 'bottom-right' },
      'Special express delivery from Windmill Cliff, Captain!',
      'توصيلٌ سريع ومباشر من جرف الطواحين أيها الحارس!',
    ),
    speech(
      { x: 2, y: 30, maxW: 46, tail: 'top-right' },
      'Not even a drop of seawater inside—and my wings only lost two ribs!',
      'لم تتسرّب قطرة ماءٍ واحدة إلى العلبة… ولم تفقد أجنحتي سوى ضلعين فقط!',
    ),
    narr(
      { x: 2, y: 48, maxW: 38 },
      'Minutes later, the giant brass Fresnel lens roared back to golden life.',
      'وبعد دقائق، اشتعلت عدسة المنارة النحاسية العملاقة بنورٍ ذهبي باهر.',
    ),
    speech(
      { x: 2, y: 61, maxW: 44, tail: 'bottom-right' },
      'Look at those fishing boats turning clear of the rocks… worth every patch on my wings!',
      'انظر كيف تنجو القوارب بعيداً عن الصخور… الأمر يستحق كل رقعةٍ في جناحي!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 46 },
      'As golden sunset calmed the sea, Kai smiled—unaware that a rival shadow would soon darken the harbor.',
      'ومع هدوء البحر عند الغروب، ابتسمت كاي… غير عالمةٍ بأن ظلاً منافساً سيخيّم قريباً فوق الميناء.',
    ),
  ],

  // ── Chapter 2: The Sky-Harbor Race (سباق ميناء السحاب) ────────────────────
  '/stories/paper-wings/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Three days later, a roaring iron Guild dirigible blotted out the morning sun over Windmill Cliff.',
      'بعد ثلاثة أيام، حجب منطادُ نقابة الحديد الهادر شمس الصباح فوق جرف الطواحين.',
    ),
    narr(
      { right: 2, y: 46, maxW: 44 },
      'Thick black coal smoke rained down on the terrified cliffside harbor.',
      'فتساقط دخان الفحم الأسود الكثيف فوق الميناء الساحلي المذعور.',
    ),
    speech(
      { x: 2, y: 57, maxW: 44, tail: 'bottom-left' },
      'Your quaint village post is finished! Hand over the sky-routes to our steamships—unless that toy glider beats us to Cloud Spire!',
      'انتهى عهد بريد قريتكم البدائي! سلّمونا طرق السماء… إلا إن سبقتنا تلك اللعبة الورقية إلى برج السحاب!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 48, tail: 'top-right' },
      'Beat a three-engine iron dreadnought to the Cloud Spire?! Nobody can fly that far on canvas!',
      'أن نسبق منطاداً حديدياً بثلاثة محركات إلى برج السحاب؟! لا أحد يقدر على ذلك بأجنحة القماش!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Name the hour, Captain! Tomorrow at sunrise, my paper wings will show your tin whale what real wind feels like!',
      'حدّد الموعد أيها القبطان! غداً عند الشروق سترى سفينتك الحديدية معنى الريح الحقيقية!',
    ),
  ],
  '/stories/paper-wings/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'All night inside the cliff windmill, Kai and the healed Lighthouse Keeper rebuilt her wings from storm-silk.',
      'طوال الليل داخل طاحونة الجرف، أعادت كاي وحارس المنارة المتعافي بناء الجناحين بحرير العواصف.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Reinforced bamboo spars and a twin brass tail-rudder—she’ll turn twice as sharp as before!',
      'أضلاع خيزران مقوّاة ودفّة ذيلٍ نحاسية… ستنعطف الآن بضعف رشاقتها السابقة!',
    ),
    speech(
      { right: 2, y: 39, maxW: 44, tail: 'top-left' },
      'Take my old sea compass, Kai. Iron engines fight the wind—a true sailor listens to it.',
      'خذي بوصلتي البحرية القديمة يا كاي. المحركات الحديدية تصارع الريح… أما البحار الحق فيصغي إليها.',
    ),
    narr(
      { x: 52, y: 52, maxW: 36 },
      'At dawn, the colossal airship hovered opposite the wooden cliff launch.',
      'وعند الفجر، حلّق المنطاد العملاق قبالة منصة الإقلاع الخشبية.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Compass checked, silk taut, sea breeze rising… Wait for the signal cannon!',
      'البوصلة جاهزة، والحرير مشدود، ونسيم البحر يشتد… انتظروا طلقة الإشارة!',
    ),
  ],
  '/stories/paper-wings/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'White signal smoke burst above the cliff—and Kai dove straight beneath the roaring brass propellers!',
      'ارتفع دخان الإشارة الأبيض فوق الجرف… فانطلقت كاي مباشرةً أسفل المراوح النحاسية الهادرة!',
    ),
    speech(
      { x: 2, y: 25, maxW: 32, tail: 'top-right' },
      'Too big to fit the sea-stack canyon, Captain—catch me if you can!',
      'سفينتك أضخم من مضيق الصخور أيها القبطان… الحق بي إن استطعت!',
    ),
    narr(
      { right: 2, y: 52, maxW: 40 },
      'Furious, the Guild airship vented blinding black coal soot across the narrow strait.',
      'واستشاط قبطان النقابة غضباً فأطلق سحباً سوداء كثيفة من الدخان عبر المضيق.',
    ),
    speech(
      { x: 2, y: 58, maxW: 40, tail: 'top-right' },
      'Playing dirty with coal smoke?! Fine—let’s see your iron hull follow me DOWN!',
      'تلعب بخشونة بدخان الفحم؟! حسناً… لنرَ إن كان هيكلك الحديدي سيتبعني إلى الأسفل!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Wings folded tight—dive straight for the warm sea-spray updraft!',
      'اطوِ الجناحين بإحكام… اهبطي مباشرةً نحو تيار البحر الدافئ الصاعد!',
    ),
  ],
  '/stories/paper-wings/images/07.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Inches above the turquoise whitecaps, Kai snapped her silk wings wide open!',
      'وعلى بُعد أنامل من الأمواج الفيروزية، فتحت كاي جناحيها الحريريين عن آخرهما!',
    ),
    speech(
      { x: 2, y: 40, maxW: 42, tail: 'top-right' },
      'Just like the keeper promised—the sea thermal shoots straight up like a cannon!',
      'تماماً كما وعدني الحارس… التيار البحري الدافئ يقذفني للأعلى كالسهم!',
    ),
    speech(
      { right: 2, y: 40, maxW: 42, tail: 'top-right' },
      'Impossible!! She shot right past our upper deck on nothing but bamboo and wind!!',
      'مستحيل!! لقد تجاوزت سطحنا العلوي بمجرد خيزرانٍ وريح!!',
    ),
    narr(
      { x: 2, y: 52, maxW: 44 },
      'High above the sunlit cloud bank rose the ancient bell-spire of the High Cloud Observatory.',
      'وفوق بحر السحب المشرق، ارتفع برج جرس مرصد السحاب العتيق.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Ten full minutes before noon! Ring the victory bell—Windmill Cliff keeps the sky!',
      'قبل الظهيرة بعشر دقائق كاملة! اقرعوا جرس النصر… السماء باقيةٌ لأهل جرف الطواحين!',
    ),
  ],
  '/stories/paper-wings/images/08.webp': [
    narr(
      { right: 2, y: 2, maxW: 46 },
      'That sunset, hundreds of white paper gliders filled the golden sky as the Guild airship retreated over the horizon.',
      'وعند ذلك الغروب، امتلأت السماء الذهبية بمئات الطائرات الورقية بينما انسحب منطاد النقابة بعيداً في الأفق.',
    ),
    speech(
      { right: 2, y: 31, maxW: 40, tail: 'bottom-left' },
      'You listened to the wind, Kai—and now the whole coast wants to learn your craft!',
      'لقد أصغيتِ للريح يا كاي… والآن يريد الساحل بأكمله أن يتعلم فنكِ!',
    ),
    speech(
      { x: 2, y: 42, maxW: 36, tail: 'bottom-right' },
      'Teach us how to fly next, Kai! We built our own bamboo wings!',
      'علّمينا الطيران الآن يا كاي! لقد صنعنا أجنحة خيزران خاصة بنا!',
    ),
    speech(
      { right: 2, bottom: 16, maxW: 40, tail: 'top-left' },
      'Line up along the cliff, recruits—first lesson starts at sunrise!',
      'اصطفوا على حافة الجرف أيها المتدربون… الدرس الأول يبدأ مع شروق الشمس!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Stamped with red wax beside her goggles and compass stood the Royal Sky-Post Charter—earned on paper wings.',
      'وبجانب نظارتها وبوصلتها، خُتم ميثاق البريد الجوي الملكي بالشمع الأحمر… ثمرة شجاعةٍ بأجنحةٍ من ورق.',
    ),
  ],

  // ── Chapter 3: Rescue Above the Storm-Sea (إنقاذ منطاد الغيوم) ────────────
  '/stories/paper-wings/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Every bright morning atop Windmill Cliff, Kai trained the coastal children to ride the sea breeze on bamboo wings.',
      'وفي كل صباحٍ مشرق فوق جرف الطواحين، كانت كاي تدرّب أطفال الساحل على ركوب النسيم بأجنحة الخيزران.',
    ),
    speech(
      { x: 43, y: 2, maxW: 32, tail: 'bottom-left' },
      'Keep your rudders steady, recruits—feel the wind before you leap!',
      'أبقوا الدفّة ثابتةً أيها المتدربون… أشعروا باتجاه الريح قبل القفز!',
    ),
    narr(
      { x: 2, y: 35, maxW: 42 },
      'Suddenly purple storm clouds swallowed the horizon—and red distress flares burst beside the jagged sea-stacks!',
      'وفجأةً ابتلعت غيوم العاصفة الأفق… وانطلقت شعلات استغاثةٍ حمراء قرب الصخور البحرية المسنّنة!',
    ),
    speech(
      { x: 2, y: 53, maxW: 42, tail: 'top-right' },
      'That’s the Guild’s iron airship! One engine is on fire and the gale is driving them onto the rocks!',
      'ذاك منطاد النقابة الحديدي! أحد محركاته يحترق والريح تدفعه نحو الصخور الحادة!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 40, tail: 'top-right' },
      'Rudder jammed! Engines failing! Somebody help us before we strike the reef!!',
      'الدفّة معطّلة والمحركات تتوقف! أنقذونا قبل أن نرتطم بالصخور!!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 46, tail: 'top-left' },
      'Rivals or not, nobody goes down on my coast! Prepare the windmill winch—I’m flying out with the tow-line!',
      'خصوماً كانوا أم أصدقاء، لن يغرق أحدٌ على ساحلي! جهّزوا رافعة الطاحونة… سأطير إليهم بحبل الإنقاذ!',
    ),
  ],
  '/stories/paper-wings/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'Through blinding lightning, Kai swooped beside the crippled hull—locking the brass grapple onto the bow!',
      'ووسط وميض البرق، انقضّت كاي بجوار الهيكل المنكوب لتثبّت خطّاف الإنقاذ النحاسي في المقدمة!',
    ),
    speech(
      { x: 35, y: 24, maxW: 36, tail: 'top-right' },
      'Hold my hand, Captain—don’t let the gale sweep you off the rail!',
      'أمسك بيدي أيها القبطان… لا تدع العاصفة تجرفك عن السور!',
    ),
    speech(
      { right: 2, y: 46, maxW: 38, tail: 'top-left' },
      'Flare’s up! Swoop in formation, team—catch those guide lines and steady the tail!',
      'انطلقت الشعلة! حلّقوا بتشكيلٍ متماسك يا أبطال… التقطوا حبال التوجيه وثبّتوا الذيل!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Put your shoulders to the windmill winch, everyone! Turn her bow clear of those black rocks!',
      'أعينوا بأكتافكم على رافعة الطاحونة جميعاً! حوّلوا مقدمة السفينة بعيداً عن الصخور السوداء!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Inch by inch, paper gliders and village hands drew the iron giant safely out of the reef’s jaws.',
      'وشبراً بعد شبر، سحبت الأجنحة الورقية وأيدي القرية العملاق الحديدي بعيداً عن أنياب الشعاب.',
    ),
  ],
  '/stories/paper-wings/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Golden sunbeams broke through the parting storm as the battered airship floated safely into Windmill Harbor.',
      'اخترقت أشعة الشمس الذهبية الغيوم المنقشعة بينما استقر المنطاد المتعب بأمان في ميناء الطواحين.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'She brought the whole ship home! Three cheers for Kai and our sky-recruits!',
      'لقد أعادت السفينة بأكملها سالمة! تحيةً لكاي ولفريق أجنحة السحاب!',
    ),
    speech(
      { right: 2, y: 46, maxW: 42, tail: 'top-left' },
      'Easy landing on the pier—not even a single bamboo rib cracked this time!',
      'هبوطٌ سلس على الرصيف… لم ينكسر حتى ضلع خيزرانٍ واحد هذه المرة!',
    ),
    speech(
      { x: 2, y: 57, maxW: 44, tail: 'bottom-left' },
      'I called your craft a toy… yet your paper wings saved my crew and my ship. Please accept my deepest apology.',
      'لقد سمّيت حرفتكِ لعبةً… ومع ذلك أنقذت أجنحتكِ الورقية طاقمي وسفينتي. أرجو أن تقبلي خالص اعتذاري.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 46, tail: 'top-right' },
      'Forget the rivalry, Captain! Let’s combine your iron hulls with our storm-silk wings!',
      'دعنا ننسَ الخصومة أيها القبطان! لنجمع بين هياكلكم الحديدية وأجنحتنا المصنوعة من حرير العواصف!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Side by side on the sunlit quay, Guild mechanics and cliff builders fitted bright silk wings onto the ship.',
      'وجنباً إلى جنب على الرصيف المشرق، ركّب مهندسو النقابة وبنّاءو الجرف أجنحة حريرٍ خفيفة للسفينة.',
    ),
  ],
  '/stories/paper-wings/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'At dawn the repaired iron airship rose effortlessly on pale storm-silk sails beside Kai’s flying squadron.',
      'وعند الفجر، ارتفع المنطاد المرمّم بخفّةٍ على أشرعة حرير العواصف إلى جوار سرب كاي المحلّق.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Look how light she rides the wind now—no black coal smoke anywhere in the sky!',
      'انظروا كم أصبحت خفيفةً على الريح الآن… بلا أي دخان فحمٍ أسود يعكّر السماء!',
    ),
    speech(
      { x: 2, y: 51, maxW: 34, tail: 'bottom-right' },
      'Keep tight in V-formation, squadron! First route across the open sea!',
      'حافظوا على تشكيلكم يا فريق السحاب! أول رحلةٍ مشتركة فوق البحر المفتوح!',
    ),
    speech(
      { right: 2, bottom: 16, maxW: 40, tail: 'top-left' },
      'Iron and paper, wind and courage—together the whole horizon belongs to everyone!',
      'الحديد والورق، الريح والشجاعة… معاً يتّسع هذا الأفق للجميع!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Upon the workshop sky-chart rested two twin emblems—a brass anchor and a white paper wing.',
      'وعلى خريطة السماء في الورشة استقرّ شعاران توأمان: مرساةٌ نحاسية وجناحٌ أبيض من ورق.',
    ),
  ],

  // ── Chapter 4: The Island Beyond the Horizon (الجزيرة خلف الأفق) ─────────
  '/stories/paper-wings/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'One crisp dawn, Kai and her young sky-recruits loaded morning mail beneath the moored storm-silk airship.',
      'في فجرٍ عليل، راحت كاي ومتدربو السحاب يحمّلون حقائب البريد أسفل المنطاد ذي الأجنحة الحريرية.',
    ),
    speech(
      { x: 2, y: 27, maxW: 38, tail: 'top-right' },
      'Tie those ribbon parcels tight, team—first coastal post takes off in ten minutes!',
      'اربطوا الطرود بإحكام يا أبطال… أول رحلة بريدٍ ساحلية تنطلق خلال عشر دقائق!',
    ),
    speech(
      { x: 2, y: 55, maxW: 40, tail: 'top-right' },
      'Whoa—a seagull just dropped a tiny handmade bamboo kite with a blue silk ribbon!',
      'مهلاً… طائر نورسٍ أسقط للتو طائرة خيزرانٍ ورقية صغيرة مربوطة بشريطٍ أزرق!',
    ),
    speech(
      { right: 2, y: 52, maxW: 42, tail: 'top-left' },
      'By my compass—this shows Lost Emerald Island past the eastern mist! Their bridge broke years ago!',
      'بحق بوصلتي… هذا الرسم يشير إلى الجزيرة الزمردية المفقودة خلف الضباب الشرقي!',
    ),
    narr(
      { x: 48, y: 66, maxW: 34 },
      'Raising his brass spyglass on the airship bow, the Captain charted their course toward the eastern mist.',
      'ورفع القبطان منظاره النحاسي من مقدمة المنطاد محدّداً المسار نحو الضباب الشرقي.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Someone out there has been sending paper kites into the wind hoping we’d answer—I’m flying out today!',
      'ثمة من يرسل طائراتٍ ورقية في الريح على أمل أن نستجيب… سأطير إليهم اليوم!',
    ),
  ],
  '/stories/paper-wings/images/14.webp': [
    narr(
      { x: 2, y: 22, maxW: 38 },
      'Soaring over turquoise waves, the winged airship and Kai’s V-formation squadron approached the towering silver fog-wall.',
      'محلّقين فوق الأمواج الفيروزية، اقترب المنطاد المجنّح وسرب كاي من جدار الضباب الفضي الشاهق.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'No iron ship ever dared enter that silver mist—steady wings, squadron!',
      'لم تجرؤ سفينةٌ حديدية من قبل على دخول هذا الضباب الفضي… ثبّتوا أجنحتكم يا رفاق!',
    ),
    speech(
      { right: 2, y: 35, maxW: 40, tail: 'bottom-left' },
      'Follow my amber signal-lamp, Kai! Can you spot an open wind-channel below the fog?!',
      'اتبعي مصباح الإشارة الذهبي يا كاي! هل ترين ممراً هوائياً مفتوحاً أسفل الضباب؟!',
    ),
    narr(
      { x: 2, y: 55, maxW: 40 },
      'Skimming smoothly above emerald rollers, Kai tracked a bright sunlit draft straight through the haze.',
      'انزلقت كاي برشاقة فوق الأمواج متتبعةً تياراً مشرقاً يشقّ قلب الضباب.',
    ),
    narr(
      { x: 2, y: 68, maxW: 38 },
      'Suddenly the silver curtain parted—revealing emerald cliffs, turquoise sea-arches, and a sunlit cliffside village!',
      'وفجأة انقشع الستار الفضي ليكشف عن جروفٍ زمردية وأقواس بحرية وقريةٍ بيضاء مشمسة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'We found them, Captain!! Look at their broken wooden pier—bring the airship right through!',
      'وجدناهم أيها القبطان!! انظر إلى رصيفهم المتهدم… أدخل المنطاد خلفنا مباشرةً!',
    ),
  ],
  '/stories/paper-wings/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'Spiraling down on glowing silk wings, Kai drew astonished cheers and waving blue scarves across every stone terrace.',
      'هبطت كاي بدورانٍ رشيق فوق المدرّجات البيضاء وسط هتاف القرويين وتلويح الأوشحة الزرقاء.',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'Someone finally saw our message-kites!! Welcome to Emerald Island!!',
      'أخيراً شاهد أحدٌ طائراتنا الورقية!! أهلاً بكِ في الجزيرة الزمردية!!',
    ),
    speech(
      { x: 2, y: 57, maxW: 42, tail: 'top-right' },
      'A seagull carried your blue-ribbon kite to our harbor—your message worked!',
      'حمل طائر نورسٍ طائرتكِ ذات الشريط الأزرق إلى مينائنا… لقد نجحت رسالتكِ!',
    ),
    narr(
      { x: 52, y: 57, maxW: 42 },
      'Overhead, the winged airship glided into the cove, lowering medicine, tools, and mail.',
      'وفي الأعلى هبط المنطاد المجنّح فوق الخليج منزلاً صناديق الدواء والأدوات والبريد.',
    ),
    speech(
      { x: 34, y: 73, maxW: 36, tail: 'bottom-left' },
      'After ten lonely winters behind the fog, our two harbors are neighbors again!',
      'بعد عشر سنواتٍ خلف الضباب، عاد ميناؤنا جارين وصديقين من جديد!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 38, tail: 'top-left' },
      'You fold bamboo spars even tighter than we do—wait until you try real glider wings!',
      'أنتم تصنعون أضلاع الخيزران ببراعةٍ مذهلة… انتظروا حتى تجرّبوا أجنحة الطيران!',
    ),
  ],
  '/stories/paper-wings/images/16.webp': [
    narr(
      { right: 4, y: 3, maxW: 40 },
      'Together, mechanics and island weavers lit a towering brass cliff-beacon and anchored channel buoys through the mist.',
      'ومعاً أشعل المهندسون ونسّاجو الجزيرة منارة الجرف النحاسية وثبّتوا عوامات الطريق عبر الضباب.',
    ),
    speech(
      { x: 4, y: 25, maxW: 40, tail: 'top-right' },
      'With this golden brazier and buoys, no fog will ever cut Emerald Island off again!',
      'مع هذه الشعلة الذهبية وصفّ العوامات، لن يعزل الضباب الجزيرة الزمردية أبداً!',
    ),
    speech(
      { x: 4, y: 40, maxW: 38, tail: 'bottom-right' },
      'Buckles snug, silk taut—feel the breeze lifting you?',
      'الأحزمة محكمة والحرير مشدود… أتشعرين بالنسيم يرفعكِ؟',
    ),
    speech(
      { x: 4, y: 53, maxW: 38, tail: 'top-right' },
      'I’m ready, Kai!! Let’s fly through the sea-arch!',
      'أنا مستعدةٌ يا كاي!! لنحلّق عبر قوس البحر الفيروزي!',
    ),
    speech(
      { x: 4, y: 66, maxW: 42, tail: 'bottom-right' },
      'You’re a natural!! Hold my hand—we’re riding the warmest updraft on the coast!!',
      'أنتِ بارعةٌ بالفطرة!! أمسكي يدي… إننا نركب أجمل تيار هواءٍ على الساحل!!',
    ),
    narr(
      { right: 4, bottom: 3, maxW: 42 },
      'Beneath festive pennants on the winged airship, two new friends soared through the sunlit arch.',
      'وتحت رايات المنطاد المجنّح المبهجة، حلّقت الصديقتان الجديدتان عبر القوس المشمس.',
    ),
  ],
  '/stories/paper-wings/images/17.webp': [
    narr(
      { right: 2, y: 2, maxW: 44 },
      'At golden sunset, Windmill Cliff and Emerald Island shone across one open sea.',
      'وعند الغروب الذهبي، أضاء جرف الطواحين والجزيرة الزمردية فوق بحرٍ واحد.',
    ),
    speech(
      { right: 2, y: 28, maxW: 36, tail: 'bottom-left' },
      'Look—our squadron and winged airship are carrying shared mail home!',
      'انظري… سربنا والمنطاد المجنّح يحملان أول بريدٍ مشترك بين الجزيرتين!',
    ),
    speech(
      { x: 2, y: 36, maxW: 34, tail: 'bottom-right' },
      'Tomorrow we chart the southern reefs—ready to be our newest sky-courier?!',
      'غداً نرسم خريطة الجزر الجنوبية… أمستعدةٌ لتكوني أحدث ساعية سحابٍ معنا؟!',
    ),
    speech(
      { right: 2, bottom: 30, maxW: 38, tail: 'top-left' },
      'Lead the way, Kai—no horizon is too far for paper wings!',
      'تقدّمينا يا كاي… فلا أفقٌ بعيدٌ على أجنحة الورق!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 48 },
      'On the chart lay twin islands, anchor, wing, compass, and blue kite.',
      'وعلى الطاولة استقرّت خريطة الجزيرتين والمرساة والجناح والبوصلة وطائرة الشريط الأزرق.',
    ),
  ],
};
