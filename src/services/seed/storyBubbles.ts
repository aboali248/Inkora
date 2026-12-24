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
    narr(3, 3, "Every login takes a little more of her.", "كل تسجيل دخول بياخد منها حاجة زيادة."),
    narr(56, 4, "The city sells memories by the hour.", "المدينة بتبيع الذكريات بالساعة."),
    speech(3, 40, "Just one more upload.", "رفع واحد كمان بس."),
    speech(56, 56, "Not that room.", "مش الأوضة دي."),
    narr(2, 86, "Everyone here walks with a memory they cannot keep.", "الكل هنا ماشي بذكرى مش قادر يحتفظ بيها."),
    speech(56, 70, "Who is crying inside my eyes?", "مين بيعيّط جوه عينيا؟"),
  ],
  '/pages/neon-requiem/05.jpg': [
    narr(3, 3, "The city hid her face on every tower.", "المدينة خبت وشها على كل برج."),
    speech(2, 60, "The firewall cracked again.", "الحماية اتكسرت تاني."),
    narr(56, 36, "She had one door left to open.", "فضل باب واحد بس تفتحه."),
    speech(3, 86, "Open it. Just this once.", "افتحه. مرة واحدة بس."),
  ],
  '/pages/starbound-teahouse/01.jpg': [
    narr(3, 3, "The teahouse by the river opens only when the stars come out.", "المقهى اللي جنب النهر بيفتح بس لما النجوم تطلع."),
    speech(3, 40, "Tea first. Stars second.", "الشاي الأول. والنجوم بعدين."),
    speech(52, 36, "Is this the place?", "ده المكان ده؟"),
    narr(56, 70, "A star fell, and the old woman smiled.", "نجمة وقعت، والست العجوزة ابتسمت."),
  ],
  '/pages/starbound-teahouse/02.jpg': [
    narr(3, 3, "Every cup here has a different star painted on it.", "كل فنجان هنا عليه نجمة مختلفة."),
    speech(3, 28, "Did you see that comet?", "شفتي المذنب ده؟"),
    speech(56, 30, "Almost. One more star.", "كمان نجمة واحدة."),
    narr(3, 58, "Only the garden lanterns were still awake.", "الفوانيس اللي في الجنينة كانت لسه صاحية."),
  ],
  '/pages/starbound-teahouse/03.jpg': [
    narr(3, 3, "The teahouse on the lake was full every night.", "المقهى اللي على البحيرة كان مليان كل ليلة."),
    speech(4, 36, "Tell me the story again!", "احكيها تاني!"),
    narr(54, 56, "Her map had the whole lake in it.", "خريطتها فيها البحيرة كلها."),
    narr(56, 88, "Thousands of lanterns rose over the lake.", "آلاف الفوانيس طلعت فوق البحيرة."),
  ],
  '/pages/starbound-teahouse/04.jpg': [
    narr(3, 3, "Autumn came, and the teahouse kept its lights on.", "الخريف جه، والمقهى فضل منور."),
    speech(4, 26, "You came back.", "رجعت تاني."),
    speech(56, 26, "Only for the soup.", "عشان الشوربة بس."),
    narr(3, 54, "Nobody here says goodbye to the sky.", "محدش هنا بيودع السما."),
  ],
  '/pages/crimson-orchard/01.jpg': [
    narr(3, 3, "At dusk, the gate was open. Nobody had opened it.", "مع الغروب البوابة كانت مفتوحة. محدش فتحها."),
    speech(3, 34, "Someone left the apple here.", "حد سايب التفاحة هنا."),
    speech(56, 36, "I heard them counting.", "سمعتهم بيعدّوا."),
    narr(56, 64, "Five of them, standing still between the trees.", "خمسة واقفين ساكتين بين الشجر."),
  ],
  '/pages/crimson-orchard/02.jpg': [
    narr(3, 3, "Bitten apples lay where the lockers ended.", "تفاح متعضوض كان مرمي عند آخر الدواليب."),
    narr(2, 32, "Her face is on every wall now.", "وشها بقى على كل حيطة."),
    speech(3, 60, "Who put these up?", "مين علّق دول؟"),
    narr(63, 32, "A drawing, still warm from someone's hand.", "رسمة، لسه دافية من إيد حد."),
    narr(56, 70, "The gate was open again.", "البوابة اتفتحت تاني."),
  ],
  '/pages/crimson-orchard/03.jpg': [
    narr(3, 3, "The archive kept every student's last photo.", "الأرشيف كان فيه آخر صورة لكل طالب."),
    speech(3, 36, "Read the last page first.", "اقري آخر صفحة الأول."),
    speech(56, 40, "It was blank this morning.", "كانت فاضية الصبح."),
    narr(56, 64, "The school was lit, though nobody was inside.", "المدرسة كانت منورة، مع إن محدش كان جوه."),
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
    narr(3, 3, "Every gear in the city was built by hand.", "كل ترسة في المدينة اتعملت بإيد."),
    speech(3, 62, "Almost. One more turn.", "كمان لفة واحدة."),
    speech(56, 36, "It is humming again.", "بقت بتطن تاني."),
    narr(56, 70, "The guards came for the petal at midnight.", "الحراس جم وراء البتلة نص الليل."),
  ],
  '/pages/iron-petal/02.jpg': [
    narr(3, 3, "The clock struck noon, and the market went silent.", "الساعة ضربت 12، والسوق سكت."),
    speech(3, 40, "Hand it over, miss.", "سلّميها يا آنسة."),
    speech(56, 40, "Not a chance.", "ولا فرصة."),
    narr(54, 70, "The petal burst open, and sparks rained on the crowd.", "البتلة انفتحت، والشرار نزل على الناس."),
  ],
  '/pages/iron-petal/03.jpg': [
    narr(3, 3, "The forge had burned for three generations.", "الفرن ده شغال من تلات أجيال."),
    speech(3, 36, "Patience. The gear must sit true.", "بالراحة. لازم الترسة تقعد صح."),
    narr(52, 36, "The lens showed the flower's true shape.", "العدسة وريته شكل الزهرة الحقيقي."),
    speech(56, 68, "Let the city look up.", "خليهم يبصوا لفوق."),
  ],
  '/pages/iron-petal/04.jpg': [
    narr(2, 3, "The heart of the city ticks.", "قلب المدينة بيدق."),
    speech(26, 64, "It opened for me.", "فتحتلي."),
    narr(51, 40, "Airships carried the banner over every bridge.", "المناطيد كانت بتحمل العلم فوق كل كوبري."),
    speech(76, 66, "I can see the whole city.", "شايفة المدينة كلها."),
  ],
  '/pages/starbound-teahouse/05.jpg': [
    narr(3, 3, "Steam from the tea rose into the moonlight.", "بخار الشاي طلع لحد ضوء القمر."),
    speech(54, 38, "A new star, just for her.", "نجمة جديدة، ليها هي."),
    speech(3, 62, "Who is still awake?", "مين لسه صاحي؟"),
    narr(56, 88, "The town lit its lanterns, one by one.", "البلد نوّرت فوانيسها واحدة واحدة."),
  ],
  '/pages/starbound-teahouse/06.jpg': [
    narr(3, 3, "Every story here ends under the same galaxy.", "كل حكاية هنا بتخلص تحت نفس المجرة."),
    speech(3, 56, "To the nights we keep.", "للليالي اللي فضلناها."),
    narr(56, 62, "A paper boat carried one wish across the pond.", "مركب ورق حملت أمنية عبر الحوض."),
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
    narr(2, 2, "Every night she climbed the tower to wind the clock.", "كل ليلة كانت بتطلع البرج تلف الساعة."),
    speech(2, 92, "Just a little higher.", "شوية كمان لفوق."),
    narr(40, 4, "The airship crossed the city at sunset.", "المنطاد عدّى فوق المدينة وقت الغروب."),
    speech(40, 88, "The city is listening.", "المدينة سامعاني."),
  ],
  '/pages/moonlit-blade/06.jpg': [
    narr(2, 74, 'At dawn the blade rested, and the curse was finally gone.', 'مع الفجر السيف ارتاح، واللعنة خلاص راحت.'),
    speech(56, 82, 'Rest now.', 'ارتاحي دلوقتي.'),
  ],
  '/pages/neon-requiem/06.jpg': [
    narr(3, 3, "The alley remembers.", "الزقاق فاكر كل حاجة."),
    speech(56, 6, "I know who you are.", "عارف إنتي مين."),
    narr(3, 34, "Their photos, locked inside glass.", "صورهم، مقفولة جوه زجاج."),
    speech(56, 40, "Keep walking. Don't look back.", "امشي، ماتبصش ورا."),
  ],
};
