import { narr, speech, type StoryBubble } from './types';

/** Complete 3-chapter script for Crimson Orchard Academy (12 unique pages). */
export const CRIMSON_BUBBLES: Record<string, StoryBubble[]> = {
  // ── Chapter 1: The Open Gate (البوابة المفتوحة) ───────────────────────────
  '/stories/crimson-orchard/images/01.webp': [
    narr(
      { x: 3, y: 2, maxW: 46 },
      'On the first evening of autumn, Mina vanished—and the locked orchard gate swung wide open by itself.',
      'في أول مساءٍ من الخريف، اختفت مينا… وانفتحت بوابة البستان الموصدة من تلقاء نفسها.',
    ),
    narr(
      { x: 3, y: 32, maxW: 44 },
      'On her empty desk sat an open notebook and one freshly picked apple.',
      'وعلى مقعدها الفارغ وُضع دفترٌ مفتوح وتفاحةٌ حمراء قُطفت للتو.',
    ),
    speech(
      { right: 3, y: 51, maxW: 40, tail: 'top-left' },
      'Wait… who’s whispering her name outside the window?',
      'انتظر… من الذي يهمس باسمها خارج النافذة؟',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 48 },
      'Five silhouettes stood motionless between the trees—and none of them blinked.',
      'وقفت خمسة أطيافٍ ساكنة بين الأشجار… ولم يطرف لأحدٍ منها جفن.',
    ),
  ],
  '/stories/crimson-orchard/images/02.webp': [
    narr(
      { x: 3, y: 2, maxW: 45 },
      'By Friday, half-eaten apples lined the wet corridor like a trail of breadcrumbs.',
      'وقبل يوم الجمعة، اصطفت تفاحاتٌ مقضومة في الممر المبلل كأنها علامات طريق.',
    ),
    speech(
      { x: 3, y: 30, maxW: 36, tail: 'bottom-right' },
      'She wasn’t the first… every year someone’s face gets torn off this board.',
      'ليست الأولى… في كل عامٍ يُنتزع وجه طالبٍ من هذه اللوحة.',
    ),
    narr(
      { right: 3, y: 30, maxW: 36 },
      'Then a single drawing slid silently under the classroom door.',
      'وفجأة… انزلقت ورقةٌ مرسومة بهدوء من أسفل باب الصف.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 48 },
      'And again, under the full moon, the orchard gate was waiting open.',
      'ومجدداً، تحت ضوء البدر، كانت بوابة البستان مفتوحةً تنتظرها.',
    ),
  ],
  '/stories/crimson-orchard/images/03.webp': [
    narr(
      { x: 3, y: 2, maxW: 45 },
      'Yuna slipped into the restricted archive looking for the old class rosters.',
      'تسلّلت يونا إلى الأرشيف المحظور بحثاً عن سجلات الدفعات القديمة.',
    ),
    speech(
      { x: 3, y: 50, maxW: 44, tail: 'top-left' },
      'Stop digging, Yuna. Some names are left off the register to protect this school.',
      'كفّي عن البحث يا يونا. بعض الأسماء تُحذف من السجلات حمايةً لسمعة الأكاديمية.',
    ),
    speech(
      { right: 3, y: 33, maxW: 42, tail: 'bottom-left' },
      'Then why was Mina’s photo scrubbed clean this morning?',
      'لماذا مُحيت صورة مينا إذن وأصبحت فارغةً هذا الصباح؟',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 48 },
      'That night, every window in the empty academy blazed with light—facing the orchard.',
      'وفي تلك الليلة، أضاءت نوافذ الأكاديمية الخالية كلها فجأةً باتجاه البستان.',
    ),
  ],
  '/stories/crimson-orchard/images/07.webp': [
    narr(
      { x: 3, y: 2, maxW: 42 },
      'By dusk, six black crows watched the rain-slick courtyard from the rusted orchard fence.',
      'عند الغسق، راقبت ستة غربانٍ سوداء الفناء المبلل من فوق سور البستان الصدئ.',
    ),
    speech(
      { x: 3, y: 57, maxW: 42, tail: 'top-right' },
      'A rusted iron key tied with red thread… who put this in my shoe locker?',
      'مفتاحٌ حديدي صدئ مربوط بخيطٍ أحمر… من وضعه في خزانتي؟',
    ),
    speech(
      { x: 52, y: 57, maxW: 42, tail: 'top-right' },
      'Someone’s still inside the faculty room… whispering about the rooftop.',
      'ما زال هناك شخصٌ داخل غرفة المعلمين… يتهامسون بشأن السطح.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'At the end of the hall hung a dusty club photo—all five students’ faces slashed out in ink.',
      'في نهاية الممر عُلّقت صورةٌ قديمة قد شُطبت وجوه طلابها الخمسة بالحبر الأسود.',
    ),
  ],

  // ── Chapter 2: Whispers in the Hall (همساتٌ في الممر) ──────────────────────
  '/stories/crimson-orchard/images/06.webp': [
    narr(
      { x: 3, y: 3, maxW: 45 },
      'She stayed after curfew. Only one bare bulb swung at the end of the hall.',
      'بقيت بعد موعد الإغلاق، ولم يكن يتأرجح في آخر الممر الطويل سوى مصباحٍ وحيد.',
    ),
    speech(
      { x: 2, y: 48, maxW: 36, tail: 'bottom-right' },
      'My initials are carved into the peel… Mina’s trying to warn me.',
      'أحرف اسمي محفورةٌ على القشرة… مينا تحاول تحذيري.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'Behind the cracked door, a shadow stretched across the tile—with far too many fingers.',
      'وخلف الباب الموارب، امتدّ ظلٌّ على البلاط… بأصابع غير بشرية.',
    ),
  ],
  '/stories/crimson-orchard/images/08.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'After midnight, wet muddy footprints led straight up the locked roof stairs.',
      'بعد منتصف الليل، قادت آثار أقدامٍ موحلة مباشرةً نحو درج السطح المغلق.',
    ),
    speech(
      { x: 3, y: 57, maxW: 42, tail: 'top-right' },
      'The mud’s still fresh… whoever walked up here left the orchard minutes ago.',
      'ما زال الطين رطباً… من صعد هنا غادر البستان قبل دقائق فقط.',
    ),
    narr(
      { right: 3, y: 35, maxW: 38 },
      'The red-threaded key turned the frozen brass latch on the first try.',
      'أدار المفتاح المربوط بالخيط الأحمر قفل الدفيئة الصدئ من أول محاولة.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'Inside the shattered greenhouse hung dozens of black apples—over a bench carved with five names.',
      'وداخل الدفيئة المهجورة تدلّت عشرات التفاحات السوداء فوق مقعدٍ نُقشت عليه خمسة أسماء.',
    ),
  ],
  '/stories/crimson-orchard/images/04.webp': [
    narr(
      { right: 3, y: 3, maxW: 46 },
      'Following the whispers past the gate, she found the oldest tree—and a rusted cellar buried in its roots.',
      'تتبّعت الهمسات داخل البستان فوجدت أقدم شجرة… وباب قبوٍ صدئ مدفون بين جذورها.',
    ),
    narr(
      { x: 3, y: 42, maxW: 36 },
      'Beneath the leaves lay Mina’s diary and the missing class badge.',
      'تحت الأوراق استقرّت يوميات مينا وشارة الدفعة المفقودة.',
    ),
    speech(
      { right: 3, y: 61, maxW: 42, tail: 'top-left' },
      'The orchard isn’t hunting us… it’s keeping the names the teachers buried.',
      'البستان لا يطاردنا… بل يحفظ الأسماء التي أخفى المعلمون حقيقتها.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 46 },
      'She gripped the diary tight. The trapdoor yawned open beneath the ribbons.',
      'أمسكت اليوميات بقوة، فانفتح باب القبو أمامها تحت الأشرطة البيضاء.',
    ),
  ],
  '/stories/crimson-orchard/images/09.webp': [
    narr(
      { x: 3, y: 2, maxW: 40 },
      'Beneath the oldest orchard roots, mossy stone stairs dropped into a forgotten stone vault.',
      'تحت جذور أقدم شجرةٍ في البستان، هبط درجٌ حجري مبلل نحو سردابٍ منسي منذ أعوام.',
    ),
    speech(
      { x: 3, y: 56, maxW: 36, tail: 'top-right' },
      'Five glass jars… five white school ribbons sealed inside.',
      'خمس قوارير زجاجية… وبداخلها خمسة أشرطةٍ مدرسية بيضاء.',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 36, tail: 'top-right' },
      'Wait—don’t be afraid… you’re trying to show me the truth, aren’t you?',
      'انتظروا… لست خائفة… أنتم تحاولون إرشادي إلى الحقيقة، أليس كذلك؟',
    ),
  ],

  // ── Chapter 3: The Buried Names (الأسماء المدفونة) ────────────────────────
  '/stories/crimson-orchard/images/10.webp': [
    narr(
      { x: 3, y: 2, maxW: 36 },
      'Outside the roots waited the Headmaster—lantern blazing, shovel raised.',
      'خارج الجذور وقف مدير الأكاديمية… مصباحه متقد والمجرفة في يده.',
    ),
    speech(
      { x: 3, bottom: 2, maxW: 44, tail: 'top-right' },
      'Hand over that diary, girl! No one ruins forty years of this academy’s reputation!',
      'سلّميني تلك اليوميات أيتها الفتاة! لن يدمّر أحدٌ سمعة هذه الأكاديمية!',
    ),
    speech(
      { right: 3, y: 47, maxW: 44, tail: 'top-left' },
      'Look behind me, Headmaster. They never left this orchard.',
      'انظر خلفي يا حضرة المدير. لم يغادروا هذا البستان قط.',
    ),
    speech(
      { right: 3, bottom: 2, maxW: 44, tail: 'top-left' },
      'Ring the bell tower, Yuna… wake the whole school so they remember our names.',
      'اقرعي جرس البرج يا يونا… أيقظي المدرسة بأكملها كي يتذكروا أسماءنا.',
    ),
  ],
  '/stories/crimson-orchard/images/11.webp': [
    speech(
      { x: 3, y: 21, maxW: 32, tail: 'top-right' },
      'The courtyard floor—stop it! Every buried ledger is flying everywhere!',
      'أرض الفناء تتشقّق! السجلات المخفية تتطاير في كل مكان!',
    ),
    narr(
      { x: 3, bottom: 2, maxW: 52 },
      'Spectral roots lifted the sealed time-capsule into the moonlight as five quiet spirits rose free in swirling white blossoms.',
      'رفعت الجذور صندوق الذكريات المختوم نحو ضوء القمر، وارتفعت الأرواح الخمس حرةً وسط أزهار التفاح.',
    ),
    speech(
      { right: 3, y: 73, maxW: 34, tail: 'bottom-left' },
      'Thank you, Yuna… keep our badge for us.',
      'شكراً لكِ يا يونا… احتفظي بشارتنا لديكِ.',
    ),
  ],
  '/stories/crimson-orchard/images/05.webp': [
    narr(
      { x: 3, y: 3, maxW: 45 },
      'Before dawn, Yuna walked back through the quiet crimson trees one last time to tie every white ribbon home.',
      'قبل الفجر، سارت يونا بين أشجار البستان الهادئ لآخر مرّة لتعقد الأشرطة البيضاء.',
    ),
    narr(
      { right: 3, y: 21, maxW: 41 },
      'The old shoe left behind in the grass was finally laid to rest…',
      'الحذاء القديم المتروك فوق العشب عاد أخيراً إلى ذويه…',
    ),
    speech(
      { right: 3, y: 31, maxW: 41, tail: 'bottom-left' },
      '…and the whispers by the oldest tree fell completely silent.',
      '…وسكنت الهمسات عند أقدم شجرةٍ إلى الأبد.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 41 },
      'By morning, the truth was on every front page—and the orchard no longer needed to call anyone inside.',
      'ومع الصباح، انكشفت الحقيقة للجميع… ولم يعد البستان بحاجةٍ لمناداة أحد.',
    ),
  ],
  '/stories/crimson-orchard/images/12.webp': [
    narr(
      { right: 3, y: 2, maxW: 44 },
      'Sunlight washed over five blooming apple trees—each wrapped gently in a clean white memorial ribbon.',
      'غمرت شمس الصباح خمس أشجار تفاحٍ مزهرة، على كل واحدةٍ منها شريط ذكرى أبيض.',
    ),
    narr(
      { x: 3, y: 54, maxW: 46 },
      'Inside the sunlit classroom, five desks held five apples and fresh white flowers.',
      'وداخل الصف المشرق، استقرّت على خمسة مقاعد خمس تفاحاتٍ وزهورٌ بيضاء ندية.',
    ),
    speech(
      { right: 3, y: 65, maxW: 36, tail: 'bottom-left' },
      'Rest easy, Mina. Nobody’s ever erasing your names again.',
      'ارقدي بسلام يا مينا. لن يمحو أحدٌ أسماءكم مجدداً.',
    ),
    narr(
      { right: 3, bottom: 2, maxW: 44 },
      'Beyond the open iron gate, a single blossom drifted peacefully on the morning breeze.',
      'وخلف البوابة المفتوحة، تهادت بتلةٌ واحدة بسلامٍ مع نسيم الصباح.',
    ),
  ],

  // ── Chapter 4: The Sixth Apple Tree (شجرة التفاح السادسة) ──────────────────
  '/stories/crimson-orchard/images/13.webp': [
    narr(
      { right: 2, y: 2, maxW: 40 },
      'Weeks after honoring the five forgotten names, morning sunlight poured peacefully across the white-ribboned apple trees.',
      'وبعد أسابيع من ردّ الاعتبار للأسماء الخمسة، غمرت شمس الصباح أشجار التفاح المزهرة بأشرطتها البيضاء في سلام.',
    ),
    speech(
      { x: 2, y: 26, maxW: 42, tail: 'top-right' },
      'Strange… the orchard feels so warm now. Wait—is someone kneeling beside the old wall?',
      'كم أصبح البستان دافئاً وهادئاً الآن… مهلاً، أهناك فتاةٌ تجثو قرب السور القديم؟',
    ),
    narr(
      { x: 2, y: 42, maxW: 34 },
      'Near the mossy bricks knelt a quiet transfer student clutching a faded black-and-white photograph.',
      'قرب الحجارة المكسوة بالطحالب، كانت طالبةٌ منتقلة جديدة تمسك صورةً قديمة باهتة بالأبيض والأسود.',
    ),
    speech(
      { right: 2, y: 42, maxW: 30, tail: 'bottom-left' },
      'Excuse me… my grandmother studied here forty years ago. She was the sixth girl in Mina’s club…',
      'معذرةً… لقد درست جدتي هنا قبل أربعين عاماً، وكانت الفتاة السادسة في نادي مينا…',
    ),
    speech(
      { x: 2, y: 69, maxW: 30, tail: 'bottom-right' },
      'Six girls?! She moved away before that autumn—wait, come with me to the library right now!',
      'ست فتيات؟! هل انتقلت قبل ذلك الخريف؟ مهلاً… تعالي معي إلى المكتبة حالاً!',
    ),
    speech(
      { right: 2, y: 69, maxW: 32, tail: 'bottom-left' },
      'She always wondered if they thought she abandoned them… you mean something of theirs is still here?!',
      'لطالما تساءلت إن ظننّ أنها تخلّت عنهن… أتقصدين أن أثراً منهن ما زال هنا؟!',
    ),
  ],
  '/stories/crimson-orchard/images/14.webp': [
    narr(
      { x: 2, y: 2, maxW: 38 },
      'Inside the newly reopened archive bathed in morning light, Yuna laid the recovered metal time-capsule on the reading table.',
      'وداخل الأرشيف المشرق الذي أُعيد فتحه للنور، وضعت يونا صندوق الذكريات المعدني المستعاد فوق طاولة القراءة.',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'When the roots lifted this chest out of the courtyard, there was one sealed envelope we hadn’t found an owner for yet.',
      'حين رفعت الجذور هذا الصندوق من الفناء، كان بداخله مظروفٌ مختوم واحد لم نعثر على صاحبته بعد.',
    ),
    narr(
      { x: 2, y: 53, maxW: 42 },
      'Inside rested a dried apple blossom, the brass club crest, and a letter for her grandmother.',
      'في الداخل استقرت زهرة تفاحٍ مجففة، والشارة النحاسية، ورسالةٌ باسم جدتها.',
    ),
    speech(
      { right: 2, y: 53, maxW: 43, tail: 'top-left' },
      '“Even across the ocean, you’re always our sixth apple blossom”… they never forgot her!!',
      '«حتى عبر البحار، ستبقين زهرة تفاحنا السادسة»… لم ينسينها يوماً!!',
    ),
    speech(
      { x: 2, y: 69, maxW: 32, tail: 'bottom-right' },
      'Mina’s spirit asked me to keep this brass crest safe… now I know who it was waiting for.',
      'طلبت مني روح مينا أن أحفظ هذه الشارة النحاسية… والآن عرفت لمن كانت تنتظر.',
    ),
    speech(
      { right: 2, y: 69, maxW: 32, tail: 'bottom-left' },
      'Thank you, Yuna… could we plant one more tree beside theirs so all six can bloom together?',
      'شكراً لكِ يا يونا… هل يمكننا غرس شجرةٍ سادسة بجوار أشجارهن ليزهرن جميعاً معاً؟',
    ),
  ],
  '/stories/crimson-orchard/images/15.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'That afternoon, classmates and teachers gathered in the sunlit orchard as Yuna and her new friend lowered a slender apple sapling into the earth.',
      'وفي ذلك المساء، اجتمع الطلاب والمعلمون في البستان المشمس بينما غرست يونا وصديقتها الجديدة شتلة تفاحٍ فتية في التراب.',
    ),
    speech(
      { right: 2, y: 2, maxW: 34, tail: 'bottom-left' },
      'Easy now—set the roots deep beside the five old trees so she has plenty of sunlight!',
      'برفقٍ الآن… ثبّتا الجذور جيداً بجوار الأشجار الخمس العتيقة لتنال نصيبها من الشمس!',
    ),
    speech(
      { x: 2, y: 36, maxW: 36, tail: 'bottom-right' },
      'Whoa—feel that sudden warm spring breeze?! All five trees are showering petals down on us!',
      'يا إلهي… أتشعرين بهذا النسيم الربيعي الدافئ فجأة؟! الأشجار الخمس كلها تنثر أزهارها فوقنا!',
    ),
    speech(
      { right: 2, y: 36, maxW: 34, tail: 'bottom-left' },
      'Hehe… I think Mina and her friends are welcoming their sixth sister home!',
      'أظن أن مينا وصديقاتها يرحّبن بعودة أختهن السادسة إلى البيت!',
    ),
    narr(
      { x: 2, y: 71, maxW: 34 },
      'Together they tied a crisp white ribbon around the young trunk, pinning the brass crest right at its heart.',
      'ومعاً عقدتا شريطاً أبيض نقياً حول الجذع الفتي، وثبّتتا الشارة النحاسية اللامعة في قلبه.',
    ),
    speech(
      { right: 2, bottom: 2, maxW: 42, tail: 'top-left' },
      'Now every single name—all six of them—belongs to the sunlight forever.',
      'والآن صار كل اسمٍ من الأسماء الستة ملكاً لضوء الشمس إلى الأبد.',
    ),
  ],
  '/stories/crimson-orchard/images/16.webp': [
    narr(
      { x: 2, y: 2, maxW: 42 },
      'Golden morning rays stretched across six blooming apple trees swaying beneath six soaring spring birds.',
      'امتدّت أشعة الفجر الذهبية فوق ست أشجار تفاحٍ مزهرة تتمايل تحت ستة طيورٍ محلّقة في سماء الربيع.',
    ),
    narr(
      { right: 2, y: 2, maxW: 38 },
      'No whispers lingered in the corridors anymore—only bright laughter and open windows.',
      'لم تعد الهمسات الموحشة تسكن الممرات بعد اليوم، بل الضحكات الصافية والنوافذ المفتوحة.',
    ),
    speech(
      { x: 2, y: 37, maxW: 30, tail: 'bottom-right' },
      'Six crisp red apples along the sill—and fresh white blossoms from the sixth tree!',
      'ست تفاحاتٍ حمراء ندية على حافة النافذة… وأزهارٌ بيضاء نضرة من الشجرة السادسة!',
    ),
    speech(
      { right: 2, y: 37, maxW: 26, tail: 'bottom-left' },
      'Wait until I show Grandmother the photo of all six trees blooming!',
      'انتظري حتى أُري جدتي صورة الأشجار الست وهي مزهرة!',
    ),
    speech(
      { x: 2, y: 64, maxW: 34, tail: 'bottom-right' },
      'Come on—the morning bell’s about to ring, and today the orchard gate stands wide open for everyone!',
      'هيا بنا… جرس الصباح على وشك الرنين، وبوابة البستان اليوم مفتوحةٌ للجميع في النور!',
    ),
    narr(
      { right: 2, bottom: 2, maxW: 42 },
      'Hand in hand with memory and hope, Crimson Orchard Academy stepped into a bright new spring.',
      'ومع الذاكرة والأمل جنباً إلى جنب، خطت أكاديمية البستان القرمزي نحو ربيعٍ جديد مشرق.',
    ),
  ],
};
