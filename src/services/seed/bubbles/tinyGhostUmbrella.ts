import { narr, speech, type StoryBubble } from './types';

/** Expanded 2-chapter script for Umbrella for a Stray Ghost (9 unique pages, 5–6 Fus'ha sentences per page). */
export const TINY_GHOST_UMBRELLA_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: The Paper Helmet (الخوذة الورقية) ───────────────────────────
  '/stories/tiny-ghost-umbrella/images/01.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Nour hated June downpours—until two glowing eyes peeked out from beneath the wet hydrangeas.',
      'كانت نور تكره أمطار حزيران الغزيرة… حتى أطلت عينان مضيئتان من تحت أزهار الهيدرانجيا المبللة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Wait… is that a stray kitten shivering in the flowers?',
      'مهلاً… أهي قطةٌ صغيرة ترتجف وسط هذه الأزهار المبللة؟',
    ),
    narr(
      { right: 2, y: 42, maxW: 42 },
      'Something very small was shivering furiously beside the stone wall.',
      'كان ثمة كائنٌ بالغ الصغر يرتجف بشدة عند السور الحجري.',
    ),
    speech(
      { right: 2, y: 54, maxW: 42, tail: 'bottom-left' },
      'Halt, mortal! A noble paper-helmet samurai is merely… temporarily mislaid!',
      'توقّفي أيتها البشرية! إن الساموراي ذا الخوذة الورقية ليس تائهاً… بل ضلّ طريقه مؤقتاً فحسب!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 46, tail: 'top-right' },
      'Right… well, climb under my umbrella before you dissolve, little warrior.',
      'حسناً… ادخل تحت مظلتي قبل أن تذوب في المطر أيها المحارب الصغير.',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/02.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Perched proudly atop Nour’s shoulder, the tiny phantom pointed his wooden sword up the rainy street.',
      'اعتلى الشبح الصغير كتف نور بفخر، مشيراً بسيفه الخشبي نحو الشارع الممطر.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Forward march! My hilltop shrine lies just beyond the sweet-bun kingdom!',
      'تقدّمي للأمام! معبدي فوق التل يقع خلف مملكة الفطائر الساخنة مباشرةً!',
    ),
    speech(
      { x: 2, y: 42, maxW: 38, tail: 'bottom-right' },
      'Hold on—are we escorting a lost warrior home or going on a snack tour?',
      'مهلاً… أُنرافق محارباً تائهاً إلى بيته أم خرجنا في جولةٍ للحلويات؟',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 38, tail: 'top-right' },
      'Whoa… golden steamed buns! A samurai cannot fight on an empty spirit!',
      'يا للروعة… فطائر ذهبية ساخنة! لا يستطيع المحارب السير بروحٍ جائعة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 48, tail: 'top-right' },
      'Two sweet buns, please—uh, yes, I’m talking to my shoes, thank you!',
      'فطيرتان من فضلكِ… نعم، أنا أحدث حذائي فحسب، شكراً جزيلاً!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/03.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Up the misty cedar slope, warm amber shrine lanterns glowed through the raindrops.',
      'وأعلى منحدر الأرز الضبابي، تلألأت فوانيس المعبد الدافئة وسط قطرات المطر.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'There! Up the mossy lantern steps—my home is right at the top!',
      'هناك! أعلى الدرج الحجري المضاء بالفوانيس… بيتي فوق القمة مباشرةً!',
    ),
    speech(
      { x: 2, y: 60, maxW: 36, tail: 'top-right' },
      'Kotaro!! You’re back! We searched every puddle on the mountain for you!',
      'كوتارو!! لقد عدت! بحثنا عنك عند كل بركة ماءٍ في الجبل!',
    ),
    speech(
      { right: 2, y: 64, maxW: 38, tail: 'bottom-left' },
      'Our deepest gratitude, kind girl in the yellow coat—may clear skies follow you!',
      'جزيل شكرنا لكِ أيتها الفتاة الطيبة ذات المعطف الأصفر… لترافقكِ السماء الصافية دوماً!',
    ),
    narr(
      { x: 2, bottom: 1, maxW: 46 },
      'As golden fireflies danced around the little shrine, the rain softened to a whisper.',
      'ومع رقص اليراعات الذهبية حول المعبد الصغير، خفّ المطر حتى غدا همساً.',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/04.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Moments later, the clouds parted—and a bright rainbow arched over the sunlit shrine hill.',
      'وبعد لحظات، انقشعت الغيوم… ورسم قوس قزحٍ مشرق قوسه فوق تل المعبد.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Farewell, tall guardian of the yellow umbrella! Remember to eat sweet buns!',
      'وداعاً يا حارسة المظلة الصفراء الطويلة! ولا تنسي تناول الفطائر الساخنة!',
    ),
    speech(
      { right: 2, y: 51, maxW: 42, tail: 'top-left' },
      'Stay out of the puddles next time, little samurai!',
      'ابتعد عن برك الماء في المرّة القادمة أيها الساموراي الصغير!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 40, tail: 'top-right' },
      'Huh… maybe June rainstorms aren’t so terrible after all.',
      'همم… ربما لم تعد أمطار حزيران سيئةً إلى ذلك الحد.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'On her umbrella handle sparkled a tiny golden origami helmet—a thank-you for sharing the rain.',
      'وعلى مقبض مظلتها تلألأت خوذةٌ ورقية ذهبية صغيرة… هدية شكرٍ لمشاركتها المطر.',
    ),
  ],

  // ── Chapter 2: Festival of Paper Lanterns (مهرجان الفوانيس الورقية) ───────
  '/stories/tiny-ghost-umbrella/images/05.webp': [
    narr(
      { right: 2, y: 2, maxW: 44 },
      'One warm rainy evening weeks later, the tiny golden origami charm on Nour’s umbrella suddenly began to glow!',
      'في مساءٍ صيفي ممطر بعد أسابيع، أضاءت تعليقة الخوذة الذهبية على مظلة نور فجأةً!',
    ),
    speech(
      { right: 2, y: 46, maxW: 42, tail: 'top-left' },
      'Whoa—it’s ringing like a tiny bell! Wait… is someone calling me from the hilltop?',
      'يا للعجب… إنها ترنّ كجرسٍ صغير! مهلاً… أيناديني أحدٌ من فوق التل؟',
    ),
    speech(
      { x: 2, y: 57, maxW: 40, tail: 'bottom-right' },
      'Emergency summons, Captain Nour!! The samurai clan needs your yellow-coat reinforcements!',
      'نداءٌ عاجل يا قائدة نور!! عشيرة الساموراي تحتاج إلى نجدة معطفكِ الأصفر فوراً!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Kotaro?! You’re wearing a festival sash—what happened up at the shrine?',
      'كوتارو؟! أنت ترتدي وشاح المهرجان… ماذا حدث فوق المعبد؟',
    ),
    narr(
      { right: 2, y: 57, maxW: 38 },
      'Kotaro held up a soggy dark paper lantern with drooping cheeks.',
      'رفع كوتارو فانوساً ورقياً مبتلاً وقد ارتسم الحزن على وجهه الصغير.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'The rain doused every lantern for tonight’s Moon Parade—without lights, the little spirits can’t march!',
      'أطفأ المطر جميع فوانيس موكب القمر الليلة… ومن دون أضواء لن يستطيع الأشباح الصغار السير!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Atop the cedar hill, dozens of tiny blue spirits darted around dark, rain-soaked bamboo stands.',
      'وعند قمة التل، كانت عشرات الأرواح الزرقاء الصغيرة تحوم بقلق حول فوانيس الخيزران المطفأة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Oh dear! The full moon rises in one hour and every single lantern is soaked through!',
      'يا للمصيبة! سيطلع البدر بعد ساعةٍ واحدة، وقد تبلّل كل فانوسٍ تماماً!',
    ),
    speech(
      { x: 2, y: 34, maxW: 36, tail: 'bottom-right' },
      'Don’t worry, everyone—move the dry lanterns under my big clear umbrella!',
      'لا تقلقوا جميعاً… انقلوا الفوانيس الجافة تحت مظلتي الشفافة الكبيرة!',
    ),
    speech(
      { right: 2, y: 34, maxW: 38, tail: 'bottom-left' },
      'You heard the tall guardian! Form a bucket brigade beneath the magic clear dome!',
      'سمعتم الحارسة الطويلة! شكّلوا صفاً منظماً تحت القبة الشفافة السحرية!',
    ),
    narr(
      { x: 2, y: 67, maxW: 34 },
      'Even better—Nour pulled a bright stack of waxed origami sheets from her school bag!',
      'والأجمل من ذلك… أخرجت نور رزمةً ملونة من أوراق الأوريغامي المقاومة للماء من حقيبتها!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Tonight we’re folding waterproof lotus lanterns—bright enough to shine straight through the rain!',
      'الليلة سنطوي فوانيس لوتسٍ ورقية مقاومة للماء… تضيء بجمالٍ وسط المطر!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/07.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Sheltered under the wooden shrine eaves, Nour taught twenty giggling spirits how to fold lotus petals.',
      'وتحت سقف المعبد الخشبي الدافئ، علّمت نور عشرين شبحاً ضاحكاً كيفية طيّ بتلات اللوتس الورقية.',
    ),
    speech(
      { x: 2, y: 56, maxW: 44, tail: 'top-right' },
      'Fold all four corners toward the center—hey, who put a pink lotus on their head like a hat?!',
      'اطووا الزوايا الأربع نحو المنتصف… مهلاً، من وضع زهرة اللوتس فوق رأسه كقبعة؟!',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Behold my secret samurai technique—Spirit Lantern Spark, ignite!!',
      'شاهدوا تقنيتي الساموراي السرية… شرارة فانوس الأرواح، اشتعلي!!',
    ),
    narr(
      { right: 2, y: 49, maxW: 40 },
      'One by one, glowing pink, amber, and sky-blue paper lotuses floated up into the gentle drizzle.',
      'وواحدةً تلو الأخرى، ارتفعت فوانيس اللوتس الوردية والذهبية والسماوية برشاقة وسط الرذاذ.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Look at the puddles—the whole shrine floor turned into a mirror of floating stars!',
      'انظروا إلى برك المطر… تحوّلت ساحة المعبد بأكملها إلى مرآةٍ من النجوم الطافية!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Not a single raindrop could dim their warm origami glow.',
      'ولم تستطع قطرة مطرٍ واحدة أن تُطفئ بريق فوانيسهم الدافئ.',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'As the silver full moon broke through the clouds, the grand Moon Parade began beneath a glowing archway!',
      'ومع إشراق البدر الفضي بين الغيوم، انطلق موكب القمر الكبير تحت البوابة المضيئة!',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'Boom-boom-tat! Forward march, origami brigade—the festival is saved!!',
      'دوم-دوم-تا! تقدّموا يا فرقة الأوريغامي… لقد أنقذنا المهرجان!!',
    ),
    speech(
      { right: 2, y: 34, maxW: 32, tail: 'bottom-left' },
      'A glowing festival sweet-bun?! Thank you so much, Grandmothers!',
      'فطيرة مهرجانٍ ساخنة مضيئة؟! شكراً جزيلاً لكما يا جدّتَي المعبد!',
    ),
    speech(
      { x: 2, y: 58, maxW: 36, tail: 'top-right' },
      'Every paper lantern tonight carries your kindness, dear child.',
      'كل فانوسٍ ورقي يضيء الليلة يحمل أثر طيبتكِ يا بنيّتنا العزيزة.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'Best summer mission ever, Captain Nour—same festival next June?!',
      'أروع مهمةٍ صيفية على الإطلاق يا قائدة نور… نلتقي في مهرجان حزيران القادم؟!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Deal, little samurai! I’ll bring twice as much colorful origami paper!',
      'اتفقنا أيها الساموراي الصغير! وسأحضر معي ضِعف أوراق الأوريغامي الملونة!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Hundreds of golden and rose paper lanterns drifted gently over the sleeping town beneath the moon.',
      'حلّقت مئات الفوانيس الورقية الذهبية والوردية بهدوء فوق البلدة النائمة تحت ضوء القمر.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Guard your clear umbrella well, Captain Nour—until the next rainy adventure!',
      'احفظي مظلتكِ الشفافة جيداً يا قائدة نور… حتى مغامرتنا الممطرة القادمة!',
    ),
    speech(
      { x: 2, y: 32, maxW: 36, tail: 'bottom-right' },
      'Goodnight, Kotaro! Don’t eat all the sweet buns before sunrise!',
      'تصبح على خير يا كوتارو! ولا تأكل جميع الفطائر الساخنة قبل الشروق!',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 46, tail: 'top-right' },
      'Wait… now I’m actually hoping it rains again tomorrow afternoon!',
      'مهلاً… صرت الآن أتمنى فعلاً أن تمطر السماء غداً بعد الظهر!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 48 },
      'At dawn, two golden charms glinted on Nour’s umbrella handle: one samurai helmet and one tiny glowing lantern.',
      'وعند الفجر، تلألأت تعليقتان ذهبيتان على مقبض مظلة نور: خوذة ساموراي وفانوسٌ صغير مضيء.',
    ),
  ],

  // ── Chapter 3: The First Snowdrop Spirit (زائر الثلج الأول) ────────────────
  '/stories/tiny-ghost-umbrella/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'When the year’s first gentle snowfall dusted the hillside lane, Nour’s golden origami charms chimed warmly.',
      'حين نثر أول ثلجٍ هادئ رذاذه فوق الزقاق الجبلي، رنّت تعليقتا مظلة نور بضياءٍ دافئ.',
    ),
    speech(
      { x: 2, y: 24, maxW: 40, tail: 'top-right' },
      'Huh? Both charms are glowing at once—are you hiding near the cedar steps again, Kotaro?!',
      'أوه؟ التعليقتان تضيئان معاً… هل تختبئ قرب درجات الأرز مجدداً يا كوتارو؟!',
    ),
    narr(
      { x: 2, y: 35, maxW: 42 },
      'Out from behind a snowy cedar popped Kotaro—guiding a tiny round snow-bunny wearing a maple leaf!',
      'ومن خلف شجرة أرزٍ مكسوّة بالثلج أطلّ كوتارو… يقود أرنب ثلجٍ صغيراً يعتمر ورقة قيقب!',
    ),
    speech(
      { x: 2, y: 54, maxW: 38, tail: 'top-right' },
      'Captain Nour! This little winter spirit tumbled off the first snow-cloud and got left behind!',
      'يا قائدة نور! سقط هذا الروح الشتوي من أول غيمة ثلجٍ وتاه عن رفاقه!',
    ),
    speech(
      { x: 2, y: 69, maxW: 38, tail: 'bottom-left' },
      'Look how wistfully he’s staring up at that drifting snow-cloud above the shrine…',
      'انظر كيف يتأمّل بحزنٍ تلك الغيمة الثلجية المبتعدة فوق المعبد…',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Don’t be sad, little snowdrop—climb under my umbrella and we’ll carry you right to the hilltop!',
      'لا تحزن يا زائر الثلج الصغير… ادخل تحت مظلتي وسنوصلك مباشرةً إلى قمة التل!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Up the snowy lantern-lit shrine steps marched the trio, with the cozy snow-bunny perched atop Nour’s yellow hood.',
      'صعد الثلاثة درجات المعبد المضاءة بالفوانيس، وقد جلس أرنب الثلج الصغير بدفء فوق قبعة نور الصفراء.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 48, tail: 'top-right' },
      'Forward march, winter escort! Hold tight up there, little bunny!',
      'تقدّموا للأمام يا فرقة الشتاء! تشبّث جيداً في الأعلى أيها الأرنب الصغير!',
    ),
    narr(
      { right: 2, y: 2, maxW: 40 },
      'At the red torii gate, a playful frosty gust swept the bunny floating skyward like a soap bubble!',
      'وعند بوابة المعبد الحمراء، رفعت هبّة ريحٍ مرحة الأرنب الصغير ليحلق كفقاعة صابون!',
    ),
    speech(
      { right: 2, y: 29, maxW: 26, tail: 'top-left' },
      'Whoa—the wind lifted him! Hold on!',
      'يا إلهي… رفعته الريح! تمسّك جيداً!',
    ),
    speech(
      { right: 2, y: 42, maxW: 38, tail: 'bottom-left' },
      'Leave it to me!! Golden Lantern Lasso—catch!!',
      'دعي الأمر لي!! حبل الفانوس الذهبي… التقطه!!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Nice catch, Kotaro! Aim straight for my clear umbrella—I’ve got you both!',
      'إمساكٌ رائع يا كوتارو! اهبطا مباشرةً نحو مظلتي الشفافة… سألتقطكما معاً!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/12.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'Boing! Both tiny spirits bounced softly off Nour’s clear umbrella in a giggling shower of sparkling snowflakes!',
      'قفز الصغيران برفق فوق المظلة الشفافة وسط رذاذٍ ضاحك من ندف الثلج المتلألئة!',
    ),
    speech(
      { right: 2, y: 28, maxW: 36, tail: 'bottom-left' },
      'Since the wind stole your maple leaf, let’s fold you a brand-new golden origami snowflake crown!',
      'بما أن الريح أخذت ورقة القيقب، فلنطوِ لك تاج ندفة ثلجٍ ذهبياً جديداً من الورق!',
    ),
    speech(
      { x: 2, y: 42, maxW: 32, tail: 'bottom-right' },
      'Ooh, shiny!! And we brought warm sweet-buns for everyone!',
      'يا للجمال!! وقد أحضرنا فطائر دافئة للجميع!',
    ),
    narr(
      { x: 2, y: 74, maxW: 38 },
      'Crowned in origami gold, the overjoyed snow-bunny spun upward—summoning glowing star-shaped snowflakes across the dark pines!',
      'وما إن ارتدى التاج الورقي الذهبي، حتى دار أرنب الثلج فرحاً فأنزل ثلجاً مضيئاً كالنجوم فوق أشجار الأرز!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Look up, everyone—his sparkling snow-song is calling his mother-cloud right back to our hill!',
      'انظروا إلى الأعلى جميعاً… أغنية ثلجه المضيئة تنادي غيمته الأم للعودة إلى تلّنا!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/13.webp': [
    narr(
      { right: 2, y: 2, maxW: 42 },
      'While waiting for the silver snow-cloud, the whole shrine courtyard bloomed with tiny glowing snow-lanterns and snowmen!',
      'وبانتظار الغيمة الفضية، تزيّنت ساحة المعبد كلها بعشرات فوانيس الثلج المضيئة ورجال الثلج الصغار!',
    ),
    speech(
      { x: 2, y: 54, maxW: 44, tail: 'top-right' },
      'Warm cocoa, glowing snow-domes, and twenty giggling ghosts—winter might be my favorite season now!',
      'مشروبٌ دافئ وقباب ثلجٍ مضيئة وعشرون شبحاً ضاحكاً… ربما صار الشتاء فصلي المفضل الآن!',
    ),
    speech(
      { right: 2, y: 55, maxW: 42, tail: 'top-left' },
      'Look at our little snow-bunny building tiny snowmen before his ride arrives!',
      'انظروا إلى أرنب الثلج الصغير وهو يبني رجال ثلجٍ صغاراً قبل وصول غيمته!',
    ),
    narr(
      { x: 2, y: 66, maxW: 42 },
      'A gentle silver mother-cloud drifted down to cradle the crowned little bunny home.',
      'وهبطت غيمةٌ فضية حنون لتحمل الأرنب الصغير المتوّج برفق نحو السماء.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Thank you for keeping me warm, friends! I’ll send gentle snow every winter!',
      'شكراً لدفئكم يا أصدقائي! سأرسل إليكم ثلجاً لطيفاً في كل شتاء!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'He left this golden snowflake charm for your umbrella, Captain Nour—three seasons of magic together!',
      'ترك لكِ تعليقة ندفة الثلج الذهبية هذه لمظلتكِ يا قائدة نور… ثلاثة فصولٍ من السحر معاً!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Beneath floating warm lanterns and gentle starlit snow, Nour headed happily down the lantern steps toward home.',
      'وتحت الفوانيس الطافية والثلج الهادئ، نزلت نور درجات المعبد بسعادة في طريقها إلى البيت.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Safe journey down the hill, Captain Nour! Next spring we’ll chase cherry blossoms together!',
      'رحلةً آمنة يا قائدة نور! وفي الربيع القادم سنطارد أزهار الكرز معاً!',
    ),
    speech(
      { x: 2, bottom: 28, maxW: 46, tail: 'top-right' },
      'You bet, Kotaro! Keep your paper helmet dry and save me a warm sweet-bun!',
      'بكل تأكيد يا كوتارو! حافظ على خوذتك الورقية جافة واحتفظ لي بفطيرةٍ ساخنة!',
    ),
    speech(
      { x: 2, bottom: 15, maxW: 46, tail: 'top-right' },
      'Rain or shine or falling snow… sharing an umbrella makes every storm bright.',
      'مطراً كان أم شمساً أم ثلجاً… مشاركة المظلة تجعل كل عاصفةٍ مشرقة.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 48 },
      'By morning windowlight shone three golden charms on one clear handle: helmet, lantern, and winter snowflake.',
      'وعند نافذة الصباح تلألأت ثلاث تعليقاتٍ ذهبية على مقبض المظلة: الخوذة والفانوس وندفة الشتاء.',
    ),
  ],

  // ── Chapter 4: The Cherry-Blossom Rain (مطر أزهار الكرز) ──────────────────
  '/stories/tiny-ghost-umbrella/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'When spring sun-showers awakened the cherry trees, Nour hurried up the petal-strewn steps to meet Kotaro.',
      'ومع هطول مطر الربيع فوق أزهار الكرز، صعدت نور درجات المعبد المكسوة بالبتلات للقاء كوتارو.',
    ),
    speech(
      { x: 2, y: 39, maxW: 34, tail: 'top-right' },
      'Captain Nour! This shy blossom spirit tore its petal umbrella in the spring gust!',
      'يا قائدة نور! مزّقت ريح الربيع مظلة زائر أزهار الكرز الصغير هذا!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Don’t worry, little one—let’s fold you a sturdy pink-and-gold origami sakura umbrella!',
      'لا تقلق أيها الصغير… سنطوي لك مظلة كرزٍ ورقية وردية وذهبية متينة!',
    ),
    narr(
      { right: 2, y: 55, maxW: 38 },
      'Crowned in its gleaming new paper umbrella, the overjoyed sakura sprite spun sparkling petals across the shrine!',
      'وما إن ارتدى مظلته الورقية الجديدة حتى دار الصغير فرحاً ناثراً بتلات الكرز المتلألئة في الساحة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Look at him twirl, Kotaro—he’s summoning a whole rainbow of cherry-blossom rain!',
      'انظر إليه وهو يدور يا كوتارو… إنه يصنع مطراً مبهجاً من أزهار الكرز!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'Beneath a sunlit tunnel of pink cherry branches, Nour led a merry parade of shrine spirits carrying blossom lanterns.',
      'وتحت نفقٍ مشمس من أغصان الكرز، قادت نور موكباً مرحاً من الأرواح الصغيرة بفوانيسها الوردية.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Forward march, spring parade! Pinwheels high and paper lanterns glowing!',
      'تقدّموا يا موكب الربيع! ارفعوا الدوّارات الورقية وأضيئوا الفوانيس!',
    ),
    narr(
      { right: 2, y: 35, maxW: 42 },
      'On the sunlit veranda overlooking town, spirits floated paper boats while Nour shared sweet pink sakura treats.',
      'وعلى الشرفة المطلة على البلدة، أطلقت الأرواح قوارب ورقية بينما تقاسمت نور معهم حلوى الكرز.',
    ),
    speech(
      { x: 2, y: 53, maxW: 40, tail: 'top-right' },
      'Warm tea and sakura mochi for everyone—save one sweet bun for General Kotaro!',
      'شايٌ دافئ وحلوى الكرز للجميع… واحتفظوا بفطيرةٍ للقائد كوتارو!',
    ),
    speech(
      { x: 2, y: 68, maxW: 38, tail: 'bottom-right' },
      'Look—he tied a golden cherry-blossom charm beside our helmet, lantern, and snowflake!',
      'انظر… علّق تعليقة زهرة كرزٍ ذهبية إلى جوار الخوذة والفانوس وندفة الشتاء!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Four golden charms for four unforgettable seasons under one clear umbrella!',
      'أربع تعليقاتٍ ذهبية لأربعة فصولٍ لا تُنسى تحت مظلةٍ شفافةٍ واحدة!',
    ),
  ],
  '/stories/tiny-ghost-umbrella/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Beneath violet spring twilight, glowing paper lanterns drifted skyward amid swirling pink cherry petals.',
      'وتحت غسق الربيع البنفسجي، ارتفعت الفوانيس الورقية المضيئة نحو السماء وسط دوّامةٍ من بتلات الكرز.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Until the next raindrop falls, Captain Nour—your shrine guard stands ever ready!',
      'حتى تهطل قطرة المطر القادمة يا قائدة نور… سيبقى حرس المعبد دائماً على أهبة الاستعداد!',
    ),
    speech(
      { x: 2, y: 21, maxW: 38, tail: 'bottom-right' },
      'Wave goodbye to our little pink friend too—we’ll bring twice as many treats next time!',
      'لوّحوا بالوداع لصديقنا الوردي الصغير أيضاً… سأحضر ضعف الحلوى في المرة القادمة!',
    ),
    speech(
      { x: 2, bottom: 14, maxW: 48, tail: 'top-right' },
      'Rain, autumn lanterns, winter snow, or cherry blossoms… every sky feels warmer with friends.',
      'مطراً أم فوانيس خريفٍ أم ثلجاً أم أزهار كرز… كل سماءٍ تبدو أدفأ بصحبة الأصدقاء.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 52 },
      'By the sunlit spring window shone four golden charms on one clear handle: blossom, helmet, lantern, and snowflake.',
      'وعند نافذة الربيع المشمسة تلألأت أربع تعليقاتٍ ذهبية: زهرة الكرز والخوذة والفانوس وندفة الثلج.',
    ),
  ],
};
