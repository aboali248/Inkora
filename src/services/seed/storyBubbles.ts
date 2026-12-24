import type { Localized } from '@/types/common';

/**
 * Story text placed on top of each page image.
 * `x` and `y` are percentages from the top-left corner of the image.
 * Edit the English and Arabic text here freely; the reader shows the one matching the site language.
 * kind: "speech" = white bubble, "narration" = dark caption box.
 */
export interface StoryBubble {
  kind: 'speech' | 'narration';
  x: number;
  y: number;
  text: Localized;
}

const narr = (x: number, y: number, en: string, ar: string): StoryBubble => ({ kind: 'narration', x, y, text: { en, ar } });
const speech = (x: number, y: number, en: string, ar: string): StoryBubble => ({ kind: 'speech', x, y, text: { en, ar } });

export const STORY_BUBBLES: Record<string, StoryBubble[]> = {
  '/pages/page-01.jpg': [
    narr(2, 60, "The rain never stops over the old road.", "المطر ما بيقفش على الطريق القديم."),
    speech(52, 30, "Who sent you?", "مين بعتك؟"),
  ],
  '/pages/moonlit-blade/02.jpg': [
    narr(2, 2, "Something in the mist is following the moon.", "حاجة في الضباب بتتبع القمر."),
    speech(54, 68, "Show yourself.", "اظهر."),
  ],
  '/pages/moonlit-blade/03.jpg': [
    narr(2, 2, "She laid the blade down, and the shrine went quiet.", "حطّت السيف على الأرض، والمعبد سكت."),
    speech(54, 36, "I came to end this.", "جيت أنهي الموضوع ده."),
  ],
  '/pages/moonlit-blade/04.jpg': [
    narr(2, 4, "Alone in the grass, under the biggest moon of the year.", "لوحدها في الحشيش، تحت أكبر قمر في السنة."),
    speech(50, 78, "The curse ends tonight.", "اللعنة بتخلص الليلة."),
  ],
  '/pages/moonlit-blade/05.jpg': [
    narr(2, 70, "One pull of the blade, and the mist tore open.", "سحبة واحدة للسيف، والضباب اتشق."),
    speech(52, 80, "Now, moon. Let go.", "دلوقتي يا قمر، سيب."),
  ],
  '/pages/page-03.jpg': [
    narr(2, 2, "Every memory here has a price tag.", "كل ذكرى هنا ليها سعر."),
    speech(54, 66, "I need one memory back.", "عايزة ذكرى واحدة ترجع."),
  ],
  '/pages/neon-requiem/02.jpg': [
    narr(2, 70, "The job pays well. Her past pays more.", "الشغلانة بتدفع كويس، وماضيها بيدفع أكتر."),
    speech(52, 36, "Erase the file. Keep the girl.", "امسح الملف، واسيب البنت."),
  ],
  '/pages/neon-requiem/03.jpg': [
    narr(2, 2, "When the last sign goes dark, the city forgets too.", "لما آخر لافتة تنطفي، المدينة هتنسى كمان."),
    speech(28, 70, "Don't look at the sign.", "ماتبصش على اللافتة."),
  ],
  '/pages/neon-requiem/04.jpg': [
    narr(4, 4, "Six locks, six lies, one way in.", "ست أقفال، ست أكاذيب، ودخلة واحدة."),
    speech(50, 66, "Heartbeat is steady. Go.", "نبض القلب مستقر. يلا."),
  ],
  '/pages/neon-requiem/05.jpg': [
    narr(4, 4, "She walked into the glow and didn't look back.", "مشيت داخل الضوء من غير ما أبص ورا."),
    speech(52, 62, "Coming back?", "هترجعي؟"),
  ],
  '/pages/starbound-teahouse/01.jpg': [
    narr(4, 4, "The kettle is always warm for late travelers.", "الإبريق دايمًا سخن للمسافرين المتأخرين."),
    speech(52, 64, "One cup, please. Just one.", "كوباية واحدة من فضلك."),
  ],
  '/pages/starbound-teahouse/02.jpg': [
    narr(4, 4, "Tonight the stars came in for tea.", "الليلة النجوم دخلت تشرب شاي."),
    speech(50, 62, "They like the honey kind.", "هما بيحبوا اللي فيه عسل."),
  ],
  '/pages/starbound-teahouse/03.jpg': [
    narr(4, 80, "Someone drew the constellation of a friend.", "حد رسم كوكبة لصاحبه."),
    speech(52, 10, "Hold still, I'm almost done.", "استني شوية، خلصت تقريبًا."),
  ],
  '/pages/starbound-teahouse/04.jpg': [
    narr(4, 4, "Two bowls of soup, and the whole sky leaning in.", "طبقين شوربة، والسما كلها ميلة تسمع."),
    speech(52, 66, "The sky is listening.", "السما بتسمع."),
  ],
  '/pages/crimson-orchard/01.jpg': [
    narr(4, 4, "Her seat stayed empty. Nobody moved it.", "كرسيها فضل فاضي، ومحدش حركه."),
    speech(52, 62, "Who keeps saying her name?", "مين فضل بيقول اسمها؟"),
  ],
  '/pages/crimson-orchard/02.jpg': [
    narr(4, 80, "A note under the door. No name, only a date.", "ورقة تحت الباب. من غير اسم، بس تاريخ."),
    speech(50, 10, "Meet me at the gate. Midnight.", "قابلني عند البوابة. نص الليل."),
  ],
  '/pages/crimson-orchard/03.jpg': [
    narr(4, 4, "The old class photo was turned face down for a reason.", "صورة الفصل القديمة كانت مقلوبة لسبب."),
    speech(52, 66, "Don't turn it back.", "ماترجعهاش."),
  ],
  '/pages/crimson-orchard/04.jpg': [
    narr(3, 3, "At dusk, the orchard whispers the names of the silent.", "مع الغروب، البستان بيهمس بأسامي اللي ساكتين."),
    speech(58, 60, "Did you hear that?", "سمعت ده؟"),
  ],
  '/pages/crimson-orchard/05.jpg': [
    narr(3, 86, "A single shoe on the grass. She never reached the gate.", "جزمة واحدة على الحشيش. هي ماوصلتش للبوابة."),
    speech(57, 31, "She was right here.", "كانت هنا بالظبط."),
  ],
  '/pages/ashen-crown/01.jpg': [
    narr(30, 3, "The capital still smokes after three winters.", "العاصمة لسه بتدخن بعد تلات شتاوات."),
    speech(34, 74, "Your Majesty, the gates are open.", "يا جلالة الملك، البوابات مفتوحة."),
  ],
  '/pages/ashen-crown/02.jpg': [
    narr(30, 3, "The crown chose him. The court did not.", "التاج اختاره هو، والبلاط ما اختارهوش."),
    speech(52, 57, "The crown doesn't lie.", "التاج مابيكدبش."),
    narr(54, 86, "Only his shadow still wears the crown.", "الضل بس هو اللي لابس التاج."),
  ],
  '/pages/ashen-crown/03.jpg': [
    narr(3, 3, "Three winters of war, and the gates still burn.", "تلات شتاوات حرب، والبوابات لسه بتتحرق."),
    speech(57, 58, "I see my own face in the embers.", "شايف وشي في الجمر."),
    narr(54, 68, "They followed him out of the ashes.", "اتبعوه خارج الرماد."),
  ],
  '/pages/ashen-crown/04.jpg': [
    speech(42, 5, "Keep walking. The road is long.", "كملوا. الطريق طويل."),
    narr(68, 80, "Thousands followed the road out of the capital.", "آلاف مشيوا في الطريق برا العاصمة."),
  ],
  '/pages/page-02.jpg': [
    narr(2, 2, "Beyond the ridge, the old oath still burns.", "ورا الجبل، القسم القديم لسه بيتحرق."),
    speech(56, 52, "The oath is still alive.", "القسم لسه عايش."),
  ],
  '/pages/echo-protocol/01.jpg': [
    narr(3, 3, "The machine remembers what she tried to forget.", "الماكينة فاكرة اللي هي حاولت تنساه."),
    speech(3, 58, "Wake up. Please.", "صاحي؟ فوق، أرجوك."),
    speech(56, 38, "Her pulse is still there.", "نبضها لسه موجود."),
    narr(3, 88, "Its eye opened for the first time in eleven years.", "عينها اتفتحت لأول مرة من إحدى عشرة سنة."),
  ],
  '/pages/echo-protocol/02.jpg': [
    narr(3, 2, "At dawn, the transport landed with the machine inside.", "عند الفجر الطيارة نزلت والماكينة جوها."),
    speech(3, 44, "Hold on. It is waking up.", "استنى. بتفوق."),
    speech(56, 40, "Hello again.", "أهلاً تاني."),
    narr(3, 54, "The steel giant stood up, and the gantry shook.", "العملاق الحديد وقف، والجانتري اهتز."),
  ],
  '/pages/echo-protocol/03.jpg': [
    narr(3, 3, "The city below had been empty for eleven years.", "المدينة اللي تحت فضيت من إحدى عشرة سنة."),
    speech(32, 40, "Something is answering me.", "فيه حاجة بترد عليا."),
    narr(54, 36, "A red line runs straight to the river.", "خط أحمر بيجري على طول لحد النهر."),
    speech(4, 68, "Stay where I can see you.", "خليك في مكان أشوفك فيه."),
    narr(2, 90, "It knelt by the water and waited.", "ركع جنب الميه واستنى."),
  ],
  '/pages/echo-protocol/04.jpg': [
    narr(3, 3, "The hangar lights came on, one tower at a time.", "أنوار الهانجار اتفتحت برج ورا التاني."),
    speech(4, 58, "Echo, can you hear me?", "إيكو، بتسمعيني؟"),
    speech(56, 40, "Don't leave me alone again.", "ماتسيبنيش لوحدي تاني."),
    narr(3, 68, "Its eye turned toward her voice.", "عينها لفت على صوتها."),
  ],
  '/pages/echo-protocol/05.jpg': [
    narr(3, 3, "Two years of quiet, and the hangar still hummed.", "سنتين هدوء، والهانجار لسه بيطن."),
    speech(60, 26, "Stay with me, Echo.", "خليك معايا يا إيكو."),
  ],
  '/pages/lantern-alley/01.jpg': [
    narr(3, 3, "The rain turned the whole street to silver.", "المطر حوّل الشارع كله لفضة."),
    speech(3, 62, "Did you bring an umbrella?", "جبتي شمسية؟"),
    speech(56, 56, "I... forgot mine.", "أنا... نسيت بتاعتي."),
    narr(56, 70, "Under one umbrella, the walk home got longer.", "تحت شمسية واحدة، المشوار للبيت بقى أطول."),
  ],
  '/pages/lantern-alley/02.jpg': [
    narr(3, 3, "The late ramen stall was the last warm light on the street.", "عربية الرامن المتأخرة كانت آخر نور دافي في الشارع."),
    speech(3, 38, "One bowl, on the house.", "طبق واحد، على الحساب."),
    speech(64, 36, "You always say that.", "إنت دايماً بتقول كده."),
    narr(56, 88, "They walked home the long way.", "مشيوا الطريق الطويل للبيت."),
  ],
  '/pages/lantern-alley/03.jpg': [
    narr(3, 3, "The letter came the same night the bells rang.", "الجواب وصل نفس الليلة اللي الأجراس دقت فيها."),
    speech(2, 70, "It says he is coming back.", "مكتوب إنه راجع."),
    narr(56, 40, "He waited under the lamp, as promised.", "استنى تحت الفانوس زي ما وعد."),
    speech(3, 88, "Say it, after all this rain.", "قولها، بعد كل المطر ده."),
  ],
  '/pages/lantern-alley/04.jpg': [
    narr(3, 2, "Some nights the lanterns are the only thing that waits.", "في ليالي الفوانيس بس اللي بتستنى."),
    speech(4, 20, "Don't go yet.", "ماتمشيش لسه."),
    narr(3, 44, "She turned, and the rain stopped for one second.", "لفّت، والمطر وقف ثانية."),
    speech(62, 60, "Hold on.", "استنى."),
    narr(3, 86, "Closer than the rain.", "أقرب من المطر."),
  ],
  '/pages/iron-petal/01.jpg': [
    narr(4, 4, "The guilds knock politely. Then they stop knocking.", "النقابات بتخبط بأدب، وبعدين بتبطل تخبط."),
    speech(52, 64, "Open the door, inventor.", "افتحي الباب يا مخترعة."),
  ],
  '/pages/iron-petal/02.jpg': [
    narr(4, 80, "The petals opened, and the square went silent.", "البتلات اتفتحت، والميدان سكت."),
    speech(50, 10, "It's not a weapon. It's a promise.", "ده مش سلاح، ده وعد."),
  ],
  '/pages/iron-petal/03.jpg': [
    narr(4, 4, "Her mentor gave her one gear. It was the key to everything.", "أستاذها أداها ترس واحد. كان مفتاح كل حاجة."),
    speech(52, 66, "Keep this. It opens the city.", "خليه معاكِ، ده بيفتح المدينة."),
  ],
  '/pages/iron-petal/04.jpg': [
    narr(4, 80, "Four gears, four clues, one city waiting for the bloom.", "أربع تروس، أربع أدلة، ومدينة مستنية التفتح."),
    speech(50, 10, "Time to bloom.", "وقت التفتح."),
  ],
  '/pages/starbound-teahouse/05.jpg': [
    narr(4, 4, 'Four small windows, four small wishes.', 'أربع شبابيك صغيرين، وأربع أمنيات.'),
    speech(50, 64, 'Make a wish on the owl.', 'اتمني على البومة.'),
  ],
  '/pages/starbound-teahouse/06.jpg': [
    narr(4, 4, 'The paper boat floated on the puddle, carrying a star home.', 'المركب الورق طافت على البركة، وشايلة نجمة للبيت.'),
    speech(50, 64, "Look! It's carrying a star.", 'شوف! شايلة نجمة.'),
  ],
  '/pages/crimson-orchard/06.jpg': [
    narr(3, 3, "One bulb still burns at the end of the hall.", "لمبة واحدة لسه منورة في آخر الممر."),
    speech(3, 52, "Whoever left this apple knew my name.", "اللي سابلي التفاحة دي كان عارف اسمي."),
    narr(56, 84, "Something else is in the room with me.", "فيه حاجة تانية في الأوضة معايا."),
  ],
  '/pages/ashen-crown/05.jpg': [
    narr(27, 2, "The bridge was the last road out.", "الكوبري كان آخر طريق للخروج."),
    speech(30, 76, "Let them watch the bridge burn.", "خليهم يشوفوا الكوبري بيتحرق."),
    speech(2, 46, "They will never forgive this.", "ماحدش هيسامحك على ده."),
    speech(76, 84, "We rebuild from the ash.", "هنبني من تاني من الرماد."),
  ],
  '/pages/echo-protocol/06.jpg': [
    narr(3, 3, "The launch window opened at 06:12.", "نافذة الإطلاق اتفتحت الساعة 6 و12."),
    speech(3, 40, "Go! Go! Go!", "يلا! يلا! يلا!"),
    narr(56, 68, "Echo rose through the clouds.", "إيكو طلعت فوق السحاب."),
  ],
  '/pages/lantern-alley/05.jpg': [
    narr(3, 3, "Spring came early to the river town.", "الربيع جه بدري على بلدة النهر."),
    speech(4, 36, "Is that for me?", "ده ليا؟"),
    speech(56, 40, "Two, please. The white ones.", "اتنين، لو سمحت. الأبيض."),
    narr(56, 88, "They sat by the river until the lanterns came on.", "قعدوا جنب النهر لحد ما الفوانيس اتنورت."),
  ],
  '/pages/lantern-alley/06.jpg': [
    narr(3, 3, "The last train had already left.", "آخر قطر كان مشي خلاص."),
    speech(3, 58, "Wait! Take my hand!", "استني! خدي إيدي!"),
    speech(62, 38, "I can't stop now!", "مش قادرة أقف دلوقتي!"),
    narr(3, 88, "Almost, almost...", "قرب، قرب..."),
  ],
  '/pages/iron-petal/05.jpg': [
    narr(4, 4, 'She climbed the clocktower with the bloom in her hand.', 'طلعت برج الساعة وهي شايلة التفتح في إيدها.'),
    speech(50, 64, 'Almost at the top.', 'قربنا من فوق.'),
  ],
  '/pages/moonlit-blade/06.jpg': [
    narr(2, 74, 'At dawn the blade rested, and the curse was finally gone.', 'مع الفجر السيف ارتاح، واللعنة خلاص راحت.'),
    speech(56, 82, 'Rest now.', 'ارتاحي دلوقتي.'),
  ],
  '/pages/neon-requiem/06.jpg': [
    narr(4, 4, 'The city lit up for her, one tower at a time.', 'المدينة نوّرت ليها، برج ورا برج.'),
    speech(50, 64, 'Last stop: the tower.', 'المحطة الأخيرة: البرج.'),
  ],
};
