import { narr, speech, type StoryBubble } from './types';

/** Complete 4-chapter continuous script for Moonlit Blade (16 unique pages), speaker-aligned to every speaking character. */
export const MOONLIT_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Night of the Bleeding Moon (ليلة القمر الدامي) ───────────────
  '/stories/moonlit-blade/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 36 },
      'Every full moon, the bamboo ridge turns blood-red—and the ghost of the eastern clan walks again.',
      'في كل ليلةِ بدرٍ، تكتسي غابة الخيزران بلون الدم… ويعود شبح عشيرة الشرق ليسير من جديد.',
    ),
    speech(
      { x: 52, y: 3, maxW: 27, tail: 'bottom-right' },
      'Come out, Shiro. I didn’t cross three provinces to cut mist.',
      'اخرجي يا شيرو. لم أقطع ثلاث ولاياتٍ لأبارز الضباب.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'Kuroha drew the moonlit steel. One quiet oath still waited at the peak.',
      'استلّت كوروها نصلها الفضي… وما زال عهدٌ قديم ينتظرها فوق القمة.',
    ),
  ],
  '/stories/moonlit-blade/images/07.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Down in the misty valley, not a single lantern dared burn past midnight.',
      'في الوادي الغارق بالضباب، لم يجرؤ مصباحٌ واحد على البقاء مضاءً بعد منتصف الليل.',
    ),
    narr(
      { x: 3, y: 28, maxW: 36 },
      'Behind bolted shutters, frightened eyes whispered the same name: the White Demon of the Shrine.',
      'وخلف النوافذ المغلقة، همست العيون الخائفة بالاسم ذاته: شيطان المعبد الأبيض.',
    ),
    speech(
      { x: 3, y: 56, maxW: 36, tail: 'top-right' },
      'Turn back, traveler! Whoever climbs those torii steps never walks down alive.',
      'عُد أدراجك أيها الغريب! من يصعد درجات المعبد لا ينزل حيّاً أبداً.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'She bowed once to the elder—and took the fog-choked stone steps alone.',
      'انحنت للشيخ مرّةً واحدة… ثم صعدت الدرج الحجري وسط الضباب وحدها.',
    ),
  ],
  '/stories/moonlit-blade/images/03.webp': [
    narr(
      { x: 3, y: 2, maxW: 44 },
      'Three nights earlier, the mountain shrine had been silent except for falling ash.',
      'قبل ثلاث ليالٍ، كان معبد الجبل صامتاً تماماً إلا من تساقط الرماد.',
    ),
    speech(
      { x: 3, y: 56, maxW: 40, tail: 'top-right' },
      'Hold still! If this blade seals the demon, you won’t have to carry it anymore!',
      'اثبتي مكانكِ! إن ختم هذا النصل اللعنة فلن تحمليها بعد اليوم!',
    ),
    speech(
      { right: 4, y: 58, maxW: 38, tail: 'top-left' },
      'No—the curse is already in my veins. Don’t follow me into the valley!',
      'كلا… لقد سرت اللعنة في عروقي. إيّاكِ أن تتبعيني إلى الوادي!',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'When the light cleared, only a scorched ribbon remained on the shrine floor.',
      'وحين تلاشى الضوء، لم يبقَ على أرض المعبد سوى شريطٍ محترق.',
    ),
  ],
  '/stories/moonlit-blade/images/08.webp': [
    narr(
      { right: 3, y: 2, maxW: 40 },
      'She remembered the night it began—two sisters standing back-to-back beneath a devouring shadow.',
      'تذكّرت الليلة التي بدأ فيها كل شيء… أختين تقفان ظهراً لظهر تحت ظلٍّ متوحش.',
    ),
    speech(
      { x: 10, y: 57, maxW: 38, tail: 'top-left' },
      'Stay behind me, Kuroha! I’ll take the strike!',
      'ابقي خلفي يا كوروها! سأتلقّى الضربة عنكِ!',
    ),
    narr(
      { right: 3, y: 34, maxW: 36 },
      'The cursed blade drank the demon’s poison straight into Shiro’s palm.',
      'امتصّ النصل الملعون سمّ الشيطان وأجراه مباشرةً في كفّ شيرو.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Before Kuroha could pull her back, Shiro slipped away into the moonlight to spare the village.',
      'وقبل أن تمسكها كوروها، اختفت شيرو في ضوء القمر لتنقذ القرية.',
    ),
  ],

  // ── Chapter 2: The Cursed Sister (الأخت الملعونة) ─────────────────────────
  '/stories/moonlit-blade/images/04.webp': [
    narr(
      { x: 2, y: 1.5, maxW: 42 },
      'Now the shrine bell tolled—and the howling fog parted around a single pale blade.',
      'والآن قرع جرس المعبد… فانشقّ الضباب العاصف عن نصلٍ أبيض لامع.',
    ),
    speech(
      { x: 12, y: 15, maxW: 34, tail: 'bottom-right' },
      'Three years of tracking that shadow… and you still draw the clan stance.',
      'ثلاث سنواتٍ أتعقّب هذا الظل… وما زلتِ تقفين بوضعية عشيرتنا.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Steel met silence as silver sparks rained across the dark cliff.',
      'ارتطم الفولاذ بالصمت، فتناثر الشرر الفضي كالمطر فوق الجرف المظلم.',
    ),
  ],
  '/stories/moonlit-blade/images/05.webp': [
    narr(
      { right: 2, y: 1.5, maxW: 36 },
      'The first slash snapped ancient stone cleanly in half.',
      'شطرت الضربة الأولى الصخر العتيق نصفين كأنه ورق.',
    ),
    speech(
      { x: 54, y: 47, maxW: 38, tail: 'top-right' },
      'Wait—that isn’t a wild demon. You’re holding back every fatal blow!',
      'انتظري… هذا ليس وحشاً هائجاً. أنتِ تكبحين كل ضربةٍ قاتلة قبل أن تصيبني!',
    ),
    speech(
      { x: 3, y: 54, maxW: 40, tail: 'top-right' },
      'Strike me down while my eyes are still mine, sister… before the moon rises higher!',
      'اضربيني الآن ما دامت عيناي تعرفانكِ يا أختي… قبل أن يرتفع القمر أكثر!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 44 },
      'Even in the grip of the curse, Shiro had dragged her fight away from every sleeping house.',
      'حتى وهي أسيرة اللعنة، أبعدت شيرو قتالها عن كل بيتٍ نائم في القرية.',
    ),
  ],
  '/stories/moonlit-blade/images/09.webp': [
    narr(
      { x: 3, y: 31, maxW: 42 },
      'High above the roaring waterfall, blades clashed in a storm of silver spray.',
      'فوق الشلال الهادر، تصادمت السيوف وسط عاصفةٍ من الرذاذ والشرر.',
    ),
    speech(
      { x: 9, y: 60, maxW: 37, tail: 'top-left' },
      'I didn’t climb this mountain to kill you—I came to break the seal!',
      'لم أصعد هذا الجبل لأقتلكِ… بل جئت لأكسر الختم!',
    ),
    speech(
      { right: 3, y: 60, maxW: 38, tail: 'top-left' },
      'You can’t… the dark ink burns anyone who touches it!',
      'لن تستطيعي… الحبر الأسود يحرق كل من يلمسه!',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Both sisters skidded back across the wet shrine steps as moonlight poured between them.',
      'انزلقت الأختان للخلف فوق الدرج المبلل بينما انهمر ضوء القمر بينهما.',
    ),
  ],
  '/stories/moonlit-blade/images/10.webp': [
    narr(
      { x: 3, y: 23, maxW: 42 },
      'At the cliff edge, Shiro pinned the blade down—and waited for mercy.',
      'عند حافة الجرف، غرست شيرو النصل في الأرض… وانتظرت ضربة الرحمة.',
    ),
    speech(
      { x: 8, y: 58, maxW: 38, tail: 'top-left' },
      'Then let it burn my hand too. You’re never carrying it alone again.',
      'فليحرق يدي أيضاً إذن. لن تحملي هذا الألم وحدكِ بعد الآن.',
    ),
    narr(
      { x: 52, y: 58, maxW: 44 },
      'The moment her scarred fingers touched Shiro’s tears, pure silver light cracked the curse wide open.',
      'وما إن لامست أصابعها دموع شيرو، حتى شطر نورٌ فضي نقي اللعنة نصفين.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Under the giant full moon, the black smoke finally uncoiled and bowed in peace.',
      'وتحت البدر المكتمل، تبدّد الدخان الأسود أخيراً… وهدأ الشبح في سلام.',
    ),
  ],

  // ── Chapter 3: Dawn Beyond the Mist (فجرٌ خلف الضباب) ─────────────────────
  '/stories/moonlit-blade/images/02.webp': [
    narr(
      { x: 3, y: 1.5, maxW: 44 },
      'Instead of swinging for the heart, Kuroha flipped her grip—and sliced the spirit-knot in one clean stroke.',
      'بدلاً من طعن القلب، قلبت كوروها قبضة السيف… وقطعت عقدة اللعنة بضربةٍ واحدة نقية.',
    ),
    speech(
      { x: 2, y: 36, maxW: 25, tail: 'bottom-right' },
      'I promised Mother I’d bring you home—not bury you on this peak.',
      'وعدت أمنا أن أعيدكِ إلى البيت… لا أن أدفنكِ فوق هذه القمة.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'The crimson moon faded to quiet silver as the shadow dissolved across the grass.',
      'عاد القمر الدامي فضياً هادئاً… وتبدّد الظل الأسود في الهواء.',
    ),
  ],
  '/stories/moonlit-blade/images/11.webp': [
    narr(
      { x: 3, y: 2, maxW: 38 },
      'Out of the silver mist stepped Shiro—free of claws, free of rage, smiling at last.',
      'من قلب الضباب الفضي خرجت شيرو… متحررةً من اللعنة والغضب، مبتسمةً أخيراً.',
    ),
    speech(
      { x: 3, y: 58, maxW: 42, tail: 'top-left' },
      'Look—even your mark is gone. You kept your promise, little sister.',
      'انظري… حتى الأثر على يدكِ قد زال. لقد وفيتِ بوعدكِ يا أختي الصغيرة.',
    ),
    speech(
      { right: 3, y: 58, maxW: 38, tail: 'top-left' },
      'Wait for me where the cherry trees bloom, Shiro… I’ll tell them you saved us all.',
      'انتظريني حيث تزهر أشجار الكرز يا شيرو… سأخبر الجميع بأنكِ أنقذتنا.',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 46 },
      'On the midnight breeze, Shiro drifted skyward as a river of glowing blossoms.',
      'ومع نسيم منتصف الليل، ارتفعت روح شيرو نحو السماء كأنها نهرٌ من بتلات النور.',
    ),
  ],
  '/stories/moonlit-blade/images/06.webp': [
    narr(
      { x: 3, y: 2, maxW: 46 },
      'First light washed over the mountain path, burning the last cold fog off the valley.',
      'غسل أول خيوط الفجر طريق الجبل، فمحا آخر بقايا الضباب البارد عن الوادي.',
    ),
    speech(
      { x: 54, y: 36, maxW: 38, tail: 'bottom-left' },
      'Rest easy, Shiro. The ridge is quiet again.',
      'ارقدي بسلام يا شيرو. لقد عاد الهدوء إلى الجبل من جديد.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'She slid the clean katana back into its sheath—its final debt finally paid.',
      'أعادت السيف النقي إلى غمده… فقد أُوفي الدَّين القديم أخيراً.',
    ),
  ],
  '/stories/moonlit-blade/images/12.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'By morning, warm sunlight flooded every wooden roof in the mountain village.',
      'ومع الصباح، غمرت الشمس الدافئة أسقف القرية الخشبية كلّها.',
    ),
    speech(
      { x: 3, y: 57, maxW: 42, tail: 'top-right' },
      'Look, Mama—the red mist is gone! The mountain’s bright again!',
      'انظري يا أمي… لقد زال الضباب الأحمر! أضاء الجبل من جديد!',
    ),
    narr(
      { x: 52, y: 35, maxW: 34 },
      'One white blossom tied to the hilt—so she would never draw in anger again.',
      'زهرةٌ بيضاء معقودة بمقبض السيف… كي لا يُستلَّ بغضبٍ أبداً.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Under drifting spring petals, Kuroha walked toward a road that belonged to the living.',
      'وتحت بتلات الربيع المتناثرة، سارت كوروها نحو طريقٍ جديد ينتمي للأحياء وحدهم.',
    ),
  ],

  // ── Chapter 4: The Shrine of the White Blossom (معبد الزهرة البيضاء) ──────
  '/stories/moonlit-blade/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Weeks after laying Shiro’s curse to rest, Kuroha followed a quiet pine valley down to a riverside shrine town.',
      'بعد أسابيع من تبديد لعنة شيرو، سارت كوروها في وادي الصنوبر حتى بلغت قريةً هادئة عند معبد النهر.',
    ),
    narr(
      { right: 2, y: 2, maxW: 36 },
      'Instead of evening temple chimes, nervous silence hung over the arched cedar bridge.',
      'غير أن صمتاً قلقاً خيّم على جسر الأرز الخشبي بدلاً من رنين جرس المعبد المسائي.',
    ),
    speech(
      { x: 2, y: 49, maxW: 42, tail: 'top-right' },
      'Masked wanderers took the shrine’s sacred bell… they’re demanding our spring harvest by midnight!',
      'استولى قطاع طرقٍ مقنعون على جرس المعبد المقدس… ويطالبون بمحصول الربيع كله قبل منتصف الليل!',
    ),
    speech(
      { right: 3, y: 55, maxW: 38, tail: 'top-left' },
      'Not a single coin? Then nobody crosses this bridge—and the bell melts down by dawn!',
      'لا قطعة نقودٍ واحدة؟ إذن لن يعبر أحدٌ هذا الجسر… وسنصهر هذا الجرس قبل الفجر!',
    ),
    speech(
      { x: 2, y: 69, maxW: 38, tail: 'bottom-right' },
      'I promised Shiro I would never draw steel in anger again…',
      'لقد عاهدت شيرو ألا أستلّ نصلي بغضبٍ بعد اليوم…',
    ),
    narr(
      { right: 2, y: 74, maxW: 36 },
      'Touching the white cherry blossom tied to her sheathed hilt, Kuroha stepped calmly onto the bridge.',
      'لامست الزهرة البيضاء المعقودة بمقبض سيفها المغمد، ثم خطت بهدوءٍ نحو الجسر.',
    ),
  ],
  '/stories/moonlit-blade/images/14.webp': [
    speech(
      { x: 14, y: 2, maxW: 34, tail: 'bottom-right' },
      'Leave Grandpa alone!! That bronze bell belongs to our whole village!',
      'دع جدي وشأنه!! هذا الجرس النحاسي ملكٌ لقريتنا كلها!',
    ),
    speech(
      { right: 2, y: 20, maxW: 36, tail: 'top-left' },
      'Wait—where did all these glowing white cherry petals come from?!',
      'انتظر… من أين هبّت كل بتلات الكرز البيضاء المضيئة هذه؟!',
    ),
    narr(
      { x: 2, y: 56, maxW: 44 },
      'Like quiet moonlight, Kuroha stepped smoothly between the child and the raised steel.',
      'وكأنها ضوء القمر الساكن، وقفت كوروها بسلاسة بين الطفل والنصل المرفوع.',
    ),
    speech(
      { x: 64, y: 55, maxW: 34, tail: 'top-left' },
      'Take the elder back to the lantern eaves, little one. Nobody gets hurt on this bridge tonight.',
      'أعد الكاهن العجوز إلى جانب الفوانيس يا صغيري. لن يتأذى أحدٌ فوق هذا الجسر الليلة.',
    ),
    speech(
      { x: 2, bottom: 1.5, maxW: 32, tail: 'top-right' },
      'A lone traveler facing us without even drawing her sword?! You’ll regret that arrogance!',
      'مسافرةٌ وحيدة تواجهنا دون أن تستلّ سيفها حتى؟! ستندمين على هذا الغرور!',
    ),
    speech(
      { x: 44, bottom: 1.5, maxW: 42, tail: 'top-left' },
      'My sword stays sheathed because you’re not worth a single drop of blood. Drop the bell and leave.',
      'سيبقى سيفي في غمده لأنكم لا تستحقون قطرة دمٍ واحدة. اتركوا الجرس وارحلوا.',
    ),
  ],
  '/stories/moonlit-blade/images/15.webp': [
    narr(
      { x: 2, y: 1.5, maxW: 27 },
      'Beneath the rising full moon, the masked leader rushed across the planks with an overhead strike.',
      'وتحت البدر المكتمل، اندفع زعيم المقنعين فوق ألواح الجسر بضربةٍ هابطة عنيفة.',
    ),
    speech(
      { x: 31, y: 1.5, maxW: 34, tail: 'bottom-left' },
      'Still keeping the blade sheathed? Let’s see how long that wooden scabbard holds!',
      'ما زلتِ تُبقين النصل مغمداً؟ لنرَ كم يصمد ذلك الغمد الخشبي!',
    ),
    narr(
      { x: 2, y: 38, maxW: 34 },
      'For one luminous heartbeat, Shiro’s white cherry blossoms swirled around Kuroha’s sleeve like a moonlit current.',
      'ولنبضةٍ مضيئة واحدة، دارت بتلات الكرز البيضاء حول كمّ كوروها كأنها تيارٌ من ضوء القمر.',
    ),
    speech(
      { x: 52, y: 58, maxW: 44, tail: 'top-left' },
      'Impossible—she knocked my mask clear off and disarmed me with just a wooden scabbard?!',
      'مستحيل… أسقطت قناعي ونزعت سلاحي بمجرّد غمدٍ خشبي؟!',
    ),
    speech(
      { x: 2, y: 74, maxW: 34, tail: 'bottom-right' },
      'Who… who are you? You could have cut me down easily!',
      'من… من أنتِ؟ كان بوسعكِ القضاء عليّ بسهولة!',
    ),
    speech(
      { right: 2, bottom: 1.5, maxW: 40, tail: 'top-left' },
      'Someone who learned a blade’s truest strength is knowing when not to draw. Take your men and walk away.',
      'إنسانةٌ تعلّمت أن أعظم قوةٍ للنصل هي معرفة متى لا يُستلّ. خذ رجالك وارحل بسلام.',
    ),
  ],
  '/stories/moonlit-blade/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'At sunrise, warm golden rays flooded the cedar valley as smiling villagers carried the sacred bronze bell back to the shrine.',
      'وعند الشروق، غمرت أشعة الشمس الذهبية الوادي بينما أعاد القرويون الجرس النحاسي المقدس إلى المعبد مبتهجين.',
    ),
    speech(
      { x: 8, y: 24, maxW: 36, tail: 'top-right' },
      'Look—those ruffians are running straight past the far ridge! They’ll never bother our bell again!',
      'انظروا… إنهم يفرّون خلف التل البعيد! لن يزعجوا جرسنا مجدداً أبداً!',
    ),
    speech(
      { x: 2, y: 51, maxW: 35, tail: 'top-right' },
      'Thank you, Miss Samurai! Please take this spring camellia for your sword’s white flower!',
      'شكراً لكِ يا آنسة الساموراي! تفضّلي زهرة الكاميليا الربيعية هذه لتضعيها بجوار زهرتكِ البيضاء!',
    ),
    narr(
      { right: 2, y: 54, maxW: 40 },
      'Gently tying the fresh camellia beside Shiro’s white cherry blossom, Kuroha smiled with quiet peace.',
      'عقدت كوروها زهرة الكاميليا برفقٍ إلى جوار زهرة شيرو البيضاء، وارتسمت على وجهها ابتسامة سلامٍ عميق.',
    ),
    speech(
      { right: 3, y: 74, maxW: 44, tail: 'bottom-left' },
      'Did you see that, Shiro? We kept the bridge safe without unsheathing steel once.',
      'أرأيتِ ذلك يا شيرو؟ لقد حمينا الجسر دون أن نستلّ الفولاذ مرّةً واحدة.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'Under sunlit spring cherry boughs, Kuroha walked onward—carrying two blossoms where curses once lived.',
      'وتحت أغصان الكرز المشرقة، مضت كوروها في طريقها حاملةً زهرتين حيث كانت تسكن اللعنات يوماً.',
    ),
  ],
};
