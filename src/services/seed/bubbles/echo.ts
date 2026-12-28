import { narr, speech, type StoryBubble } from './types';

/** Complete 3-chapter script for Echo Protocol (11 unique pages). */
export const ECHO_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Ghost in the Core (شبحٌ في القلب) ──────────────────────────
  '/stories/echo-protocol/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 38 },
      'Unit-07 “Echo” had sat powered down in Hangar Four for eleven years.',
      'ظلّت الوحدة 07 «إيكو» مطفأةً في الحظيرة الرابعة طوال أحد عشر عاماً.',
    ),
    speech(
      { x: 3, y: 55, maxW: 44, tail: 'top-left' },
      'Hey, old partner… why did the base wake me at three in the morning?',
      'أهلاً يا شريكي القديم… لماذا أيقظتني القيادة عند الثالثة فجراً؟',
    ),
    speech(
      { right: 3, y: 54, maxW: 42, tail: 'top-right' },
      'Impossible—a live heartbeat on a dead core. And it’s calling my callsign.',
      'مستحيل… نبضٌ حي ينبعث من قلبٍ خامد، وينادي برمز ندائي!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 48 },
      'Without a single drop of fuel, Echo’s left optic burned blue.',
      'ومن دون قطرة وقودٍ واحدة، اشتعلت عين إيكو اليسرى بوهجٍ أزرق.',
    ),
  ],
  '/stories/echo-protocol/images/02.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'Command ordered Echo airlifted to the coastal scrapyard by sunrise.',
      'أمرت القيادة بنقل إيكو إلى مقبرة الخردة الساحلية عند شروق الشمس.',
    ),
    speech(
      { x: 3, y: 41, maxW: 46, tail: 'top-right' },
      'Controls are locked out! It’s rejecting my neural sync—who’s steering this thing?!',
      'أُقفلت أنظمة التحكم! إنه يرفض تزامني العصبي… من الذي يقود هذا العملاق؟!',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Echo tore free of the gantry clamps—and walked straight out of the base on its own.',
      'حطّم إيكو قيوده الفولاذية وحده… وخرج سائراً من القاعدة بإرادته.',
    ),
  ],
  '/stories/echo-protocol/images/03.webp': [
    narr(
      { x: 3, y: 2, maxW: 38 },
      'All night the runaway unit marched through the flooded old quarter, shedding sparks.',
      'طوال الليل سارت الوحدة الهاربة عبر الحي القديم الغارق والشرر يتطاير من كتفها.',
    ),
    speech(
      { x: 3, y: 54, maxW: 44, tail: 'top-right' },
      'Channel seven static… it’s repeating the old shelter coordinates!',
      'التشويش على القناة السابعة يكرّر إحداثيات الملجأ القديم!',
    ),
    narr(
      { x: 52, y: 55, maxW: 44 },
      'The red beacon stopped dead on the East River bridge.',
      'توقّفت الإشارة الحمراء تماماً عند جسر النهر الشرقي.',
    ),
    speech(
      { x: 2, y: 71, maxW: 26, tail: 'bottom-right' },
      'You weren’t running away, Echo… you sensed them coming back, didn’t you?',
      'لم تكن تهرب يا إيكو… لقد شعرت بعودتهم، أليس كذلك؟',
    ),
  ],

  // ── Chapter 2: Hold the Bridge (حماية الجسر) ──────────────────────────────
  '/stories/echo-protocol/images/04.webp': [
    narr(
      { x: 3, y: 24, maxW: 46 },
      'Seconds later, storm clouds split—and orbital hunter drones dove straight for the river bridge.',
      'بعد ثوانٍ، انشقّت غيوم العاصفة… وهبطت مسيّرات الهجوم المدارية نحو الجسر.',
    ),
    speech(
      { x: 3, y: 53, maxW: 42, tail: 'top-right' },
      'Hatch is open! All right, partner—let’s see if you still remember my hands.',
      'انفتحت القمرة! حسناً يا رفيقي… لنرَ إن كنت ما زلت تذكر يديّ.',
    ),
    speech(
      { x: 54, y: 55, maxW: 36, tail: 'top-right' },
      'Neural sync at one hundred percent! Shield arm up—protect the bridge!',
      'التزامن العصبي مئة بالمئة! ارفع الدرع… احمِ الجسر!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'The first barrage smashed against Echo’s armor—and the giant didn’t budge an inch.',
      'ارتطمت الضربة الأولى بدرع إيكو… ولم يتزحزح العملاق قيد أنملة.',
    ),
  ],
  '/stories/echo-protocol/images/05.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'After holding the bridge, Command had no choice—they cleared Hangar One for full orbital launch.',
      'بعد صمود الجسر، لم تجد القيادة بداً من فتح الحظيرة الأولى للإطلاق المداري الكامل.',
    ),
    speech(
      { right: 3, y: 26, maxW: 38, tail: 'top-right' },
      'The voice inside your core came from the orbital relay, Echo. We end the signal at the source.',
      'الصوت داخل قلبك قادمٌ من المحطة المدارية يا إيكو. سننهي الإشارة من مصدرها.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Every lock disengaged. Eleven years of silence ended with one countdown.',
      'انفكّت الأقفال كلها… وانتهى أحد عشر عاماً من الصمت بعدٍّ تنازلي واحد.',
    ),
  ],
  '/stories/echo-protocol/images/06.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'Launch window open—06:12. All thrusters at maximum burn.',
      'فُتحت نافذة الإطلاق عند السادسة واثنتي عشرة دقيقة، والمحركات بأقصى طاقتها.',
    ),
    speech(
      { x: 14, y: 26, maxW: 32, tail: 'bottom-right' },
      'Full thrust! Take us up, Echo!',
      'أقصى دفع! حلّق بنا يا إيكو!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Through smoke and blue sky, the retired giant answered the call one last time.',
      'عبر الدخان والسماء الزرقاء، لبّى العملاق المتقاعد النداء لآخر مرّة.',
    ),
  ],
  '/stories/echo-protocol/images/07.webp': [
    narr(
      { x: 3, y: 2, maxW: 36 },
      'Echo tore through the storm ceiling on twin pillars of cobalt fire.',
      'شقّ إيكو سقف العاصفة صاعداً فوق عمودين من اللهب الأزرق.',
    ),
    speech(
      { x: 53, y: 44, maxW: 38, tail: 'top-left' },
      'That voiceprint on my visor… Commander Kenji? You’re still in the relay!',
      'تلك البصمة الصوتية على شاشتي… القائد كينجي؟ ما زال صوتك في المحطة المدارية!',
    ),
    narr(
      { right: 3, y: 60, maxW: 35 },
      'Ahead over Earth’s dark curve loomed the dead orbital ring—pulsing blue.',
      'وأمامهما فوق انحناء الأرض، لاح المدار الميت ينبض بضوءٍ أزرق.',
    ),
  ],

  // ── Chapter 3: End of Transmission (نهاية الإرسال) ────────────────────────
  '/stories/echo-protocol/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'The relay’s automated guard woke at once—dozens of hunter drones weaving a web of blue lasers.',
      'استيقظ دفاع المحطة الآلي فوراً، فحاصرت عشرات المسيّرات الفضاء بشبكة ليزر زرقاء.',
    ),
    speech(
      { x: 52, y: 1, maxW: 38, tail: 'bottom-right' },
      'Hold the shield arm steady, Echo! Push straight through their crossfire!',
      'ثبّت الدرع يا إيكو! سنشقّ طريقنا مباشرةً وسط نيرانهم!',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 44 },
      'Not a single beam broke through the eleven-year-old plate.',
      'لم يخترق شعاعٌ واحد درع العملاق العتيق.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Target locked on the central broadcast spire—full burn!',
      'أُقفل الهدف على برج البث المركزي… أقصى سرعة!',
    ),
  ],
  '/stories/echo-protocol/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 28 },
      'Eleven years ago, Kenji promised she’d never fly Echo alone.',
      'قبل أحد عشر عاماً، وعدها كينجي ألا تقود إيكو وحدها أبداً.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 28, tail: 'top-right' },
      'Take care of this old giant when it’s your turn, Rei.',
      'اعتني بهذا العملاق العتيق حين يحين دوركِ يا راي.',
    ),
    speech(
      { x: 35, bottom: 2, maxW: 30, tail: 'top-left' },
      'I’m right here, Rei… finish the mission together.',
      'أنا معكِ يا راي… لنُتمّ المهمة معاً.',
    ),
    narr(
      { right: 2, y: 2, maxW: 28 },
      'With one thunderous breach, Echo smashed straight into the core.',
      'وباختراقٍ مدوٍّ، حطّم إيكو القبة ووصل إلى القلب.',
    ),
  ],
  '/stories/echo-protocol/images/10.webp': [
    speech(
      { x: 3, y: 2, maxW: 42, tail: 'bottom-right' },
      'Protocol complete—pull the rogue crystal free, Echo!',
      'اكتمل البروتوكول… انتزع نواة الإشارة المتمردة يا إيكو!',
    ),
    speech(
      { right: 2, y: 23, maxW: 36, tail: 'top-right' },
      'Goodbye, Commander… thank you for bringing us home.',
      'وداعاً أيها القائد… شكراً لأنك أعدتنا إلى الوطن سالمين.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 48 },
      'A silent cobalt wave swept across orbit—and every rogue drone powered down forever.',
      'اجتاحت موجةٌ زرقاء هادئة المدار بأكمله… فانطفأت كل المسيّرات المهاجمة إلى الأبد.',
    ),
  ],
  '/stories/echo-protocol/images/11.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'By afternoon, Unit-07 dropped gently through blue coastal clouds above cheering crowds.',
      'وعند العصر، هبطت الوحدة 07 بهدوء من السماء الزرقاء فوق تصفيق الحشود على الجسر.',
    ),
    speech(
      { x: 46, y: 41, maxW: 38, tail: 'bottom-left' },
      'You did good, old partner… no more alarms at three in the morning.',
      'أحسنت يا رفيقي القديم… لا مزيد من إنذارات الثالثة فجراً بعد اليوم.',
    ),
    narr(
      { x: 3, y: 70, maxW: 36 },
      'Fresh white flowers rested in the golden sunset of Hangar Four.',
      'استقرّت زهورٌ بيضاء ندية تحت شمس الغروب في الحظيرة الرابعة.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'The echo finally went quiet—and the retired giant slept in peace.',
      'سكن الصدى أخيراً… ونام العملاق المتقاعد في سلام.',
    ),
  ],

  // ── Chapter 4: Signal from the Deep (إشارةٌ من الأعماق) ───────────────────
  '/stories/echo-protocol/images/12.webp': [
    narr(
      { x: 25, y: 2, maxW: 46 },
      'Months later, a fierce coastal typhoon battered the sea-bridge outside Hangar Four while retired Unit-07 knelt beside fresh white flowers.',
      'وبعد أشهر، ضرب إعصارٌ ساحلي عاتٍ الجسر البحري خارج الحظيرة الرابعة بينما كانت الوحدة 07 تجثو بسكونٍ بجوار الزهور البيضاء.',
    ),
    speech(
      { x: 10, y: 21, maxW: 33, tail: 'bottom-right' },
      'Those waves are climbing straight over the pier wall… I hope every ferry made it back to port.',
      'الأمواج تعلو فوق جدار الرصيف بالفعل… أرجو أن تكون كل العبّارات قد عادت إلى الميناء بأمان.',
    ),
    speech(
      { x: 2, y: 58, maxW: 42, tail: 'top-right' },
      'Mayday on channel nine?! A passenger ferry lost engine power right beneath the collapsing East Bridge!',
      'نداء استغاثة على القناة التاسعة؟! عبّارة ركابٍ فقدت محركها تحت الجسر الشرقي الموشك على الانهيار!',
    ),
    narr(
      { right: 3, y: 48, maxW: 42 },
      'Towering dark waves slammed against the stranded white ferry as concrete bridge pillars groaned overhead.',
      'تلاطمت الأمواج الداكنة الشاهقة ضد العبّارة البيضاء العالقة بينما كانت أعمدة الجسر الخرسانية تئنّ فوقها.',
    ),
    narr(
      { x: 3, y: 71, maxW: 36 },
      'Before Rei could even reach the launch console, Echo’s weathered head lifted—and both eyes blazed warm amber-blue.',
      'وقبل أن تبلغ راي لوحة التشغيل، رفع إيكو رأسه العتيق وحده… وتوهّجت عيناه بضوءٍ كهرماني وأزرق دافئ.',
    ),
    speech(
      { right: 12, bottom: 2, maxW: 40, tail: 'top-right' },
      'You heard them too, old partner… you never could ignore a call for help, could you?',
      'لقد سمعتهم أنت أيضاً يا رفيقي القديم… لم تستطع يوماً تجاهل نداء استغاثة، أليس كذلك؟',
    ),
  ],
  '/stories/echo-protocol/images/13.webp': [
    narr(
      { x: 6, y: 4, maxW: 32 },
      'Skipping the weapons rack completely, Rei sealed her helmet inside the glowing blue cockpit.',
      'تجاوزت راي مخزن الأسلحة تماماً، وأغلقت خوذتها داخل القمرة الزرقاء المضيئة.',
    ),
    speech(
      { right: 6, y: 4, maxW: 32, tail: 'bottom-left' },
      'No rifles, no missiles today, Echo—only rescue cables, floodlights, and steady hands!',
      'لا بنادق ولا صواريخ اليوم يا إيكو… فقط كابلات إنقاذ وكشافات ضوء وأيدٍ ثابتة!',
    ),
    narr(
      { x: 6, y: 35, maxW: 36 },
      'Unit-07 rose to its full towering height, slinging heavy rescue lines over its scarred shoulder as twin chest beacons lit the rain.',
      'نهضت الوحدة 07 بكامل قامتها الشاهقة، معلّقةً حبال الإنقاذ الثقيلة على كتفها بينما شقّ كشافاها المضيئان ستار المطر.',
    ),
    speech(
      { x: 6, y: 56, maxW: 36, tail: 'top-right' },
      'Neural sync locked! Hold tight, everyone on that ferry—help is thirty seconds out!',
      'اكتمل التزامن العصبي! تمسّكوا جيداً أيها الركاب… النجدة ستصلكم خلال ثلاثين ثانية!',
    ),
    narr(
      { right: 6, y: 68, maxW: 40 },
      'Twin pillars of golden thruster fire roared out of Hangar Four as the giant streaked across the raging bay.',
      'انطلق عمودان هادران من اللهب الذهبي خارج الحظيرة الرابعة بينما اندفع العملاق فوق الخليج الهائج.',
    ),
    speech(
      { right: 6, bottom: 3, maxW: 40, tail: 'top-left' },
      'I see the broken bridge span ahead! Dropping straight into the surf, Echo!',
      'أرى امتداد الجسر المتصدّع أمامنا! سنهبط مباشرةً وسط الأمواج يا إيكو!',
    ),
  ],
  '/stories/echo-protocol/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Waist-deep in roaring typhoon swells, Echo braced one mighty arm beneath the cracking bridge pillar.',
      'وغارقاً حتى خصره في أمواج الإعصار الهادرة، سند إيكو ذراعه القوية أسفل عمود الجسر المتصدّع.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Take the wave on our armored back, partner! Don’t let a single drop swamp that ferry!',
      'تلقَّ الموجة بظهرنا المدرّع يا رفيقي! لا تدع موجةً واحدة تغرق تلك العبّارة!',
    ),
    narr(
      { x: 2, y: 42, maxW: 40 },
      'Bathed in warm golden floodlight, the giant lowered its weathered open palm gently beside the ferry rail.',
      'وتحت نور الكشاف الذهبي الدافئ، خفض العملاق كفّه الفولاذية العتيقة برفقٍ بمحاذاة حاجز العبّارة.',
    ),
    speech(
      { x: 2, y: 61, maxW: 40, tail: 'top-right' },
      'Step carefully onto his hand, children! He won’t let go until every last passenger reaches the seawall!',
      'اخطوا بهدوءٍ فوق كفّه يا صغار! لن يترككم حتى يبلغ آخر راكبٍ جدار الميناء بسلام!',
    ),
    speech(
      { x: 20, y: 75, maxW: 44, tail: 'bottom-right' },
      'All forty-two passengers safely ashore! Hehe… Commander Kenji would be smiling so wide right now!',
      'وصل جميع الركاب الاثنين والأربعين إلى الشاطئ بأمان! لا بد أن القائد كينجي يبتسم بفخرٍ الآن!',
    ),
    narr(
      { right: 7, bottom: 2, maxW: 38 },
      'Inside the cockpit, every stabilizer indicator glowed calm emerald green through the fading rain.',
      'وداخل القمرة، أضاءت مؤشرات التوازن كلها بأخضر زمردي هادئ وسط المطر المتلاشي.',
    ),
  ],
  '/stories/echo-protocol/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Golden morning broke over a calm bay as rescued families cheered along the sunlit pier.',
      'أشرق صباحٌ ذهبي صافٍ فوق خليجٍ متلألئ بينما هتفت العائلات الناجية بفرحٍ على الرصيف.',
    ),
    speech(
      { x: 2, y: 17, maxW: 38, tail: 'bottom-right' },
      'Thank you, Unit-07!! Thank you for saving our ferry!!',
      'شكراً لك يا وحدة 07!! شكراً لأنك أنقذت عبّارتنا!!',
    ),
    speech(
      { x: 8, y: 41, maxW: 34, tail: 'bottom-left' },
      'These white flowers are for your giant friend, Miss Pilot!',
      'هذه الزهور البيضاء لصديقك العملاق يا آنسة الطيارة!',
    ),
    speech(
      { right: 2, y: 41, maxW: 28, tail: 'bottom-left' },
      'Thank you, little buddy—he’s going to love them!',
      'شكراً لك يا بطلي الصغير… سيحبها كثيراً!',
    ),
    narr(
      { x: 2, y: 68, maxW: 36 },
      'Back inside Hangar Four, warm dawn light gleamed across fresh white blossoms and colorful children’s paper cranes.',
      'وبالعودة إلى الحظيرة الرابعة، تلألأ نور الفجر فوق الزهور البيضاء وعصافير الورق الملونة التي صنعها الأطفال.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'No longer a weapon of old wars, Unit-07 Echo stood watch over the coast as the gentle guardian of the bay.',
      'لم تعد الوحدة 07 إيكو سلاحاً لحروبٍ قديمة، بل صارت الحارس الأمين واللطيف لخليج المدينة.',
    ),
  ],
};
