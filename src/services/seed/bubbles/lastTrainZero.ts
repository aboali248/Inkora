import { narr, speech, type StoryBubble } from './types';

/** Expanded 2-chapter script for Platform Zero (9 unique pages, 5–6 Fus'ha sentences per page). */
export const LAST_TRAIN_ZERO_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Platform Zero (رصيف الصفر) ─────────────────────────────────
  '/stories/last-train-zero/images/01.webp': [
    narr(
      { right: 2, y: 2, maxW: 42 },
      'Zain always caught the 11:58 train—too drained to stay awake past three stops.',
      'اعتاد زين استقلال قطار 11:58… منهكاً إلى حدٍّ يعجز معه عن السهر بعد ثلاث محطات.',
    ),
    speech(
      { x: 2, y: 2, maxW: 40, tail: 'bottom-right' },
      'Another long shift… just let me make it home before the rain starts.',
      'مناوبةٌ شاقة أخرى… أتمنى فقط أن أصل إلى البيت قبل هطول المطر.',
    ),
    speech(
      { x: 2, y: 31, maxW: 36, tail: 'bottom-right' },
      'Huh…? Since when are the tunnel lights green?',
      'ما هذا… منذ متى تضيء أنوار النفق باللون الأخضر؟',
    ),
    narr(
      { right: 2, y: 52, maxW: 42 },
      'The doors slid open onto a marble station missing from every city map.',
      'انفتحت الأبواب على محطةٍ رخامية لا وجود لها في أي خريطةٍ للمدينة.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Platform Zero… and that clock hasn’t moved a second past midnight.',
      'رصيف الصفر… وتلك الساعة متوقفةٌ عند منتصف الليل لا تتحرك.',
    ),
  ],
  '/stories/last-train-zero/images/02.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Quiet ghosts drifted aboard a silver express without once looking back.',
      'صعدت أطيافٌ هادئة إلى القطار الفضي تباعاً من دون أن تلتفت وراءها.',
    ),
    speech(
      { right: 2, y: 36, maxW: 38, tail: 'top-left' },
      'All aboard the Midnight Express—final call for heavy hearts!',
      'ليصعد الجميع إلى قطار منتصف الليل… النداء الأخير لأصحاب القلوب المثقلة!',
    ),
    speech(
      { x: 2, bottom: 1, maxW: 36, tail: 'top-right' },
      'Wait—where did this silver ticket come from?!',
      'مهلاً… من أين ظهرت هذه التذكرة الفضية في كفي؟!',
    ),
    speech(
      { right: 2, y: 66, maxW: 46, tail: 'top-left' },
      'This train only stops for people stuck at a regret they’re afraid to face.',
      'لا يتوقف هذا القطار إلا لمن علقوا عند ندمٍ يخشون مواجهته.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 48, tail: 'top-left' },
      'Step aboard, and the pain is erased forever—along with the person inside it.',
      'اصعد، وسيُمحى الألم إلى الأبد… ومعه الإنسان الذي في تلك الذكرى.',
    ),
  ],
  '/stories/last-train-zero/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'In the window glass shone the rainy night he never called back—five years ago.',
      'في زجاج النافذة تجلّت تلك الليلة الماطرة التي لم يتصل بها فيها… قبل خمسة أعوام.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'One punch of the ticket, and you will never carry that heavy silence again.',
      'ثقبةٌ واحدة في التذكرة، ولن تحمل ثقل ذلك الصمت مرةً أخرى.',
    ),
    speech(
      { right: 2, y: 36, maxW: 35, tail: 'bottom-left' },
      'Erase it? No… if I forget how much it hurt, I’ll never pick up the phone.',
      'أمحوها؟ كلا… إن نسيت ألمها فلن أرفع الهاتف لأحادثها أبداً.',
    ),
    speech(
      { x: 2, y: 72, maxW: 42, tail: 'top-right' },
      'Wise choice, passenger. Take the stairs—before dawn closes Platform Zero.',
      'اختيارٌ حكيم أيها المسافر… اصعد الدرج سريعاً قبل أن يغلق الفجر رصيف الصفر.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Zain handed back the silver ticket and ran upward toward the first golden ray.',
      'أعاد زين التذكرة الفضية وركض صاعداً نحو أول خيطٍ ذهبي للفجر.',
    ),
  ],
  '/stories/last-train-zero/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Behind him, Platform Zero shattered into silver mist and morning light.',
      'وخلفه، تفتّت رصيف الصفر إلى ضبابٍ فضي ونور صباحٍ مشرق.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'The street air feels real again… and my hands aren’t shaking anymore.',
      'هواء الشارع حقيقيٌّ من جديد… ولم تعد يداي ترتجفان كما كانتا.',
    ),
    speech(
      { x: 2, y: 63, maxW: 44, tail: 'bottom-right' },
      'Hey, sis… I know I’m five years late. Are you free for coffee today?',
      'مرحباً يا أختي… أعلم أنني تأخرت خمسة أعوام. هل لديكِ وقتٌ للقهوة اليوم؟',
    ),
    speech(
      { right: 2, y: 60, maxW: 36, tail: 'bottom-left' },
      '“Zain?! You silly brother… of course I am—meet me at our old corner!”',
      '«زين؟! يا أخي العزيز… بالطبع لديّ وقت، القني عند مقهانا القديم!»',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'Some memories aren’t meant to be erased—they’re meant to bring you back.',
      'بعض الذكريات لم تُخلق لتُمحى… بل لتعيدنا إلى من نحب.',
    ),
  ],

  // ── Chapter 2: The Morning Return Ticket (تذكرة العودة الصباحية) ──────────
  '/stories/last-train-zero/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Morning light poured through their old corner café as five silent years melted over two steaming cups.',
      'غمر نور الصباح مقهاهما القديم، فذابت خمسة أعوامٍ من الغياب فوق فنجانين دافئين.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'You still take your coffee dark and bitter, Zain… I’m so glad you finally called.',
      'ما زلت تشرب قهوتك سادةً يا زين… كم أنا سعيدةٌ لأنك اتصلت أخيراً.',
    ),
    speech(
      { x: 2, y: 41, maxW: 42, tail: 'top-right' },
      'I’m sorry I ran away after Dad passed, Nadia… wait, why are your hands trembling?',
      'آسفٌ لأنني هربت بعد رحيل أبي يا نادية… مهلاً، لماذا ترتجف يداكِ هكذا؟',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 43, tail: 'top-right' },
      'Dad’s silver pocket-watch stopped at 11:58… every month I ride the last train hoping the ache stops too.',
      'ساعة أبي الفضية توقّفت عند 11:58… وفي كل شهرٍ أركب آخر قطارٍ على أمل أن يتوقف الألم معها.',
    ),
    narr(
      { right: 2, y: 51, maxW: 44 },
      'Past Nadia’s shoulder, an eerie emerald train glimmered impossibly inside the sunlit café glass.',
      'وخلف كتف نادية، لمع انعكاس قطارٍ أخضر غريب على زجاج المقهى المشرق.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'The Phantom Express is calling her too… Tonight I’m riding 11:58 right beside you, Nadia.',
      'قطار منتصف الليل يناديها هي أيضاً… الليلة سأركب قطار 11:58 إلى جواركِ يا نادية.',
    ),
  ],
  '/stories/last-train-zero/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Beneath the midnight rain on the overpass, Nadia finally spoke the weight she had hidden alone.',
      'وتحت مطر منتصف الليل فوق الجسر، باحت نادية أخيراً بالثقل الذي كتمته وحدها.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'I was terrified if I let go of his stopped watch, I would forget his voice completely.',
      'خشيت أنني إن تركت ساعته المتوقفة فسأنسى صوته إلى الأبد.',
    ),
    narr(
      { x: 2, y: 34, maxW: 34 },
      'Inside the 11:58 car, emerald light flooded the glass as the doors opened onto Platform Zero.',
      'وداخل قطار 11:58، غمر النور الأخضر العربة وانفتحت الأبواب على رصيف الصفر.',
    ),
    speech(
      { right: 2, y: 55, maxW: 40, tail: 'top-left' },
      'Hold my hand tight, Nadia—you don’t have to face this station alone anymore.',
      'أمسكي بيدي بقوة يا نادية… لن تواجهي هذه المحطة وحدكِ بعد اليوم.',
    ),
    speech(
      { x: 2, y: 67, maxW: 38, tail: 'bottom-right' },
      'Returning willingly to Platform Zero, Zain? Rarely does a passenger come back for someone else.',
      'تعود إلى رصيف الصفر بمحض إرادتك يا زين؟ نادراً ما يعود مسافرٌ من أجل غيره.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Very well—let your sister see what waits inside the window before she chooses.',
      'حسناً إذن… فلتنظر أختك إلى ما في النافذة قبل أن تحسم قرارها.',
    ),
  ],
  '/stories/last-train-zero/images/07.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'In the silver window glowed neither hospital nor rain—only their father smiling from a sunlit seaside pier.',
      'وفي نافذة القطار الفضي لم يظهر مستشفى ولا مطر… بل ظهر أبوهما مبتسماً عند رصيف البحر المشرق.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Dad… waving goodbye like the summer we watched the sunrise together…',
      'أبي… يلوّح لنا تماماً كما في ذلك الصيف الذي شاهدنا فيه الشروق معاً…',
    ),
    speech(
      { x: 52, y: 2, maxW: 30, tail: 'bottom-right' },
      'If I board this train, I lose that sunlit smile too… don’t I?',
      'إن صعدت إلى هذا القطار، فسأفقد تلك الابتسامة المشرقة أيضاً… أليس كذلك؟',
    ),
    speech(
      { right: 2, y: 38, maxW: 42, tail: 'top-left' },
      'He wouldn’t want us frozen at midnight, Nadia. We carry his mornings forward together.',
      'لم يكن ليرضى أن نبقى عالقين عند منتصف الليل يا نادية… سنحمل صباحاته معنا نحو الغد.',
    ),
    narr(
      { x: 52, y: 78, maxW: 34 },
      'Quietly, Nadia folded the glowing silver ticket closed.',
      'وبهدوءٍ وثبات، طوت نادية التذكرة الفضية المضيئة بيديها.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Then our watch is complete… Safe journey back to the morning, both of you.',
      'لقد اكتملت مهمتنا إذن… رحلةً سعيدة عائدةً إلى الصباح لكما معاً.',
    ),
  ],
  '/stories/last-train-zero/images/08.webp': [
    speech(
      { x: 2, y: 2, maxW: 36, tail: 'bottom-right' },
      'Thank you for keeping his memory safe for me… I’m ready to let midnight pass.',
      'شكراً لأنكِ حفظتِ ذكراه من أجلي… لقد أصبحت مستعدةً ليمضي منتصف الليل.',
    ),
    narr(
      { right: 2, y: 2, maxW: 36 },
      'The returned ticket bloomed into warm golden fireflies inside the Conductor’s glove.',
      'وتفتّحت التذكرة العائدة إلى يراعاتٍ ذهبية دافئة فوق كف المحصّلة.',
    ),
    narr(
      { x: 2, y: 41, maxW: 36 },
      'With a triumphant chime, the marble station clock finally clicked past 12:00 into golden dawn.',
      'وبرنينٍ مهيب، تحركت ساعة المحطة الرخامية أخيراً متجاوزةً الثانية عشرة نحو الفجر الذهبي.',
    ),
    speech(
      { right: 2, y: 51, maxW: 36, tail: 'top-left' },
      'Look, Zain—the Phantom Express is turning into starlight!',
      'انظر يا زين… القطار الفضي يتحول إلى نور نجومٍ مشرق!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Don’t look back now—race me to the sunrise stairs, Nadia!',
      'لا تلتفتي الآن… سابقيني إلى درج شروق الشمس يا نادية!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Hand in hand, brother and sister stepped out of emerald mist into blinding morning gold.',
      'يداً بيد، خرج الأخ وأخته من الضباب الأخضر نحو ذهب الصباح المشرق.',
    ),
  ],
  '/stories/last-train-zero/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'They caught the very first morning train to the coast—reaching their father’s old wooden pier as dawn broke.',
      'واستقلا أول قطارٍ صباحي إلى الساحل… ليصلا إلى رصيف أبيهما الخشبي مع بزوغ الفجر.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Ha! Even the seagulls remembered where we used to sit, Zain!',
      'ها! حتى طيور النورس تذكّرت المكان الذي كنا نجلس فيه يا زين!',
    ),
    speech(
      { x: 2, y: 40, maxW: 32, tail: 'bottom-right' },
      'Same pier every month from now on—deal?',
      'موعدنا على هذا الرصيف كل شهرٍ من الآن فصاعداً… اتفقنا؟',
    ),
    speech(
      { right: 2, bottom: 16, maxW: 42, tail: 'top-left' },
      'Deal! Wait—listen closely to the wooden rail… Dad’s silver watch is ticking again!',
      'اتفقنا! مهلاً… أصغِ جيداً فوق الدرابزين الخشبي… ساعة أبي الفضية عادت تدق من جديد!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Beside two warm cups of coffee, the golden hands moved steadily forward into a brand-new day.',
      'وإلى جوار فنجاني قهوة دافئين، مضت العقارب الذهبية بثباتٍ نحو يومٍ جديد مشرق.',
    ),
  ],

  // ── Chapter 3: The Last Passenger of Midnight (المسافر الأخير عند منتصف الليل) ─
  '/stories/last-train-zero/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 34 },
      'On a rainy autumn evening, Zain and Nadia shared warm chestnuts beneath one bright umbrella.',
      'في مساءٍ خريفي ماطر، تقاسم زين ونادية الكستناء الدافئة تحت مظلةٍ صفراء واحدة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'Two minutes till the express—careful, those chestnuts are still piping hot!',
      'بقيت دقيقتان على القطار… احذر، فالكستناء ما زالت ساخنةً جداً!',
    ),
    narr(
      { x: 2, y: 35, maxW: 42 },
      'Across the wet platform sat a lonely silver-haired violinist—while eerie emerald mist curled softly around his shoes.',
      'وعلى الجهة المقابلة جلس عازف كمانٍ مسنّ وحيداً… بينما أخذ ضبابٌ أخضر غريب يلتفّ حول قدميه.',
    ),
    speech(
      { x: 2, y: 56, maxW: 40, tail: 'top-right' },
      'Nadia… look by that wooden bench. Only we can see that green mist.',
      'نادية… انظري قرب ذلك المقعد الخشبي. نحن وحدنا نرى ذلك الضباب الأخضر.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 42 },
      'In the old musician’s eyes glowed the emerald headlights of Platform Zero.',
      'وفي عيني العازف العجوز انعكست أضواء قطار رصيف الصفر الخضراء.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 46, tail: 'top-left' },
      'He’s carrying a regret he thinks nobody understands… Let’s sit beside him before the doors open.',
      'إنه يحمل ندماً يظن أن لا أحد يفهمه… لنجلس إلى جواره قبل أن تفتح أبواب القطار.',
    ),
  ],
  '/stories/last-train-zero/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'As the silver Phantom Express slid silently along the misty rails, Zain and Nadia knelt gently beside the startled musician.',
      'ومع توقّف القطار الفضي بصمتٍ وسط الضباب، جثا زين ونادية بلطفٍ إلى جوار العازف المندهش.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 46, tail: 'top-right' },
      'You don’t have to give that violin up tonight, sir—we’ve seen this silver ticket before.',
      'لست مضطراً للتخلي عن كمانك الليلة يا سيدي… لقد رأينا هذه التذكرة الفضية من قبل.',
    ),
    speech(
      { right: 2, y: 39, maxW: 44, tail: 'top-left' },
      'Welcome back, kind travelers… Take all the time you need before midnight turns.',
      'أهلاً بعودتكما أيها المسافران الطيبان… خذا وقتكما كاملاً قبل أن يمضي منتصف الليل.',
    ),
    narr(
      { right: 2, y: 53, maxW: 42 },
      'Inside the carriage glass shone the rainy night thirty years ago when stage fright froze his hands outside the hall.',
      'وفي زجاج العربة تجلّت تلك الليلة الماطرة قبل ثلاثين عاماً حين جمّده خوف المسرح أمام القاعة.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'I locked my violin away that night… If I board this train, I’ll finally forget how much I failed.',
      'أغلقت صندوق كماني تلك الليلة… إن صعدت هذا القطار فسأنسى أخيراً مرارة فشلي.',
    ),
  ],
  '/stories/last-train-zero/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Softly, Nadia unlatched the dusty brass clasps—revealing polished maple wood still waiting to sing.',
      'وبرفقٍ فتحت نادية قفل الصندوق المغبرّ، فظهر الكمان الخشبي اللامع ينتظر أن يغني من جديد.',
    ),
    narr(
      { right: 2, y: 27, maxW: 30 },
      'As the bow touched string, warm golden light turned green mist into sparkling rain!',
      'وما إن لامس القوس الأوتار، حتى حوّل النور الذهبي الضباب الأخضر إلى شرارٍ دافئ!',
    ),
    speech(
      { x: 2, y: 63, maxW: 38, tail: 'top-right' },
      'Play just one song for us right here, Maestro—your music never left you!',
      'اعزف لحناً واحداً لنا هنا يا أستاذ… فموسيقاك لم تغادرك يوماً!',
    ),
    speech(
      { right: 2, y: 51, maxW: 36, tail: 'top-left' },
      'Thirty silent years… and my fingers still remember every note!',
      'ثلاثون عاماً من الصمت… وما زالت أصابعي تحفظ كل نغمة!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Look inside the window—even my younger self is smiling and playing along!',
      'انظرا داخل النافذة… حتى صورتي في شبابي تبتسم وتعزف معي الآن!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'From his open palm, the silver ticket dissolved into golden butterflies as the express drifted into starlight.',
      'ومن كفّه المفتوحة تلاشت التذكرة الفضية إلى فراشاتٍ ذهبية ومضى القطار نحو النجوم.',
    ),
  ],
  '/stories/last-train-zero/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Beneath crisp autumn stars, hurried commuters paused in wonder to applaud the radiant music filling the platform.',
      'وتحت نجوم الخريف الصافية، توقّف المسافرون بدهشةٍ ليصفّقوا للحن المشرق الذي ملأ المحطة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Bravo, Maestro!! That’s the loveliest concert this station has ever heard!',
      'أبدعت يا أستاذ!! هذا أجمل حفلٍ سمعته هذه المحطة على الإطلاق!',
    ),
    speech(
      { x: 2, y: 40, maxW: 42, tail: 'top-right' },
      'You see? People didn’t need perfection—they just needed to hear your heart.',
      'أرأيت؟ لم يكن الناس ينتظرون الكمال… بل كانوا ينتظرون أن يسمعوا قلبك.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Thank you both… I think I’ll finally reserve that little autumn recital hall tomorrow.',
      'شكراً لكما من أعماق قلبي… أظن أنني سأحجز قاعة الحفل الصغيرة غداً أخيراً.',
    ),
    narr(
      { right: 2, y: 53, maxW: 34 },
      'Down the moonlit steel tracks, the Phantom Conductor tipped her cap gently from the departing silver railcar.',
      'وعلى امتداد السكة المضاءة بالهلال، رفعت المحصّلة قبعتها بتحيةٍ هادئة من شرفة القطار المغادر.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Another heart returned safely to daylight… until the next midnight chime.',
      'قلبٌ آخر عاد بسلامٍ إلى نور النهار… إلى لقاءٍ عند منتصف ليلٍ آخر.',
    ),
  ],
  '/stories/last-train-zero/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Next morning, rose-gold sunlight shimmered across the river as bright commuter trains glided toward the city.',
      'وفي صباح اليوم التالي، تلألأت شمس الشروق فوق النهر بينما عبرت القطارات المشرقة نحو المدينة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Front-row seats for the Maestro’s autumn recital next Friday—I can’t wait!',
      'مقعدان في الصف الأول لحفل الأستاذ الخريفي الجمعة القادمة… لا أطيق الانتظار!',
    ),
    speech(
      { x: 2, y: 51, maxW: 36, tail: 'bottom-right' },
      'Funny how one missed train brought us back to every morning that mattered.',
      'غريبٌ كيف أعادنا قطارٌ واحد فات موعده إلى كل صباحٍ يستحق أن يُعاش.',
    ),
    speech(
      { right: 2, bottom: 16, maxW: 40, tail: 'top-left' },
      'Come on, slowpoke—coffee at our sunny window table is on me today!',
      'أسرع يا أخي… قهوة الصباح عند نافذتنا المشمسة على حسابي اليوم!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Beside two warm cups ticked their father’s silver watch—steady, bright, and moving forward with the dawn.',
      'وإلى جوار الفنجانين الدافئين دقّت ساعة أبيهما الفضية بثباتٍ وإشراقٍ تمضي قدماً مع الفجر.',
    ),
  ],

  // ── Chapter 4: The Station of New Beginnings (محطة البدايات الجديدة) ───────
  '/stories/last-train-zero/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'On Friday evening, warm amber sconces illuminated the intimate recital hall as the Maestro stepped into the spotlight.',
      'وفي مساء الجمعة، أضاءت المصابيح الدافئة قاعة الحفل الصغيرة حين اعتلى الأستاذ المسرح تحت النور.',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'Thirty years of waiting—and look at that smile as his bow meets the strings!',
      'ثلاثون عاماً من الانتظار… انظر إلى ابتسامته وهو يرفع القوس فوق الأوتار!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Every note feels like coming home—thank you for reminding me to play again.',
      'كل نغمةٍ تشبه العودة إلى الوطن… شكراً لأنكما ذكّرتماني بالعزف من جديد.',
    ),
    narr(
      { right: 2, y: 51, maxW: 42 },
      'During intermission in the glass lobby, Zain and Nadia spotted a quiet young painter cradling an unfinished canvas.',
      'وفي الاستراحة داخل البهو الزجاجي، لمح زين ونادية رسّامةً شابةً تجلس وحيدةً تحضن لوحةً غير مكتملة.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Wait, Zain—look at her lap… that’s a glowing silver ticket to Platform Zero!',
      'مهلاً يا زين… انظر إلى حجرها… تلك تذكرةٌ فضية متوهّجة إلى رصيف الصفر!',
    ),
  ],
  '/stories/last-train-zero/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Down at the moonlit riverside platform, emerald mist curled along the rails as the Midnight Express glided near.',
      'وعند رصيف النهر المضاء بالهلال، تسلل الضباب الأخضر فوق السكة مع اقتراب قطار منتصف الليل.',
    ),
    speech(
      { x: 2, y: 19, maxW: 42, tail: 'top-right' },
      'Nobody liked my paintings… maybe it’s easier to board this train and forget I ever held a brush.',
      'لم يلتفت أحدٌ إلى لوحاتي… ربما الأسهل أن أصعد هذا القطار وأنسى أنني حملتُ ريشةً يوماً.',
    ),
    speech(
      { x: 2, y: 35, maxW: 42, tail: 'bottom-right' },
      'Look at this sunlit bridge you painted—it’s breathtaking! Never trade away a gift that bright.',
      'انظري إلى هذا الجسر المشمس الذي رسمتِه… إنه مذهل! لا تتخلي أبداً عن موهبةٍ بهذا النور.',
    ),
    narr(
      { right: 2, y: 52, maxW: 34 },
      'As the Maestro played softly, golden fireflies swept the green mist away.',
      'ومع عزف الأستاذ الهادئ، بدّدت اليراعات الذهبية الضباب الأخضر كله.',
    ),
    speech(
      { right: 2, y: 68, maxW: 46, tail: 'bottom-left' },
      'You’re right… I don’t want to forget my dream—I want to finish this painting at sunrise!',
      'معكما حق… لا أريد نسيان حلمي، بل أريد إنهاء هذه اللوحة عند شروق الشمس!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 46 },
      'Her silver ticket dissolved into golden maple leaves as the Phantom Conductor saluted from the departing train.',
      'فتلاشت تذكرتها الفضية إلى أوراق قيقبٍ ذهبية بينما أدّت المحصّلة التحية من القطار المغادر.',
    ),
  ],
  '/stories/last-train-zero/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'By rose-gold dawn, autumn maples glowed beside the river as bright morning trains sped across the sunlit bridge.',
      'ومع فجرٍ ورديٍّ مشرق، تألقت أشجار القيقب على ضفة النهر بينما عبرت قطارات الصباح الجسر المضيء.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'My gallery invited me to display the finished bridge painting next week—thank you all!',
      'دعاني المعرض لعرض لوحة الجسر المكتملة الأسبوع القادم… شكراً لكم جميعاً!',
    ),
    speech(
      { x: 2, y: 21, maxW: 38, tail: 'bottom-right' },
      'And we’ll be right there cheering in the front row—just like last night!',
      'وسنكون هناك نحيّيكِ في الصف الأول… تماماً كما فعلنا ليلة أمس!',
    ),
    speech(
      { x: 2, y: 46, maxW: 34, tail: 'bottom-right' },
      'Platform Zero doesn’t erase hearts—it reminds us why daylight is worth choosing.',
      'رصيف الصفر لا يمحو القلوب… بل يذكّرنا لماذا يستحق نور النهار أن نختاره.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 46 },
      'On the sunlit sill rested their father’s ticking silver watch, two recital tickets, a bridge watercolor, and a golden maple leaf.',
      'وعلى الطاولة المشمسة استقرّت ساعة أبيهما الفضية وتذكرتا الحفل ولوحة الجسر وورقة قيقبٍ ذهبية.',
    ),
  ],
};
