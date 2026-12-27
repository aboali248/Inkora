import { narr, speech, type StoryBubble } from './types';

/** Complete 4-chapter unified steampunk script for Iron Petal (17 unique pages). */
export const IRON_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: The Forbidden Gear (الترس المحظور) ─────────────────────────
  '/stories/iron-petal/images/01.webp': [
    narr(
      { x: 3, y: 23, maxW: 44 },
      'High above the smog-choked canals, every gear in Aether City belonged to the Guild—except one.',
      'فوق القنوات الغارقة بالدخان، كان كل ترسٍ في مدينة الأثير ملكاً للنقابة… باستثناء ترسٍ واحد.',
    ),
    speech(
      { x: 3, y: 59, maxW: 44, tail: 'top-left' },
      'One final spring tension… there! The Iron Petal finally hums.',
      'شدّة نابضٍ أخيرة… ها قد نجحت! البتلة الحديدية بدأت تنبض أخيراً.',
    ),
    narr(
      { right: 3, y: 56, maxW: 42 },
      'Steel petals sharp as razors—and a core that could unlock the entire city’s sky-grid.',
      'بتلاتٌ فولاذية أحدّ من النصل… وقلبٌ قادرٌ على فتح بوابات السماء للمدينة كلها.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'Before the lamp cooled, the Guild’s black-coat guards arrived at the door.',
      'وقبل أن يبرد المصباح، وصل حرس النقابة إلى باب الورشة.',
    ),
  ],
  '/stories/iron-petal/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'As Guild guards burst through the timber doors, Lina vaulted straight onto the brass rafters above.',
      'وما إن اقتحم حرس النقابة الباب حتى قفزت لينا بخفة نحو العوارض النحاسية في الأعلى.',
    ),
    speech(
      { right: 2, y: 2, maxW: 26, tail: 'bottom-left' },
      'Not today, gentlemen—this lotus isn’t for sale!',
      'ليس اليوم أيها السادة… هذه الزهرة ليست للبيع!',
    ),
    speech(
      { x: 2, y: 40, maxW: 38, tail: 'bottom-right' },
      'Seal the exits! Don’t let that clockmaker slip away with the prototype!',
      'أغلقوا المخارج! لا تدعوا صانعة الساعات تهرب بالاختراع!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'One quick twist on the pressure main—enjoy a warm cloud of workshop steam!',
      'دورةٌ سريعة لصمام البخار الرئيسي… استمتعوا بغيمة بخارٍ دافئة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'She jumped out the stained-glass window toward the canals—sound the airship alarm!',
      'لقد قفزت من النافذة نحو القنوات… أطلقوا إنذار المناطيد فوراً!',
    ),
  ],
  '/stories/iron-petal/images/03.webp': [
    narr(
      { x: 3, y: 22, maxW: 44 },
      'Escaping through the cellar tunnels, she remembered the night Master Gideon gave her the heart-gear.',
      'وبينما تفرّ عبر أنفاق القبو، تذكّرت الليلة التي سلّمها فيها المعلم غيديون الترس الرئيسي.',
    ),
    speech(
      { x: 3, y: 54, maxW: 44, tail: 'top-left' },
      'The Guild wants a weapon. Don’t let them touch it—carry this to the Grand Clocktower.',
      'النقابة تريدها سلاحاً. لا تدعيهم يمسّونها… أوصليها إلى برج الساعة الكبير.',
    ),
    narr(
      { right: 3, y: 33, maxW: 42 },
      'Through the brass lenses, the hidden blueprint locked straight onto the central spire.',
      'وعبر عدسات النظارة النحاسية، حدّدت الخريطة السرية موقع البرج المركزي بدقة.',
    ),
    speech(
      { x: 52, bottom: 3, maxW: 44, tail: 'top-left' },
      'Hold on, Master… by sunrise, the whole city’s going to look up.',
      'اطمئن أيها المعلم… مع شروق الشمس، سترفع المدينة كلها رأسها نحو السماء.',
    ),
  ],
  '/stories/iron-petal/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 32 },
      'Emerging onto the soaring brass viaduct, Lina beheld the Grand Clocktower rising through morning mist.',
      'ومع خروجها إلى الجسر النحاسي المعلّق، لاح أمامها برج الساعة الكبير شامخاً وسط الضباب.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 46, tail: 'top-right' },
      'Half a mile of rooftops and patrols between me and that clockface… let’s move.',
      'نصف ميلٍ من الأسطح والدوريات يفصلني عن واجهة الساعة… فلننطلق.',
    ),
    speech(
      { right: 2, y: 42, maxW: 40, tail: 'top-left' },
      'Every gear inside the Iron Petal is singing louder the closer we get.',
      'كل ترسٍ داخل البتلة الحديدية يزداد رنينه كلما اقتربنا من البرج.',
    ),
    narr(
      { right: 2, y: 52, maxW: 40 },
      'Overhead, three black Guild zeppelins lifted from the iron docks.',
      'وفي الأعلى ارتفعت ثلاثة مناطيد تابعة للنقابة من الأرصفة الحديدية.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Searchlights already sweeping the canals… I’ll have to reach the square before noon.',
      'الكشافات تمسح القنوات بالفعل… عليّ بلوغ الساحة قبل الظهيرة.',
    ),
  ],

  // ── Chapter 2: Sparks Over the Square (شررٌ فوق الساحة) ───────────────────
  '/stories/iron-petal/images/02.webp': [
    narr(
      { x: 3, y: 2, maxW: 36 },
      'By noon, Guild riflemen sealed every cobblestone lane beneath the clocktower.',
      'وعند الظهيرة، أغلق جنود النقابة بالبنادق كل زقاقٍ أسفل برج الساعة.',
    ),
    speech(
      { right: 3, y: 47, maxW: 34, tail: 'top-left' },
      'Want my prototype? Catch a little brass fireworks first!',
      'أتريدون اختراعي؟ تذوّقوا بعض الشرار النحاسي أولاً!',
    ),
    speech(
      { x: 3, y: 71, maxW: 32, tail: 'bottom-right' },
      'My eyes—she blinded the whole patrol! She’s climbing the roofs!',
      'عيني! لقد أعمت الدورية كلها! إنها تفرّ فوق الأسطح!',
    ),
  ],
  '/stories/iron-petal/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Across gleaming copper domes raced Lina while sunlight tore through rising clouds of steam.',
      'انطلقت لينا راكضةً فوق القباب النحاسية اللامعة بينما شقّ نور الشمس غيوم البخار.',
    ),
    speech(
      { x: 2, y: 20, maxW: 38, tail: 'top-right' },
      'Too slow on the ground—let’s see your boots keep up over the skyline!',
      'أنتم بطيئون على الأرض… لنرَ إن كنتم تلاحقونني فوق السحب!',
    ),
    narr(
      { x: 2, y: 40, maxW: 34 },
      'She caught a taut brass sky-tram cable and swung straight between twin airship beams.',
      'تعلّقت بكابل الترام النحاسي المشدود وتأرجحت ببراعة بين كشافي المناطيد.',
    ),
    speech(
      { x: 2, y: 54, maxW: 38, tail: 'top-right' },
      'Hold steady, Iron Petal—one clean leap onto the clocktower scaffolding!',
      'اثبتي يا بتلة الحديد… قفزةٌ واحدة نحو سقالات برج الساعة!',
    ),
    speech(
      { x: 42, y: 68, maxW: 40, tail: 'bottom-left' },
      'Full throttle, helmsman!! Intercept that girl before she breaches the clockface!',
      'بأقصى سرعة أيها القبطان!! اعترضوا تلك الفتاة قبل أن تبلغ واجهة الساعة!',
    ),
  ],
  '/stories/iron-petal/images/04.webp': [
    narr(
      { x: 2, bottom: 2, maxW: 21 },
      'Below the square, the city’s heart ticked louder.',
      'تحت الساحة، دقّ قلب المدينة بصوتٍ أعلى.',
    ),
    speech(
      { x: 26, y: 3, maxW: 22, tail: 'bottom-left' },
      'Every petal answers the tower!',
      'كل بتلةٍ تستجيب للبرج!',
    ),
    narr(
      { x: 52, bottom: 2, maxW: 22 },
      'Guild airships closed in overhead.',
      'اقتربت مناطيد النقابة من الأعلى.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 21, tail: 'top-left' },
      'Too late—I see the top.',
      'فات الأوان… إنني أرى القمة.',
    ),
  ],
  '/stories/iron-petal/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 31 },
      'While the airships circled the bridges, Lina climbed straight up the clockface.',
      'بينما تحلّق المناطيد فوق الجسور، تسلّقت لينا واجهة برج الساعة مباشرةً.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 31, tail: 'top-right' },
      'Thirty more feet to the bell chamber—don’t slip now!',
      'بضعة أمتارٍ فقط تفصلني عن غرفة الجرس… لا تنزلقي الآن!',
    ),
    narr(
      { right: 3, y: 40, maxW: 52 },
      'The Guild’s flagship banked hard toward the tower—seconds too slow.',
      'انعطفت سفينة النقابة مسرعةً نحو البرج… غير أنها تأخرت ثواني.',
    ),
    speech(
      { right: 3, y: 52, maxW: 44, tail: 'bottom-left' },
      'Look closely, Guild! The sky never belonged to you!',
      'انظروا جيداً يا نقابة! لم تكن هذه السماء ملكاً لكم قط!',
    ),
  ],

  // ── Chapter 3: The Sky-Gates Open (فتح بوابات السماء) ─────────────────────
  '/stories/iron-petal/images/07.webp': [
    speech(
      { x: 2, y: 24, maxW: 38, tail: 'top-left' },
      'Steady, Lina… the master gear is turning! Give them back their sky!',
      'اثبتي يا لينا… الترس الرئيسي يدور! أعيدي إليهم سماءهم!',
    ),
    speech(
      { x: 3, bottom: 16, maxW: 40, tail: 'top-right' },
      'Grapples won’t stop this swing—here comes the key to Aether City!',
      'لن توقفني خطاطيفكم… استعدوا لمفتاح مدينة الأثير!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Through shattering glass and roaring brass gears, Lina swung straight into the golden heart of the spire.',
      'وسط الزجاج المتناثر والتروس الذهبية الهادرة، اندفعت لينا مباشرةً نحو قلب البرج.',
    ),
  ],
  '/stories/iron-petal/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Inside the sunlit cathedral of bronze wheels, Lina sprang from spinning cog to cog toward the high crown.',
      'داخل بهو التروس البرونزية المشرق، قفزت لينا من ترسٍ دوّار إلى آخر نحو قمة البرج.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'The whole tower is vibrating in harmony—just one more leap to the master spindle!',
      'البرج كله يهتز بتناغمٍ مدهش… قفزةٌ أخيرة فقط نحو المحور الرئيسي!',
    ),
    speech(
      { right: 2, y: 24, maxW: 44, tail: 'top-right' },
      'Aim straight for the noon-crest, Lina! When the gears align, press it home!',
      'اتجهي مباشرةً نحو محور الظهيرة يا لينا! حين تصطف التروس اضغطي الزهرة بقوة!',
    ),
    narr(
      { right: 2, y: 36, maxW: 40 },
      'Guild grapplers dropped down through the dust—only to catch thin air and a fluttering scarf!',
      'هبط جنود النقابة بالحبال وسط الغبار الذهبي… لكنهم لم يقبضوا سوى على طرف وشاحها!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Blast it—she slipped past both lines! We can’t reach the spindle in time!',
      'تباً… لقد أفلتت من الخطين معاً! لن نصل إلى المحور في الوقت المناسب!',
    ),
  ],
  '/stories/iron-petal/images/06.webp': [
    speech(
      { right: 3, y: 24, maxW: 44, tail: 'top-left' },
      'Right into the master spindle… lock in, Iron Petal!',
      'في المحور الرئيسي تماماً… استقرّي يا بتلة الحديد!',
    ),
    narr(
      { x: 3, y: 57, maxW: 42 },
      'Steam roared through the tower as the golden lotus bloomed wide.',
      'هدر البخار في أرجاء البرج حين تفتّحت الزهرة الذهبية عن آخرها.',
    ),
    speech(
      { right: 3, y: 58, maxW: 43, tail: 'top-left' },
      'Impossible—every toll-gate across the skyline just unlocked at once!',
      'مستحيل… انفتحت كل بوابات السماء في المدينة دفعةً واحدة!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 48 },
      'Golden petals drifted over the waking city—the morning Aether City finally flew free.',
      'تطايرت البتلات الذهبية فوق المدينة المستيقظة… في أول صباحٍ لمدينة الأثير وهي حرة.',
    ),
  ],
  '/stories/iron-petal/images/12.webp': [
    narr(
      { right: 2, y: 2, maxW: 38 },
      'Above the cleared golden horizon, civilian gliders and bright balloons sailed through the open Sky-Gates.',
      'فوق الأفق الذهبي الصافي، حلّقت الطائرات الشراعية والمناطيد بحرية عبر بوابات السماء المفتوحة.',
    ),
    speech(
      { x: 2, y: 18, maxW: 36, tail: 'bottom-right' },
      'Look at all those wings rising over the river… the whole city remembered how to dream!',
      'انظر إلى كل تلك الأجنحة فوق النهر… لقد تذكّرت المدينة بأكملها كيف تحلم!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 34, tail: 'top-right' },
      'Your father would be proud of you today, Lina—you turned iron into sunrise.',
      'كان والدكِ ليفخر بكِ اليوم يا لينا… لقد حوّلتِ الحديد إلى شروق شمس.',
    ),
    speech(
      { x: 38, bottom: 2, maxW: 20, tail: 'top-left' },
      'The sky belongs to everyone now!',
      'صارت السماء للجميع الآن!',
    ),
  ],

  // ── Chapter 4: The Clockmaker's Garden (حديقة صانعة الساعات) ─────────────
  '/stories/iron-petal/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Weeks after the Sky-Gates opened, bright gliders filled Aether City’s sky—while a vine-choked glass dome slept beside the lower canal.',
      'وبعد أسابيع من فتح بوابات السماء، امتلأ الأفق بالطائرات الشراعية بينما رقدت قبة زجاجية قديمة قرب القناة السفلى.',
    ),
    speech(
      { x: 2, y: 26, maxW: 38, tail: 'top-right' },
      'Nobody has opened that old conservatory since the Guild fenced off the canal.',
      'لم يفتح أحدٌ تلك القبة الزجاجية القديمة منذ أن أغلقت النقابة القناة.',
    ),
    speech(
      { x: 28, y: 40, maxW: 22, tail: 'bottom-right' },
      'Miss Lina! I found this brass lotus key by the ivy gate!',
      'آنسة لينا! وجدت هذا المفتاح النحاسي عند البوابة!',
    ),
    speech(
      { right: 2, y: 54, maxW: 34, tail: 'top-left' },
      'Wait… those engraved petal-gears match my father’s blueprint!',
      'مهلاً… نقوش هذه البتلات تطابق مخطّط والدي تماماً!',
    ),
    narr(
      { x: 2, y: 66, maxW: 34 },
      'Pushing open the vine-draped iron doors, Lina stepped into dusty golden sunbeams.',
      'دفعت لينا الباب الحديدي المكسو باللبلاب وخطت وسط أشعة الشمس الذهبية.',
    ),
    speech(
      { x: 38, bottom: 2, maxW: 46, tail: 'top-left' },
      'A towering mechanical brass tree… Master Gideon, what was my father building here?!',
      'شجرةٌ نحاسية ميكانيكية شامخة… يا معلم غيديون، ماذا كان والدي يبني هنا؟!',
    ),
  ],
  '/stories/iron-petal/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Beneath the curving iron dome stood a silent bronze willow hung with closed crystal bud-lanterns.',
      'وتحت أضلاع القبة المقوّسة وقفت شجرة صفصافٍ برونزية صامتة تتدلى منها براعم بلورية مغلقة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'I remember now—your father designed a living Sun-Garden to wash the factory smog out of the canals!',
      'تذكّرت الآن… لقد صمّم والدكِ حديقة شمسٍ حية لتنقية القنوات من دخان المصانع!',
    ),
    speech(
      { x: 2, y: 58, maxW: 38, tail: 'top-right' },
      'Look at these sealed seed-jars and his botanical crest… he saved every flower species of the valley!',
      'انظري إلى جرار البذور المختومة وشعاره النباتي… لقد حفظ كل أزهار الوادي!',
    ),
    speech(
      { x: 52, y: 41, maxW: 28, tail: 'bottom-right' },
      'Master Gideon, look at the trunk—a recessed lotus socket for the Iron Petal!',
      'يا معلم غيديون، انظر إلى الجذع… تجويفٌ صُمِّم لبتلة الحديد!',
    ),
    narr(
      { x: 2, y: 69, maxW: 36 },
      'Drawn by the open doors, curious children and canal neighbors gathered softly along the glass.',
      'وبدافع الفضول، تجمّع أطفال الحي وسكان القناة عند النوافذ الزجاجية المشرقة.',
    ),
    speech(
      { x: 58, y: 68, maxW: 36, tail: 'bottom-left' },
      'Who wants to help us wake up Aether City’s lost Sky-Garden?!',
      'من يرغب في مساعدتنا على إيقاظ حديقة السماء المنسية في مدينة الأثير؟!',
    ),
  ],
  '/stories/iron-petal/images/15.webp': [
    narr(
      { right: 2, y: 2, maxW: 42 },
      'All morning, neighbors planted fresh rose saplings while Lina polished the great copper sun-mirrors overhead.',
      'طوال الصباح غرس الجيران شتلات الورد بينما لمّعت لينا مرايا الشمس النحاسية في الأعلى.',
    ),
    speech(
      { x: 2, y: 20, maxW: 30, tail: 'top-right' },
      'Hand up two more coiled springs, buddy—every mirror needs to shine like dawn!',
      'ناولني نابضين إضافيين يا بطل… يجب أن تلمع كل مرآةٍ كضوء الفجر!',
    ),
    speech(
      { x: 46, y: 44, maxW: 34, tail: 'bottom-left' },
      'Roof louvers unlocking now—watch the morning sun hit the prism leaves!!',
      'فتحات السقف تنفتح الآن… شاهدوا شمس الصباح تغمر الأوراق البلورية!!',
    ),
    narr(
      { x: 4, y: 62, maxW: 36 },
      'Dazzling golden beams flooded the dome as every crystal branch began to hum.',
      'تدفقت أشعة الذهب عبر القبة فأخذت الأغصان البلورية تهمس بالرنين.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Every gear is aligned and every spring is tuned—go on, Lina, set the heart in place.',
      'اصطفّت كل التروس وانسجمت النوابض… هيا يا لينا، ضعي القلب في مكانه.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 36, tail: 'top-left' },
      'This one is for you, Father… bloom, Iron Petal!',
      'هذه من أجلك يا أبي… تفتّحي يا بتلة الحديد!',
    ),
  ],
  '/stories/iron-petal/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 36 },
      'With a resonant chime, the golden lotus locked home—awakening every crystal lantern and marble fountain at once!',
      'وبرنينٍ عذب استقرّت الزهرة الذهبية فأضاءت البراعم البلورية وتدفقت النوافير في لحظةٍ واحدة!',
    ),
    speech(
      { right: 2, y: 2, maxW: 30, tail: 'bottom-left' },
      'It’s alive!! Even the bronze branches are singing in the sunlight!',
      'لقد استيقظت!! حتى الأغصان البرونزية تشدو في نور الشمس!',
    ),
    narr(
      { x: 2, y: 35, maxW: 42 },
      'Through the open glass dome floated rainbow mist and dozens of shimmering golden clockwork butterflies.',
      'ومن القبة المفتوحة صعد رذاذٌ قزحي وعشرات الفراشات النحاسية الذهبية نحو سماء المدينة.',
    ),
    speech(
      { right: 2, y: 57, maxW: 38, tail: 'top-left' },
      'Look out across the rooftops—the warm mist is clearing the last gray smoke!',
      'انظروا فوق الأسطح… الرذاذ الدافئ يبدّد آخر بقايا الدخان الرمادي!',
    ),
    speech(
      { x: 38, y: 68, maxW: 38, tail: 'bottom-right' },
      'Grandpa, look!! A golden clockwork butterfly landed right by our blooming window!',
      'جدي، انظر!! فراشةٌ ذهبية ميكانيكية تحلّق قرب نافذتنا المزهرة!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Along every cobblestone canal, green vines and laughter blossomed under clean blue skies.',
      'وعلى امتداد القنوات الحجرية، أزهرت الأغصان والضحكات تحت سماءٍ زرقاء صافية.',
    ),
  ],
  '/stories/iron-petal/images/17.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'Weeks later, living pink roses entwined the glowing brass willow beneath Aether City’s open sky-dome.',
      'وبعد أسابيع، تعانقت الورود الوردية الحية مع شجرة الصفصاف النحاسية تحت قبة السماء المفتوحة.',
    ),
    speech(
      { x: 34, y: 33, maxW: 36, tail: 'bottom-left' },
      'Look at all those families strolling through the fountains—not a single locked gate left!',
      'انظروا إلى العائلات تتنزه قرب النوافير… لم تبقَ بوابةٌ مغلقة واحدة!',
    ),
    speech(
      { x: 2, y: 42, maxW: 28, tail: 'bottom-left' },
      'Will you teach me how to build clockwork butterflies next, Miss Lina?!',
      'هل ستعلمينني كيف أصنع الفراشات النحاسية الآن يا آنسة لينا؟!',
    ),
    speech(
      { x: 2, bottom: 17, maxW: 42, tail: 'top-right' },
      'First thing tomorrow, apprentice—this city still has a hundred bright inventions waiting!',
      'غداً في الصباح الباكر يا تلميذي… فهذه المدينة ما زال ينتظرها مئة اختراعٍ مشرق!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 44 },
      'On Lina’s sunlit bench rested her goggles, lotus-key, a fresh pink rose, and one fluttering brass butterfly.',
      'وعلى طاولة لينا المشرقة استقرت نظارتها ومفتاح الزهرة ووردةٌ ندية وفراشةٌ نحاسية مضيئة.',
    ),
  ],
};
