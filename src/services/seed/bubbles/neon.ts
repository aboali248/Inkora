import { narr, speech, type StoryBubble } from './types';

/** Complete 3-chapter script for Neon Requiem (12 unique pages). */
export const NEON_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: The Unopened Chip (الشريحة المحظورة) ───────────────────────
  '/stories/neon-requiem/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'In District Nine, memories are bought, edited, and erased by the hour—and nobody asks whose life was wiped.',
      'في الحي التاسع، تُباع الذكريات وتُمحى بالساعة… ولا أحد يسأل عن صاحب تلك الحياة.',
    ),
    speech(
      { x: 3, y: 32, maxW: 44, tail: 'bottom-right' },
      'Client paid double for tonight’s drop. Wipe the chip before dawn—and don’t look inside.',
      'دفع العميل الضعف لمهمة الليلة. امسحي الشريحة قبل الفجر… وإيّاكِ أن تفتحيها.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Rule one of a memory courier: never peek inside a client’s head—especially when a corporate hunter is tailing you.',
      'القاعدة الأولى لساعي الذكريات: لا تتسلل أبداً إلى عقل عميل… خاصةً حين يتعقبك صيّاد الشركة.',
    ),
  ],
  '/stories/neon-requiem/images/04.webp': [
    narr(
      { x: 3, y: 2, maxW: 45 },
      'Sora broke rule one. The chip’s header pointed straight back to Mnemos Clinic.',
      'لكن سورا كسرت القاعدة. فقد قادها توقيع الشريحة مباشرةً إلى عيادة نيموس.',
    ),
    speech(
      { x: 3, y: 31, maxW: 44, tail: 'bottom-right' },
      'One quick check on the header… wait—that neural signature is mine!',
      'نظرةٌ سريعة على العنوان فقط… لحظة! هذه البصمة العصبية لي أنا!',
    ),
    narr(
      { right: 3, y: 55, maxW: 42 },
      'The back door recognized her thumbprint—as if she’d walked these halls before.',
      'تعرّف الباب الخلفي على بصمتها… كأنها سارت في هذه الممرات من قبل.',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 42, tail: 'top-left' },
      'Why am I crying over a voice I don’t even remember?',
      'لماذا أبكي إذن على صوتٍ لا أذكره أصلاً؟',
    ),
  ],
  '/stories/neon-requiem/images/07.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'Beneath the clinic lay Mnemos’s cold-storage vault—guarded by crisscrossing laser grids.',
      'أسفل العيادة يمتدّ قبو أرشيف نيموس السري… محروساً بشبكات ليزر متقاطعة.',
    ),
    speech(
      { x: 34, y: 31, maxW: 38, tail: 'bottom-left' },
      'Keep low… one millimeter off and every turret wakes up.',
      'انخفضي جيداً… خطأٌ بمليمترٍ واحد وسيستيقظ كل مدفعٍ هنا.',
    ),
    narr(
      { x: 3, y: 51, maxW: 25 },
      'In the sealed tray sat one wiped dossier—her face beside a smiling stranger.',
      'في الدرج المختوم ملفٌ محذوف… صورتها بجانب شابٍ يبتسم.',
    ),
    speech(
      { right: 3, y: 80, maxW: 38, tail: 'bottom-left' },
      'Red strobes already?! Minho… that’s his name! Hold on—I’m getting us out!',
      'انطلق الإنذار بالفعل؟! مينهو… هذا اسمه! اصمد، سأخرج بهذا الملف!',
    ),
  ],
  '/stories/neon-requiem/images/02.webp': [
    narr(
      { x: 3, y: 21, maxW: 42 },
      'Above the rain, the corporation’s towers broadcast stolen dreams on every screen.',
      'فوق المطر، تعرض أبراج الشركة أحلاماً مسروقة على كل شاشة.',
    ),
    speech(
      { x: 3, y: 56, maxW: 42, tail: 'top-right' },
      'Found the master ledger… they didn’t delete my past—they bottled it and sold it!',
      'وجدت السجل الرئيسي… لم يحذفوا ماضيّ، بل عبّؤوه وباعوه!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'The moment she stepped into the alley, two tall shadows blocked the street.',
      'وما إن خطت نحو الزقاق، حتى سدّ ظلّان طويلان الطريق أمامها.',
    ),
  ],
  '/stories/neon-requiem/images/08.webp': [
    narr(
      { right: 3, y: 2, maxW: 42 },
      'Alarms roared across the skyline as Sora vaulted straight over the elevated monorail.',
      'دوّت صفارات الإنذار في الأفق بينما وثبت سورا فوق القطار المعلّق.',
    ),
    speech(
      { x: 3, y: 57, maxW: 42, tail: 'top-right' },
      'Drop the dossier, courier! That file belongs to Mnemos!',
      'ألقِ الملف أيتها الساعية! ذلك السجل ملكٌ لشركة نيموس!',
    ),
    speech(
      { right: 2, y: 35, maxW: 33, tail: 'bottom-left' },
      'Catch this instead—EMP pulse in three, two…',
      'التقط هذا بدلاً منه… نبضة تشويش خلال ثلاث، اثنتين…',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Billboards exploded into dark sparks as she dropped clean onto the speeding train roof.',
      'انفجرت الشاشات شرراً مظلماً حين هبطت بخفة فوق سقف القطار المسرع.',
    ),
  ],

  // ── Chapter 2: Stolen Summer (صيفٌ مسروق) ─────────────────────────────────
  '/stories/neon-requiem/images/03.webp': [
    narr(
      { right: 3, y: 2, maxW: 45 },
      'She shook the hunters before sunset and tracked the auction trail to the rooftop black market.',
      'أفلتت من الصيادين قبل الغروب، وتتبّعت أثر المزاد إلى السوق السوداء فوق السطوح.',
    ),
    speech(
      { x: 3, y: 53, maxW: 36, tail: 'top-right' },
      'A cracked photo… Minho. He’s the one they cut out of me.',
      'صورةٌ متصدعة… مينهو. هو من اقتطعوه من ذاكرتي.',
    ),
    speech(
      { right: 3, y: 34, maxW: 40, tail: 'bottom-right' },
      'That pink jar? Rare summer memory—reserved for the Blossom Spire vault tonight.',
      'تلك القارورة الوردية؟ ذكرى صيفٍ نادرة… محجوزةٌ لخزنة برج الزهرة الليلة.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 48 },
      'Across the dark skyline, one pink tower glowed like a beacon calling her name.',
      'وعبر الأفق المعتم، توهّج برجٌ وردي وحيد كأنه منارةٌ تنادي اسمها.',
    ),
  ],
  '/stories/neon-requiem/images/09.webp': [
    narr(
      { right: 3, y: 2, maxW: 40 },
      'The moment her fingertips brushed the glass, a stolen spring rushed back in warm sunlight.',
      'وما إن لامست أناملها الزجاج، حتى عاد ربيعٌ مسروق في دفء الشمس.',
    ),
    speech(
      { x: 3, y: 35, maxW: 40, tail: 'bottom-right' },
      'Two coffees by the window—promise we never forget this afternoon?',
      'فنجانان من القهوة قرب النافذة… تعدينني ألا ننسى هذا المساء أبداً؟',
    ),
    speech(
      { x: 52, y: 58, maxW: 44, tail: 'top-right' },
      'Sora, run!! Don’t let them wipe your head—remember me!!',
      'اهربي يا سورا!! لا تدعيهم يمحون ذاكرتكِ… تذكّريني!!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'Back in the neon dark, tears slid down her cheek—they hadn’t just robbed her, they’d caged him.',
      'عادت إلى عتمة النيون والدموع تنهمر على خدها… لم يسرقوا ذكرياتها فحسب، بل احتجزوه أيضاً.',
    ),
  ],
  '/stories/neon-requiem/images/10.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'In her flooded rooftop safehouse, she mapped every floor of Blossom Spire from the stolen blueprint.',
      'في مخبئها فوق السطح، رسمت مخطط كل طابقٍ في برج الزهرة من الخريطة المسروقة.',
    ),
    speech(
      { x: 3, y: 40, maxW: 42, tail: 'top-right' },
      'Old cyberdeck still boots. One splice into the core and every lock drops.',
      'جهاز الاختراق القديم ما زال يعمل. اتصالٌ واحد بالقلب فتسقط الأقفال كلها.',
    ),
    speech(
      { right: 3, y: 60, maxW: 38, tail: 'top-left' },
      'You sold my summer to strangers. Tonight I take back every single second.',
      'بعتم صيفي للغرباء… والليلة سأستعيد كل ثانيةٍ منه.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Rain drummed on her black coat as she locked eyes on the spire piercing the storm.',
      'تقرع قطرات المطر معطفها الأسود وهي تحدّق نحو البرج الشاهق وسط العاصفة.',
    ),
  ],

  // ── Chapter 3: Requiem of Lights (رثاء الأضواء) ───────────────────────────
  '/stories/neon-requiem/images/05.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'At midnight, Sora stormed the Blossom Spire in the middle of the squall.',
      'عند منتصف الليل، اقتحمت سورا برج الزهرة في قلب العاصفة.',
    ),
    speech(
      { x: 3, y: 50, maxW: 40, tail: 'top-right' },
      'Firewall’s down. Thirty seconds before the lock-down trips.',
      'سقط جدار الحماية. أمامي ثلاثون ثانية قبل تفعيل الإغلاق التام.',
    ),
    speech(
      { x: 3, y: 65, maxW: 38, tail: 'bottom-right' },
      'One heavy door between me and everything I forgot.',
      'بابٌ ثقيل واحد يفصلني عن كل ما نسيته.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'She stepped into the blaze of white light, ready to take back her name.',
      'خطت داخل وهج النور الأبيض، مستعدةً لاستعادة اسمها وحياتها.',
    ),
  ],
  '/stories/neon-requiem/images/11.webp': [
    narr(
      { x: 3, y: 2, maxW: 36 },
      'Inside the spire rose a dizzying cathedral of ten thousand stolen lives.',
      'داخل البرج امتدّ قبوٌ مهيب يحوي عشرة آلاف حياةٍ مسروقة في قوارير.',
    ),
    speech(
      { x: 4, y: 34, maxW: 28, tail: 'bottom-right' },
      'Too slow—missed me!',
      'بطيءٌ جداً… أخطأتني!',
    ),
    speech(
      { right: 3, y: 58, maxW: 42, tail: 'top-left' },
      'Overriding master broadcast—every jar opens right now!',
      'تجاوز البث المركزي… ستُفتح كل قارورةٍ الآن!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 40 },
      'A blinding column of pure memory shattered the glass dome across the storm.',
      'شقّ عمودٌ باهر من الذكريات القبة الزجاجية ناشراً ضوءه فوق المدينة كلها.',
    ),
  ],
  '/stories/neon-requiem/images/06.webp': [
    speech(
      { right: 3, y: 2, maxW: 44, tail: 'bottom-left' },
      'Decryption done. Every stolen memory in the vault is broadcasting free right now.',
      'اكتمل فك التشفير… كل ذكرى مسروقة في الخزنة تُبَثُّ حرةً الآن.',
    ),
    narr(
      { x: 3, y: 30, maxW: 34 },
      'The glass shattered—and the warmth of his laugh came rushing home.',
      'تهشّم الزجاج… وعاد دفء ضحكته يتدفّق إلى قلبها دفعةً واحدة.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'The city still sells fake dreams by the hour—but tonight, Sora finally kept her own.',
      'ما زالت المدينة تبيع أحلاماً زائفة بالساعة… لكن سورا احتفظت الليلة بحلمها الحقيقي.',
    ),
  ],
  '/stories/neon-requiem/images/12.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'By sunrise, golden memory-lights drifted down through the wet neon avenues like petals.',
      'ومع الشروق، تهادت أضواء الذكريات الذهبية فوق شوارع المدينة كبتلات الكرز.',
    ),
    speech(
      { x: 3, y: 34, maxW: 42, tail: 'bottom-right' },
      'I remember… I remember my daughter’s voice again!',
      'إنني أتذكر… لقد تذكرت صوت ابنتي من جديد!',
    ),
    speech(
      { right: 3, y: 57, maxW: 36, tail: 'top-left' },
      'Wait… that ringing… Sora?!',
      'انتظر… هذا الرنين… سورا؟!',
    ),
    speech(
      { x: 32, y: 79, maxW: 30, tail: 'bottom-left' },
      'Told you I’d remember!',
      'أخبرتك أنني سأتذكر!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 42 },
      'Under morning cherry blossoms, two stolen summers finally found their way home.',
      'وتحت أزهار الكرز عند الفجر، عاد صيفان مسروقان أخيراً إلى وطنهما.',
    ),
  ],

  // ── Chapter 4: Two Coffees at Sunrise (فنجانان عند الفجر — الجزء الأول) ──
  '/stories/neon-requiem/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Minutes after their reunion on the cherry-blossom bridge, Mnemos Corporation’s towering billboards flickered dark across District Nine.',
      'وبعد دقائق من لقائهما فوق جسر الكرز، أخذت لوحات شركة نيموس العملاقة تنطفئ واحدةً تلو الأخرى في الحي التاسع.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'We actually did it, Sora… the whole city is waking up with its real memories back!',
      'لقد فعلناها حقاً يا سورا… المدينة بأسرها تستيقظ الآن وذكرياتها الحقيقية تعود إليها!',
    ),
    speech(
      { x: 2, y: 57, maxW: 38, tail: 'top-right' },
      'Wait—my emergency tracker just pinged!! Mnemos’s backup armored van slipped out of the sub-vault!',
      'انتظر… جهاز التتبع أطلق إنذاراً للتو!! شاحنة نيموس المدرّعة الاحتياطية تسلّلت خارج القبو السفلي!',
    ),
    narr(
      { right: 2, y: 40, maxW: 42 },
      'Racing toward the elevated bay bridge sped a sleek black transport van carrying one final sealed crate of children’s memories.',
      'كانت شاحنةٌ سوداء مدرّعة تندفع نحو جسر الخليج المعلّق حاملةً آخر صندوقٍ مختوم من ذكريات الأطفال.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'If that van reaches the bay incinerator tunnel, those families lose their memories forever! I have to stop it!',
      'إن بلغت الشاحنة نفق المحرقة عند الخليج، فستفقد تلك العائلات ذكرياتها إلى الأبد! يجب أن أوقفها!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 40, tail: 'top-left' },
      'Not alone—never alone again! Hop on my bike, Sora—let’s catch them before the bridge!',
      'ليس وحدكِ… لن تكوني وحدكِ بعد اليوم! اركبي دراجتي يا سورا ولنلحق بهم قبل الجسر!',
    ),
  ],
  '/stories/neon-requiem/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Cyan wheel-rings tore through rain-wet neon streets as Minho accelerated while Sora synced her holographic cyberdeck.',
      'شقّت عجلات الدراجة المضيئة شوارع النيون المبللة بينما أسرع مينهو وراحت سورا تبرمج جهازها الهولوغرافي.',
    ),
    speech(
      { right: 3, y: 30, maxW: 36, tail: 'top-right' },
      'Hold steady at ninety, Minho! I’m locking onto the van’s rear vault encryption right now!',
      'ثبّت السرعة يا مينهو! إنني أقفل الإشارة على تشفير خزنة الشاحنة الخلفية الآن!',
    ),
    speech(
      { x: 5, y: 58, maxW: 38, tail: 'top-right' },
      'Company on our tail! Two corporate patrol drones just dropped into the tunnel!',
      'ملاحقةٌ خلفنا! طائرتا دورية للشركة هبطتا للتو داخل النفق!',
    ),
    narr(
      { right: 5, y: 53, maxW: 40 },
      'Blinding cyan searchlights crisscrossed the tunnel as the interceptors dove toward the exit.',
      'تقاطعت كشافات الضوء السماوي داخل النفق بينما انقضّت المسيّرات نحو مخرج الجسر.',
    ),
    speech(
      { x: 32, y: 70, maxW: 32, tail: 'bottom-right' },
      'Split up at the ramp! You draw the drones wide on the bike—I’m jumping straight for the van!',
      'لنتفرّق عند المنحدر! استدرج المسيّرات بالدراجة… وأنا سأقفز مباشرةً نحو الشاحنة!',
    ),
    speech(
      { right: 3, y: 69, maxW: 31, tail: 'bottom-left' },
      'Careful, Sora—I’ll swing right back beside the rear bumper in ten seconds flat!',
      'انتبهي يا سورا… سأعود بالضبط إلى جانب المصدّ الخلفي خلال عشر ثوانٍ!',
    ),
  ],
  '/stories/neon-requiem/images/15.webp': [
    narr(
      { right: 5, y: 24, maxW: 38 },
      'Banking hard through sparks and golden spray, Minho lured both corporate drones wide along the sweeping bay curve.',
      'انعطف مينهو بقوة وسط الشرر ورذاذ المطر الذهبي، فاستدرج طائرتي الشركة بعيداً عند منعطف الخليج.',
    ),
    speech(
      { x: 22, y: 3, maxW: 34, tail: 'bottom-right' },
      'Eyes on me, tin cans—come chase the decoy!',
      'الأنظار إليّ أيتها الخردة الطائرة… طاردوني أنا!',
    ),
    narr(
      { x: 5, y: 35, maxW: 36 },
      'Right on cue, Minho rocketed back beside the speeding black van as Sora leaned boldly off its side rail.',
      'وفي اللحظة المناسبة، عاد مينهو بسرعةٍ بمحاذاة الشاحنة السوداء بينما مالت سورا بشجاعة من جانبها.',
    ),
    speech(
      { x: 34, y: 58, maxW: 30, tail: 'top-right' },
      'Got it!! Magnetic data-splicer locked straight onto the rear vault keypad!',
      'أصبتُها!! ثبتّ الموصل المغناطيسي مباشرةً فوق قفل الخزنة الخلفية!',
    ),
    narr(
      { right: 5, y: 71, maxW: 32 },
      'Cyan lightning flared across the steel lock as Sora’s cyberdeck flashed bright emerald green.',
      'ومض برقٌ سماوي فوق القفل الفولاذي حين أضاء جهاز سورا بأخضر زمردي ساطع.',
    ),
    speech(
      { x: 5, bottom: 4, maxW: 42, tail: 'top-right' },
      'Override complete!! Stand back, Minho—every last stolen memory is flying free in three, two, one!!',
      'اكتمل الاختراق!! ابتعد قليلاً يا مينهو… ستتحرّر آخر الذكريات المسروقة خلال ثلاث، اثنتين، واحدة!!',
    ),
  ],
  '/stories/neon-requiem/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'With a sharp metallic click, the armored vault swung wide—and a swirling river of glowing memory-lights surged into the sunrise sky.',
      'وبنقرةٍ معدنية حادة، انفتح باب الخزنة المدرّعة على مصراعيه فتدفّق نهرٌ مضيء من الذكريات نحو سماء الفجر.',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Look up!! Every single jar opened—they’re streaming home across the whole bay!',
      'انظر إلى الأعلى!! فُتحت كل القوارير… إنها تنساب عائدةً إلى أصحابها فوق الخليج كله!',
    ),
    speech(
      { x: 3, y: 48, maxW: 28, tail: 'bottom-right' },
      'We saved them all, Minho!! Not a single memory left locked in Mnemos’s dark!',
      'أنقذناها جميعاً يا مينهو!! لم تبقَ ذكرى واحدة حبيسة عتمة نيموس!',
    ),
    speech(
      { right: 2, y: 48, maxW: 26, tail: 'bottom-left' },
      'Best partner in District Nine—now let’s collect those two coffees!',
      'أروع شريكةٍ في الحي التاسع… والآن لنحصل على فنجاني القهوة!',
    ),
    speech(
      { x: 38, y: 76, maxW: 40, tail: 'bottom-left' },
      'Mama, look at the golden lights! Even the patrol drones stopped!',
      'أمي، انظري للأضواء الذهبية! حتى طائرات الدورية توقّفت!',
    ),
    narr(
      { right: 6, bottom: 2, maxW: 44 },
      'Across sunny balconies, laughing families welcomed the warm sparks home.',
      'وعلى الشرفات المشرقة، استقبلت العائلات الشرارات الدافئة العائدة بسلام.',
    ),
  ],
  '/stories/neon-requiem/images/17.webp': [
    narr(
      { x: 5, y: 4, maxW: 42 },
      'Minutes later, golden morning sun bathed a quiet corner café beside the blooming cherry-blossom canal.',
      'وبعد دقائق، غمرت شمس الصباح الذهبية مقهىً هادئاً عند زاوية قناة أزهار الكرز.',
    ),
    speech(
      { x: 5, y: 24, maxW: 42, tail: 'top-right' },
      'Parked the bike right out front—no alarms, no hunters, just warm coffee and cherry petals.',
      'أوقفت الدراجة أمام الباب مباشرةً… لا إنذارات ولا مطاردين، فقط قهوةٌ دافئة وبتلات الكرز.',
    ),
    speech(
      { x: 5, y: 57, maxW: 35, tail: 'top-right' },
      'Two coffees by the window… just like the summer you told me never to forget!',
      'فنجانان من القهوة قرب النافذة… تماماً مثل الصيف الذي أوصيتني ألا أنساه أبداً!',
    ),
    speech(
      { right: 5, y: 57, maxW: 35, tail: 'top-left' },
      'And this time, Sora, we’re making a hundred brighter mornings nobody can erase.',
      'وهذه المرّة يا سورا، سنصنع مئة صباحٍ أشد إشراقاً لا يستطيع أحدٌ محوه.',
    ),
    narr(
      { x: 6, y: 71, maxW: 38 },
      'Steam curled softly between two warm cups beside a cracked phone glowing with spring blossoms.',
      'تصاعد البخار برفقٍ بين فنجانين دافئين بجوار هاتفٍ متصدّع يضيء بأزهار الربيع.',
    ),
    narr(
      { right: 6, bottom: 3, maxW: 42 },
      'For the first time in years, District Nine belonged to the people who remembered how to hope.',
      'ولأول مرّة منذ سنوات، عاد الحي التاسع ملكاً لمن يتذكرون كيف يحلمون.',
    ),
  ],
};
