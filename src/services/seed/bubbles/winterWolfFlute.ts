import { narr, speech, type StoryBubble } from './types';

/** Expanded 2-chapter script for Song of the Snow Wolf (9 unique pages, 5–6 Fus'ha sentences per page). */
export const WINTER_WOLF_FLUTE_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: Melody of the Aurora (لحن الشفق القطبي) ────────────────────
  '/stories/winter-wolf-flute/images/01.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'For three bitter weeks, an unnatural blizzard buried the highland village beneath silence.',
      'لثلاثة أسابيع قاسية، دفنت عاصفةٌ ثلجية غريبة القرية الجبلية تحت الصمت.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Don’t climb the north ridge, Badr—no one returns when the frost beast howls!',
      'لا تصعد القمة الشمالية يا بدر… لم يعد أحدٌ حين يعوي وحش الصقيع!',
    ),
    speech(
      { right: 2, y: 36, maxW: 36, tail: 'bottom-left' },
      'Everyone blames the Silver Frost Wolf… so I’ll drive it off the peak myself.',
      'الجميع يلوم ذئب الثلج الفضي… سأطرده عن القمة بنفسي.',
    ),
    narr(
      { x: 2, y: 69, maxW: 40 },
      'High on the frozen ridge, two ice-blue eyes blazed through the storm.',
      'وعند القمة المتجمدة، توهّجت عينان زرقاوان كالجليد وسط العاصفة.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'There it is—wait… why is it limping instead of charging?!',
      'ها هو هناك… مهلاً، لماذا يعرج بدلاً من أن ينقضّ عليّ؟!',
    ),
  ],
  '/stories/winter-wolf-flute/images/02.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'A thunderous crack split the glacier right beneath Badr’s snowshoes!',
      'دوّى صدعٌ هائل شقّ الجليد مباشرةً تحت حذاء بدر!',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'An avalanche?! No—the ice ledge is giving way!!',
      'انهيارٌ ثلجي؟! لا… الحافة الجليدية تنهار تحت قدميّ!!',
    ),
    narr(
      { x: 2, y: 56, maxW: 40 },
      'Instead of claws, the giant wolf caught his cloak—and hurled him clear into the cave.',
      'وبدلاً من المخالب، التقط الذئب العملاق عباءته… وألقاه بأمانٍ داخل الكهف.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 38, tail: 'top-right' },
      'You… you just saved my life? Why?!',
      'أنت… لقد أنقذت حياتي للتو؟ لماذا؟!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Wait—three tiny cubs… and an iron snare?! You weren’t cursing the village—you were protecting them!',
      'مهلاً… ثلاثة جراءٍ صغيرة وفخٌّ حديدي؟! لم تكن تؤذي القرية… بل كنت تحميهم!',
    ),
  ],
  '/stories/winter-wolf-flute/images/03.webp': [
    speech(
      { x: 2, y: 2, maxW: 44, tail: 'bottom-right' },
      'Hold steady, giant… one more pull and this rusted iron breaks!',
      'اثبت أيها العملاق… شدّةٌ أخيرة وسينكسر هذا الحديد الصدئ!',
    ),
    narr(
      { x: 2, y: 51, maxW: 44 },
      'He tore his crimson scarf to bind the paw—while three tiny guardians sniffed his boots.',
      'مزّق وشاحه القرمزي ليضمد المخلب… بينما راحت الجراء الثلاثة تتفحّص حذاءه.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'There—your paw is free. Now let’s tell the mountain this storm is over.',
      'ها قد تحرّر مخلبك أخيراً… والآن لنخبر الجبل أن هذه العاصفة قد انتهت.',
    ),
    narr(
      { right: 2, y: 2, maxW: 44 },
      'Then Badr played his grandfather’s winter lullaby—and the silver wolf answered the sky.',
      'ثم عزف بدرٌ لحن جده الشتوي القديم… فردّ الذئب الفضي بعواءٍ هزّ السماء.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Look—the northern lights are tearing the blizzard wide open!',
      'انظر… أضواء الشفق تمزّق غيوم العاصفة تماماً!',
    ),
  ],
  '/stories/winter-wolf-flute/images/04.webp': [
    narr(
      { right: 2, y: 2, maxW: 44 },
      'By sunrise, warm gold spilled across the pine valley—and every chimney woke with smoke.',
      'ومع شروق الشمس، غمر الدفء الذهبي وادي الصنوبر… وعاد الدخان يتصاعد من كل مدخنة.',
    ),
    speech(
      { x: 2, y: 2, maxW: 40, tail: 'bottom-right' },
      'The sun is back! And look up on the ridge—the snow wolf is waving us farewell!',
      'عادت الشمس! وانظروا فوق القمة… ذئب الثلج يودّعنا من بعيد!',
    ),
    speech(
      { x: 2, y: 40, maxW: 38, tail: 'bottom-right' },
      'Keep the ridge safe, my friend… I’ll bring the flute back next winter!',
      'احرس هذه القمة يا صديقي… سأعود بالناي في الشتاء القادم!',
    ),
    speech(
      { x: 2, bottom: 15, maxW: 38, tail: 'top-right' },
      'Tell the village the truth, Badr—the mountain was never our enemy.',
      'أخبر أهل القرية بالحقيقة يا بدر… لم يكن الجبل عدوّنا يوماً.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 40 },
      'The mountain remembered no hunter and beast—only two guardians who shared one song.',
      'لم يعد الجبل يذكر صياداً ووحشاً… بل حارسين تقاسما أغنيةً واحدة.',
    ),
  ],

  // ── Chapter 2: The Spring of the Twin Guardians (ربيع الحارسين) ───────────
  '/stories/winter-wolf-flute/images/05.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'When early spring thaw hit the highlands, deep cracks began splitting the great glacier dam above the village.',
      'وحين حلّ ذوبان الربيع المبكر، أخذت شقوقٌ عميقة تصدع سد الجليد العظيم فوق القرية.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Listen to that roaring crack… if the ice wall breaks, the whole valley floods!',
      'اسمعوا ذلك الصدع الهادر… إن انهار جدار الجليد فسيغرق الوادي بأكمله!',
    ),
    speech(
      { x: 2, y: 51, maxW: 40, tail: 'top-right' },
      'Wait—that howl isn’t anger… my old friend is warning us about the upper gorge!',
      'مهلاً… ليس ذلك عواء غضب… صديقي القديم يحذّرنا من الخطر عند المضيق العلوي!',
    ),
    speech(
      { right: 2, y: 54, maxW: 40, tail: 'top-left' },
      'Hold on, giant! I’m climbing straight up to the ice wall with you!',
      'انتظرني أيها العملاق! سأصعد معك مباشرةً إلى جدار الجليد!',
    ),
    narr(
      { x: 2, y: 68, maxW: 40 },
      'High on the ledge waited the Silver Wolf and three growing cubs—still wearing a bit of Badr’s red ribbon.',
      'وعند الحافة انتظره الذئب الفضي وجراؤه الثلاثة… وما زال أثر الوشاح الأحمر يلفّ مخلبه المعافى.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'You kept my crimson cloth all winter… Now show me where the glacier is breaking!',
      'لقد احتفظت بوشاحي القرمزي طوال الشتاء… أرني الآن موضع تصدّع الجليد!',
    ),
  ],
  '/stories/winter-wolf-flute/images/06.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Pressed against the narrow gorge bulged an entire emerald reservoir of spring meltwater.',
      'وراء المضيق الضيق تجمّعت بحيرةٌ هائلة من مياه الربيع المذابة توشك أن تنفجر.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 42 },
      'Directly below lay the timber roofs of the unsuspecting mountain village.',
      'ومباشرةً في الأسفل استقرّت بيوت القرية الخشبية في مسار السيل.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Look there—the old eastern stone spillway! If we clear those fallen pine logs, the flood turns away from the village!',
      'انظر هناك… المجرى الحجري الشرقي القديم! إن أزلنا هذه الجذوع الساقطة فسينحرف السيل بعيداً عن القرية!',
    ),
    speech(
      { x: 49, y: 40, maxW: 42, tail: 'top-right' },
      'That main trunk weighs as much as a barn—I can’t budge it alone!',
      'هذا الجذع الرئيسي يزن أطناناً… لن أستطيع تحريكه وحدي!',
    ),
    speech(
      { x: 49, y: 53, maxW: 34, tail: 'bottom-right' },
      'Shoulder to shoulder, partner—on three, heave with everything we’ve got!',
      'كتفاً بكتف يا صديقي… عند الثلاثة، ادفع بكل ما أوتيت من قوة!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 46, tail: 'top-left' },
      'Haha—even the three little cubs are clearing the branches! Keep pulling, team!',
      'هاها… حتى الجراء الثلاثة تسحب الأغصان معنا! واصلوا الشد أيها الأبطال!',
    ),
  ],
  '/stories/winter-wolf-flute/images/07.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'With an earth-shaking thunderclap, the blue glacier wall finally shattered!',
      'وبدويٍّ هزّ الجبال، تحطّم جدار الجليد الأزرق أخيراً!',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Now!! One final shove before the wave reaches the fork!!',
      'الآن!! دفعةٌ أخيرة قبل أن تصل الموجة إلى المفترق!!',
    ),
    speech(
      { x: 2, y: 56, maxW: 38, tail: 'top-right' },
      'There it goes!! Roll clear into the eastern waterfall channel!!',
      'تحرّك أخيراً!! تدحرج الجذع وفتح طريق الشلال الشرقي!!',
    ),
    narr(
      { right: 2, y: 61, maxW: 38 },
      'The roaring turquoise torrent curved harmlessly away from the valley homes.',
      'فاندفع السيل الفيروزي الهادر بأمان بعيداً عن منازل الوادي.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 42, tail: 'top-right' },
      'We saved every roof in the valley! Let’s sing the spring awake, my friend!',
      'أنقذنا كل بيتٍ في الوادي! لنعزف معاً أغنية استيقاظ الربيع يا صديقي!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Wooden flute and silver howl echoed together through the sunlit mist.',
      'فامتزج صوت الناي الخشبي بعواء الذئب الفضي وسط رذاذ الشمس المشرق.',
    ),
  ],
  '/stories/winter-wolf-flute/images/08.webp': [
    narr(
      { x: 2, y: 2, maxW: 40 },
      'Beneath a vivid spring rainbow, the entire village rushed onto the bridge cheering in tearful relief.',
      'وتحت قوس قزحٍ ربيعي زاهٍ، تدفّق أهل القرية فوق الجسر يهتفون بفرحٍ وامتنان.',
    ),
    speech(
      { x: 2, y: 49, maxW: 42, tail: 'top-right' },
      'Look up on the crag! Badr and the Silver Frost Wolf turned the glacier flood aside together!',
      'انظروا فوق الصخرة! لقد حوّل بدرٌ وذئب الثلج الفضي سيل الجليد معاً!',
    ),
    speech(
      { right: 2, y: 49, maxW: 40, tail: 'top-left' },
      'Hear that cheering, giant? Nobody in the highlands will ever fear you again.',
      'أتسمع هذا الهتاف أيها العملاق؟ لن يخشاك أحدٌ في الجبال بعد اليوم.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Warm bread and fresh river trout by the cairn—our humble thanks to the mountain’s true guardians!',
      'خبزٌ دافئ وسمكٌ طازج عند حجر الغابة… شكرنا المتواضع لحراس الجبل الحقيقيين!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Through purple and golden crocuses bounded three fearless cubs under a bright spring sky.',
      'وبين أزهار الزعفران البنفسجية والذهبية قفزت الجراء الثلاثة بمرح تحت سماء الربيع.',
    ),
  ],
  '/stories/winter-wolf-flute/images/09.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'As emerald northern lights ribboned across the spring twilight, peace settled over ridge and valley alike.',
      'ومع تألّق الشفق الأخضر فوق غسق الربيع، عمّ السلام القمة والوادي معاً.',
    ),
    speech(
      { right: 2, y: 2, maxW: 40, tail: 'bottom-left' },
      'Look at those sleepy cubs—they wore themselves out chasing wildflowers all afternoon.',
      'انظر إلى هذه الجراء الناعسة… لقد أرهقت نفسها بمطاردة أزهار الربيع طوال النهار.',
    ),
    speech(
      { right: 2, y: 31, maxW: 36, tail: 'bottom-left' },
      'Every warm lantern down in the village is glowing safely tonight.',
      'كل فانوسٍ دافئ أسفل الوادي يضيء بأمانٍ الليلة.',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 44, tail: 'top-right' },
      'Rest easy, old friend… winter or spring, our song watches over these pines.',
      'انعم بالراحة يا صديقي القديم… في الشتاء أو الربيع، أغنيتنا تحرس غابة الصنوبر هذه.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'Upon the village archway stood a newly carved oak medallion: a silver wolf crossed gently with a flute.',
      'وعلى بوابة القرية نُقشت قلادةٌ خشبية جديدة: ذئبٌ فضي يتقاطع برفق مع نايٍ خشبي.',
    ),
  ],

  // ── Chapter 3: The Festival of the Northern Lights (مهرجان الشفق القطبي) ──
  '/stories/winter-wolf-flute/images/10.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'When winter returned to the highlands, the village hung warm golden lanterns along the bridge for Guardian’s Night.',
      'وحين عاد الشتاء إلى الجبال، علّق أهل القرية الفوانيس الذهبية فوق الجسر احتفالاً بليلة الحارس.',
    ),
    speech(
      { x: 2, y: 24, maxW: 42, tail: 'top-right' },
      'Even the old glacier wall looks peaceful beneath tonight’s lantern glow!',
      'حتى جدار الجليد العظيم يبدو هادئاً تحت ضياء فوانيس الليلة!',
    ),
    narr(
      { x: 2, y: 35, maxW: 42 },
      'Suddenly, a fierce mountain gust swept a little child’s red lantern up toward the dark snowy pass!',
      'وفجأةً، خطفت ريحٌ جبلية عاتية فانوس طفلةٍ صغيرة نحو الممر الثلجي المظلم!',
    ),
    speech(
      { x: 2, y: 56, maxW: 42, tail: 'top-right' },
      'Little Lina ran after her lantern toward the upper pines—bring torches, hurry!!',
      'ركضت الصغيرة لينا خلف فانوسها نحو غابة الصنوبر العليا… أحضروا المصابيح سريعاً!!',
    ),
    speech(
      { x: 2, y: 68, maxW: 40, tail: 'bottom-left' },
      'Don’t worry—I know every ridge trail! I’ll find her before the frost deepens!',
      'لا تقلقوا… أعرف كل دروب القمة! سأجدها قبل أن يشتد الصقيع!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'High among the pines, the giant Silver Wolf and three warm cubs already shielded the little girl from the wind.',
      'وعند أشجار الصنوبر العليا، كان الذئب الفضي وجراؤه الثلاثة قد أحاطوا بالطفلة ليحموها من الريح.',
    ),
  ],
  '/stories/winter-wolf-flute/images/11.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'Through gently falling snow came Badr’s lantern—finding little Lina laughing safely beside the Silver Wolf.',
      'وعبر الثلج المتساقط وصل فانوس بدر… ليجد الصغيرة لينا تضحك بأمانٍ إلى جوار الذئب الفضي.',
    ),
    speech(
      { x: 2, y: 17, maxW: 42, tail: 'bottom-right' },
      'Thank goodness you’re safe, Lina—and thank you again, old friend!',
      'الحمد لله أنكِ بخير يا لينا… وشكراً لك مجدداً يا صديقي القديم!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 46, tail: 'top-right' },
      'Look at those three little cubs cheering—they kept her hands warm all by themselves!',
      'انظروا إلى الجراء الثلاثة وهي تقفز فرحاً… لقد دفّأت يديها وحدها في البرد!',
    ),
    narr(
      { right: 2, y: 2, maxW: 42 },
      'Perched happily atop the Silver Wolf’s warm back, Lina rode down the lantern-lit forest path.',
      'وجالسةً بسعادة فوق ظهر الذئب الفضي الدافئ، عادت لينا عبر درب الغابة المضيء.',
    ),
    speech(
      { right: 2, y: 41, maxW: 42, tail: 'top-left' },
      'Hold tight to his silver fur, Lina—the village bridge is just past the next bend!',
      'تمسّكي جيداً بفرائه الفضي يا لينا… جسر القرية خلف هذا المنعطف مباشرةً!',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Lina!! Under the carved wolf archway—our guardian brought her right home!',
      'لينا!! تحت قوس الذئب المنقوش… لقد أعادها حارس الجبل إلينا سالمة!',
    ),
  ],
  '/stories/winter-wolf-flute/images/12.webp': [
    narr(
      { x: 7, y: 6, maxW: 40 },
      'On the lantern-lit bridge, tearful parents embraced their child while villagers bowed deeply to the Silver Wolf.',
      'وفوق الجسر المضاء، احتضن الوالدان طفلتهما بدموع الفرح بينما انحنى أهل القرية شكراً للذئب الفضي.',
    ),
    speech(
      { x: 7, y: 27, maxW: 36, tail: 'top-right' },
      'You saved our daughter tonight—this village is your home too!',
      'لقد أنقذت ابنتنا الليلة… وهذه القرية بيتك أيضاً!',
    ),
    narr(
      { x: 14, y: 42, maxW: 36 },
      'High on the pine crag, Badr raised his flute—and the Silver Wolf and all three cubs sang to the sky.',
      'وفوق صخرة الصنوبر رفع بدرٌ نايه… فانطلق عواء الذئب الفضي وجرائه الثلاثة نحو السماء.',
    ),
    speech(
      { x: 7, y: 61, maxW: 40, tail: 'top-right' },
      'Listen to those three tiny voices joining our melody for the very first time!',
      'اسمعوا تلك الأصوات الثلاثة الصغيرة تشارك في لحننا للمرة الأولى!',
    ),
    narr(
      { x: 7, bottom: 5, maxW: 40 },
      'Across the starry peaks unfurled dazzling curtains of emerald, violet, and gold.',
      'فتلألأت فوق القمم المرصّعة بالنجوم ستائر ساحرة من الشفق الأخضر والبنفسجي والذهبي.',
    ),
    speech(
      { right: 7, bottom: 5, maxW: 40, tail: 'top-left' },
      'Look up, everyone—the whole mountain is answering their song with northern lights!',
      'انظروا إلى السماء جميعاً… الجبل كله يردُّ على أغنيتهما بأضواء الشفق!',
    ),
  ],
  '/stories/winter-wolf-flute/images/13.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'Beneath floating sky-lanterns and dancing emerald aurora, the whole highland village celebrated together.',
      'وتحت الفوانيس الطائرة وأضواء الشفق الراقصة، احتفل أهل القرية الجبلية جميعاً في الساحة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'A woven pine-and-berry wreath for our noble Snow Wolf—and endless snow-games for the cubs!',
      'إكليلٌ من الصنوبر والتوت لذئب الثلج النبيل… ولعبٌ لا ينتهي في الثلج مع الجراء!',
    ),
    speech(
      { x: 26, y: 58, maxW: 38, tail: 'top-right' },
      'Haha, easy there, little furballs—we brought warm roast chestnuts for all of you!',
      'هاها، على مهلكما أيتها الجراء المرحة… أحضرنا كستناء دافئة لكم جميعاً!',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Accept this silver-ringed cedar flute, Badr—carved by the whole village to carry our gratitude.',
      'اقبل هذا الناي المصنوع من خشب الأرز وحلقات الفضة يا بدر… هدية القرية كلها امتناناً لك.',
    ),
    speech(
      { right: 2, y: 68, maxW: 36, tail: 'bottom-left' },
      'Brothers of winter and spring… never parted, whatever storm blows.',
      'أخوان في الشتاء والربيع… لا تفرّقنا أي عاصفة.',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 44 },
      'Under the emerald sky, giant wolf and young piper sealed a silent promise for every season to come.',
      'وتحت سماء الشفق، عقد الذئب العملاق وعازف الناي عهداً صامتاً لكل الفصول القادمة.',
    ),
  ],
  '/stories/winter-wolf-flute/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'At rosy golden dawn, emerald northern lights melted gently into bright morning across the snow-crowned peaks.',
      'وعند الفجر الوردي الذهبي، ذابت أضواء الشفق برفق في صباحٍ مشرق فوق القمم المثلجة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 42, tail: 'bottom-left' },
      'Look at the valley below—every chimney is curling peacefully with morning smoke.',
      'انظر إلى الوادي في الأسفل… كل مدخنةٍ ترسل دخان الصباح بأمانٍ وسلام.',
    ),
    speech(
      { x: 2, bottom: 26, maxW: 44, tail: 'top-right' },
      'Our silver-ringed flute sounds even sweeter when the whole pack listens beside me!',
      'صوت ناينا الفضي يبدو أعذب حين يصغي القطيع كله إلى جانبي!',
    ),
    speech(
      { x: 2, bottom: 14, maxW: 44, tail: 'top-right' },
      'Stay free upon the ridges, my friend—whenever the aurora calls, our song will answer.',
      'ابقَ حراً فوق القمم يا صديقي… وكلما نادانا الشفق ستجيب أغنيتنا.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'By the warm cottage window waited cedar flute, crimson ribbon, and a bright brass pine-lantern.',
      'وعند نافذة الكوخ الدافئ استقر ناي الأرز والوشاح القرمزي وفانوس الصنوبر المضيء.',
    ),
  ],

  // ── Chapter 4: The Thaw of the Emerald Valley (ذوبان الوادي الزمردي) ──────
  '/stories/winter-wolf-flute/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 44 },
      'When spring thaw sent waterfalls roaring down emerald cliffs, Badr and the Silver Wolf heard urgent cries from the creek.',
      'ومع ذوبان الثلوج وتدفق الشلالات فوق المنحدرات الخضراء، سمع بدر والذئب الفضي استغاثةً عند النهر.',
    ),
    narr(
      { x: 2, y: 46, maxW: 42 },
      'Swollen snowmelt had tilted the log footbridge, stranding Lina and two elders atop a mossy boulder.',
      'كان تيار الذوبان قد أزاح الجسر الخشبي، فعلقَت لينا وشيخان فوق صخرةٍ وسط المجرى.',
    ),
    speech(
      { x: 2, bottom: 2, maxW: 44, tail: 'top-right' },
      'Hold steady on the rock, Lina—Badr and the Snow Wolf are right above the rapids!',
      'اثبتي فوق الصخرة يا لينا… بدر وذئب الثلج وصلا للتو فوق المنحدر!',
    ),
    narr(
      { x: 52, y: 46, maxW: 26 },
      'One crisp flute note cut clear across the foam.',
      'شقّت نغمة نايٍ صافية هدير المياه.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Carry the rope across, my brother—let’s pull that timber beam back into place!',
      'اعبر بالحبل إلى الضفة يا أخي… لنعيد تثبيت جذع الجسر في مكانه!',
    ),
  ],
  '/stories/winter-wolf-flute/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'With villagers hauling the rope and the Silver Wolf steadying the timber, everyone stepped safely onto spring grass!',
      'وبتكاتف القرويين وثبات الذئب الفضي فوق الجذع، عبر الجميع بأمانٍ إلى المرج الأخضر!',
    ),
    speech(
      { right: 2, y: 2, maxW: 36, tail: 'bottom-left' },
      'Thank you again, noble guardian—even the cubs came to cheer us across!',
      'شكراً لك مجدداً أيها الحارس النبيل… حتى الجراء جاءت تحيّي عبورنا!',
    ),
    narr(
      { x: 2, y: 34, maxW: 38 },
      'Soon the repaired bridge bloomed with wildflower garlands as villagers shared warm loaves and spring berries.',
      'وسرعان ما تزيّن الجسر بأكاليل الأزهار وتقاسم القرويون الخبز والتوت وسط المرج المشمس.',
    ),
    speech(
      { right: 2, y: 34, maxW: 36, tail: 'bottom-left' },
      'Look at those four sleepy cubs curling up right beside the picnic basket!',
      'انظروا إلى الجراء الأربعة وهي تغفو بسلامٍ إلى جوار سلة النزهة!',
    ),
    narr(
      { x: 2, y: 67, maxW: 40 },
      'At sunset, emerald northern lights awakened early as Badr’s cedar flute sent glowing wind-ribbons drifting across the valley.',
      'وعند الغروب أشرق الشفق الزمردي فانسابت مع ناي بدر شرائط نسيمٍ مضيئة فوق الوادي.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 44, tail: 'top-left' },
      'Winter frost or emerald spring… our mountain song watches over every valley hearth.',
      'سواء في صقيع الشتاء أم ربيع الوادي… أغنية الجبل تحرس كل بيتٍ في القرية.',
    ),
  ],
  '/stories/winter-wolf-flute/images/17.webp': [
    narr(
      { x: 2, y: 2, maxW: 46 },
      'High above the blooming pine valley, shimmering curtains of emerald and gold aurora crowned the spring twilight.',
      'وفوق وادي الصنوبر المزهر، توّجت ستائر الشفق الزمردي والذهبي سماء غسق الربيع.',
    ),
    speech(
      { right: 2, y: 2, maxW: 38, tail: 'bottom-left' },
      'Hear how the wind carries every note down past the river bridge and chimneys?',
      'أتسمع كيف تحمل الريح كل نغمةٍ نحو الجسر ومداخن القرية في الأسفل؟',
    ),
    speech(
      { right: 2, y: 25, maxW: 38, tail: 'bottom-left' },
      'The snow is melting into wildflowers, old friend—and the whole pack is growing strong!',
      'تذوب الثلوج فتتفتح الأزهار البرّية يا صديقي… والقطيع كله يكبر بقوّةٍ وسلام!',
    ),
    speech(
      { x: 2, bottom: 16, maxW: 44, tail: 'top-right' },
      'Whatever season crosses these peaks next, our flute and your howl will greet it together.',
      'أيّاً كان الفصل الذي سيعبر هذه القمم، فسيستقبله ناينا وعواؤك معاً.',
    ),
    narr(
      { x: 2, bottom: 2, maxW: 46 },
      'By the rustic window glowed silver-ringed flute, crimson ribbon, brass lantern, and purple spring crocuses.',
      'وعند النافذة الخشبية استقر الناي الفضي والوشاح القرمزي والفانوس وأزهار الزعفران البنفسجية.',
    ),
  ],
};
