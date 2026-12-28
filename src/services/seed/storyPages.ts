import type { Localized } from '@/types/common';

/** Each title is organized into real, non-repeating chapters with unique original pages. */
export interface StoryPage {
  src: string;
}

export interface StoryChapterDef {
  number: number;
  title: Localized;
  pages: string[];
}

/** Real multi-chapter story arcs: every page across every chapter is unique. */
export const STORY_CHAPTERS: Record<string, StoryChapterDef[]> = {
  'one-piece-golden-compass': [
    {
      number: 1,
      title: { en: 'Signal of the Uncharted Pose', ar: 'إشارة البوصلة المجهولة' },
      pages: [
        '/stories/one-piece-golden-compass/images/01.webp',
        '/stories/one-piece-golden-compass/images/10.webp',
        '/stories/one-piece-golden-compass/images/02.webp',
        '/stories/one-piece-golden-compass/images/11.webp',
        '/stories/one-piece-golden-compass/images/03.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'Plot of the Iron Fleet', ar: 'مؤامرة الأسطول الحديدي' },
      pages: [
        '/stories/one-piece-golden-compass/images/12.webp',
        '/stories/one-piece-golden-compass/images/13.webp',
        '/stories/one-piece-golden-compass/images/04.webp',
        '/stories/one-piece-golden-compass/images/05.webp',
        '/stories/one-piece-golden-compass/images/14.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'Battle for the Golden Beacon', ar: 'معركة منارة الذهب' },
      pages: [
        '/stories/one-piece-golden-compass/images/15.webp',
        '/stories/one-piece-golden-compass/images/16.webp',
        '/stories/one-piece-golden-compass/images/06.webp',
        '/stories/one-piece-golden-compass/images/17.webp',
        '/stories/one-piece-golden-compass/images/07.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'Dawn Light & the Star Chart', ar: 'نور الفجر وخريطة النجوم' },
      pages: [
        '/stories/one-piece-golden-compass/images/18.webp',
        '/stories/one-piece-golden-compass/images/08.webp',
        '/stories/one-piece-golden-compass/images/19.webp',
        '/stories/one-piece-golden-compass/images/20.webp',
        '/stories/one-piece-golden-compass/images/09.webp',
      ],
    },
  ],
  'moonlit-blade': [
    {
      number: 1,
      title: { en: 'Night of the Bleeding Moon', ar: 'ليلة القمر الدامي' },
      pages: [
        '/stories/moonlit-blade/images/01.webp',
        '/stories/moonlit-blade/images/07.webp',
        '/stories/moonlit-blade/images/03.webp',
        '/stories/moonlit-blade/images/08.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Cursed Sister', ar: 'الأخت الملعونة' },
      pages: [
        '/stories/moonlit-blade/images/04.webp',
        '/stories/moonlit-blade/images/05.webp',
        '/stories/moonlit-blade/images/09.webp',
        '/stories/moonlit-blade/images/10.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'Dawn Beyond the Mist', ar: 'فجرٌ خلف الضباب' },
      pages: [
        '/stories/moonlit-blade/images/02.webp',
        '/stories/moonlit-blade/images/11.webp',
        '/stories/moonlit-blade/images/06.webp',
        '/stories/moonlit-blade/images/12.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Shrine of the White Blossom', ar: 'معبد الزهرة البيضاء' },
      pages: [
        '/stories/moonlit-blade/images/13.webp',
        '/stories/moonlit-blade/images/14.webp',
        '/stories/moonlit-blade/images/15.webp',
        '/stories/moonlit-blade/images/16.webp',
      ],
    },
  ],
  'neon-requiem': [
    {
      number: 1,
      title: { en: 'The Unopened Chip', ar: 'الشريحة المحظورة' },
      pages: [
        '/stories/neon-requiem/images/01.webp',
        '/stories/neon-requiem/images/04.webp',
        '/stories/neon-requiem/images/07.webp',
        '/stories/neon-requiem/images/02.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'Stolen Summer', ar: 'صيفٌ مسروق' },
      pages: [
        '/stories/neon-requiem/images/08.webp',
        '/stories/neon-requiem/images/03.webp',
        '/stories/neon-requiem/images/09.webp',
        '/stories/neon-requiem/images/10.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'Requiem of Lights', ar: 'رثاء الأضواء' },
      pages: [
        '/stories/neon-requiem/images/05.webp',
        '/stories/neon-requiem/images/11.webp',
        '/stories/neon-requiem/images/06.webp',
        '/stories/neon-requiem/images/12.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'Two Coffees at Sunrise', ar: 'فنجانان عند الفجر' },
      pages: [
        '/stories/neon-requiem/images/13.webp',
        '/stories/neon-requiem/images/14.webp',
        '/stories/neon-requiem/images/15.webp',
        '/stories/neon-requiem/images/16.webp',
        '/stories/neon-requiem/images/17.webp',
      ],
    },
  ],
  'starbound-teahouse': [
    {
      number: 1,
      title: { en: 'Open After Midnight', ar: 'مفتوحٌ بعد منتصف الليل' },
      pages: [
        '/stories/starbound-teahouse/images/01.webp',
        '/stories/starbound-teahouse/images/07.webp',
        '/stories/starbound-teahouse/images/02.webp',
        '/stories/starbound-teahouse/images/03.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Paper Boat Wish', ar: 'أمنية القارب الورقي' },
      pages: [
        '/stories/starbound-teahouse/images/08.webp',
        '/stories/starbound-teahouse/images/04.webp',
        '/stories/starbound-teahouse/images/09.webp',
        '/stories/starbound-teahouse/images/10.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'Under the Same Galaxy', ar: 'تحت المجرة ذاتها' },
      pages: [
        '/stories/starbound-teahouse/images/05.webp',
        '/stories/starbound-teahouse/images/11.webp',
        '/stories/starbound-teahouse/images/06.webp',
        '/stories/starbound-teahouse/images/12.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Guest Under the Comet', ar: 'ضيفُ المذنّب' },
      pages: [
        '/stories/starbound-teahouse/images/13.webp',
        '/stories/starbound-teahouse/images/14.webp',
        '/stories/starbound-teahouse/images/15.webp',
        '/stories/starbound-teahouse/images/16.webp',
      ],
    },
  ],
  'crimson-orchard': [
    {
      number: 1,
      title: { en: 'The Open Gate', ar: 'البوابة المفتوحة' },
      pages: [
        '/stories/crimson-orchard/images/01.webp',
        '/stories/crimson-orchard/images/02.webp',
        '/stories/crimson-orchard/images/03.webp',
        '/stories/crimson-orchard/images/07.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'Whispers in the Hall', ar: 'همساتٌ في الممر' },
      pages: [
        '/stories/crimson-orchard/images/06.webp',
        '/stories/crimson-orchard/images/08.webp',
        '/stories/crimson-orchard/images/04.webp',
        '/stories/crimson-orchard/images/09.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Buried Names', ar: 'الأسماء المدفونة' },
      pages: [
        '/stories/crimson-orchard/images/10.webp',
        '/stories/crimson-orchard/images/11.webp',
        '/stories/crimson-orchard/images/05.webp',
        '/stories/crimson-orchard/images/12.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Sixth Apple Tree', ar: 'شجرة التفاح السادسة' },
      pages: [
        '/stories/crimson-orchard/images/13.webp',
        '/stories/crimson-orchard/images/14.webp',
        '/stories/crimson-orchard/images/15.webp',
        '/stories/crimson-orchard/images/16.webp',
      ],
    },
  ],
  'ashen-crown': [
    {
      number: 1,
      title: { en: 'Return of the Exile', ar: 'عودة المنفي' },
      pages: [
        '/stories/ashen-crown/images/01.webp',
        '/stories/ashen-crown/images/02.webp',
        '/stories/ashen-crown/images/03.webp',
        '/stories/ashen-crown/images/06.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Exodus of Ash', ar: 'مسيرة الرماد' },
      pages: [
        '/stories/ashen-crown/images/07.webp',
        '/stories/ashen-crown/images/04.webp',
        '/stories/ashen-crown/images/08.webp',
        '/stories/ashen-crown/images/00.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'A Crown Across the Water', ar: 'تاجٌ على الضفة الأخرى' },
      pages: [
        '/stories/ashen-crown/images/09.webp',
        '/stories/ashen-crown/images/05.webp',
        '/stories/ashen-crown/images/10.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Harbor of Sun and Ash', ar: 'ميناء الشمس والرماد' },
      pages: [
        '/stories/ashen-crown/images/11.webp',
        '/stories/ashen-crown/images/12.webp',
        '/stories/ashen-crown/images/13.webp',
        '/stories/ashen-crown/images/14.webp',
      ],
    },
  ],
  'echo-protocol': [
    {
      number: 1,
      title: { en: 'Ghost in the Core', ar: 'شبحٌ في القلب' },
      pages: [
        '/stories/echo-protocol/images/01.webp',
        '/stories/echo-protocol/images/02.webp',
        '/stories/echo-protocol/images/03.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'Hold the Bridge', ar: 'حماية الجسر' },
      pages: [
        '/stories/echo-protocol/images/04.webp',
        '/stories/echo-protocol/images/05.webp',
        '/stories/echo-protocol/images/06.webp',
        '/stories/echo-protocol/images/07.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'End of Transmission', ar: 'نهاية الإرسال' },
      pages: [
        '/stories/echo-protocol/images/08.webp',
        '/stories/echo-protocol/images/09.webp',
        '/stories/echo-protocol/images/10.webp',
        '/stories/echo-protocol/images/11.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'Signal from the Deep', ar: 'إشارةٌ من الأعماق' },
      pages: [
        '/stories/echo-protocol/images/12.webp',
        '/stories/echo-protocol/images/13.webp',
        '/stories/echo-protocol/images/14.webp',
        '/stories/echo-protocol/images/15.webp',
      ],
    },
  ],
  'lantern-alley': [
    {
      number: 1,
      title: { en: 'Under One Umbrella', ar: 'تحت مظلةٍ واحدة' },
      pages: [
        '/stories/lantern-alley/images/01.webp',
        '/stories/lantern-alley/images/10.webp',
        '/stories/lantern-alley/images/07.webp',
        '/stories/lantern-alley/images/02.webp',
        '/stories/lantern-alley/images/11.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Long Rain', ar: 'المطر الطويل' },
      pages: [
        '/stories/lantern-alley/images/04.webp',
        '/stories/lantern-alley/images/08.webp',
        '/stories/lantern-alley/images/12.webp',
        '/stories/lantern-alley/images/03.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Paper Lantern Road', ar: 'طريق الفوانيس' },
      pages: [
        '/stories/lantern-alley/images/06.webp',
        '/stories/lantern-alley/images/13.webp',
        '/stories/lantern-alley/images/05.webp',
        '/stories/lantern-alley/images/09.webp',
        '/stories/lantern-alley/images/14.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Summer Lantern Festival', ar: 'مهرجان فوانيس الصيف' },
      pages: [
        '/stories/lantern-alley/images/15.webp',
        '/stories/lantern-alley/images/16.webp',
        '/stories/lantern-alley/images/17.webp',
      ],
    },
  ],
  'iron-petal': [
    {
      number: 1,
      title: { en: 'The Forbidden Gear', ar: 'الترس المحظور' },
      pages: [
        '/stories/iron-petal/images/01.webp',
        '/stories/iron-petal/images/08.webp',
        '/stories/iron-petal/images/03.webp',
        '/stories/iron-petal/images/09.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'Sparks Over the Square', ar: 'شررٌ فوق الساحة' },
      pages: [
        '/stories/iron-petal/images/02.webp',
        '/stories/iron-petal/images/10.webp',
        '/stories/iron-petal/images/04.webp',
        '/stories/iron-petal/images/05.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Sky-Gates Open', ar: 'فتح بوابات السماء' },
      pages: [
        '/stories/iron-petal/images/07.webp',
        '/stories/iron-petal/images/11.webp',
        '/stories/iron-petal/images/06.webp',
        '/stories/iron-petal/images/12.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Clockmaker’s Garden', ar: 'حديقة صانعة الساعات' },
      pages: [
        '/stories/iron-petal/images/13.webp',
        '/stories/iron-petal/images/14.webp',
        '/stories/iron-petal/images/15.webp',
        '/stories/iron-petal/images/16.webp',
        '/stories/iron-petal/images/17.webp',
      ],
    },
  ],
  'midnight-baker': [
    {
      number: 1,
      title: { en: 'Bread of Memories', ar: 'خبز الذكريات' },
      pages: [
        '/stories/midnight-baker/images/01.webp',
        '/stories/midnight-baker/images/02.webp',
        '/stories/midnight-baker/images/03.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Night the Oven Went Cold', ar: 'الليلة التي برد فيها الفرن' },
      pages: [
        '/stories/midnight-baker/images/04.webp',
        '/stories/midnight-baker/images/05.webp',
        '/stories/midnight-baker/images/06.webp',
        '/stories/midnight-baker/images/07.webp',
        '/stories/midnight-baker/images/08.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Winter Solstice Loaf', ar: 'رغيف ليلة الشتاء' },
      pages: [
        '/stories/midnight-baker/images/09.webp',
        '/stories/midnight-baker/images/10.webp',
        '/stories/midnight-baker/images/11.webp',
        '/stories/midnight-baker/images/12.webp',
        '/stories/midnight-baker/images/13.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Spring Harvest Loaf', ar: 'رغيف موسم الربيع' },
      pages: [
        '/stories/midnight-baker/images/14.webp',
        '/stories/midnight-baker/images/15.webp',
        '/stories/midnight-baker/images/16.webp',
        '/stories/midnight-baker/images/17.webp',
      ],
    },
  ],
  'paper-wings': [
    {
      number: 1,
      title: { en: 'Across the Storm', ar: 'عبر العاصفة' },
      pages: [
        '/stories/paper-wings/images/01.webp',
        '/stories/paper-wings/images/02.webp',
        '/stories/paper-wings/images/03.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Sky-Harbor Race', ar: 'سباق ميناء السحاب' },
      pages: [
        '/stories/paper-wings/images/04.webp',
        '/stories/paper-wings/images/05.webp',
        '/stories/paper-wings/images/06.webp',
        '/stories/paper-wings/images/07.webp',
        '/stories/paper-wings/images/08.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'Rescue Above the Storm-Sea', ar: 'إنقاذ منطاد الغيوم' },
      pages: [
        '/stories/paper-wings/images/09.webp',
        '/stories/paper-wings/images/10.webp',
        '/stories/paper-wings/images/11.webp',
        '/stories/paper-wings/images/12.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Island Beyond the Horizon', ar: 'الجزيرة خلف الأفق' },
      pages: [
        '/stories/paper-wings/images/13.webp',
        '/stories/paper-wings/images/14.webp',
        '/stories/paper-wings/images/15.webp',
        '/stories/paper-wings/images/16.webp',
        '/stories/paper-wings/images/17.webp',
      ],
    },
  ],
  'clockwork-cat': [
    {
      number: 1,
      title: { en: 'The Unfinished Chime', ar: 'اللحن الناقص' },
      pages: [
        '/stories/clockwork-cat/images/01.webp',
        '/stories/clockwork-cat/images/02.webp',
        '/stories/clockwork-cat/images/03.webp',
        '/stories/clockwork-cat/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Night the City Stopped', ar: 'الليلة التي توقّفت فيها المدينة' },
      pages: [
        '/stories/clockwork-cat/images/05.webp',
        '/stories/clockwork-cat/images/06.webp',
        '/stories/clockwork-cat/images/07.webp',
        '/stories/clockwork-cat/images/08.webp',
        '/stories/clockwork-cat/images/09.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Sun-Bell Festival', ar: 'مهرجان الساعة الشمسية' },
      pages: [
        '/stories/clockwork-cat/images/10.webp',
        '/stories/clockwork-cat/images/11.webp',
        '/stories/clockwork-cat/images/12.webp',
        '/stories/clockwork-cat/images/13.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Harbor Lighthouse Automaton', ar: 'منارة الميناء الميكانيكية' },
      pages: [
        '/stories/clockwork-cat/images/14.webp',
        '/stories/clockwork-cat/images/15.webp',
        '/stories/clockwork-cat/images/16.webp',
        '/stories/clockwork-cat/images/17.webp',
      ],
    },
  ],
  'last-train-zero': [
    {
      number: 1,
      title: { en: 'The 11:58 Express', ar: 'قطار 11:58' },
      pages: [
        '/stories/last-train-zero/images/01.webp',
        '/stories/last-train-zero/images/02.webp',
        '/stories/last-train-zero/images/03.webp',
        '/stories/last-train-zero/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Morning Return Ticket', ar: 'تذكرة العودة الصباحية' },
      pages: [
        '/stories/last-train-zero/images/05.webp',
        '/stories/last-train-zero/images/06.webp',
        '/stories/last-train-zero/images/07.webp',
        '/stories/last-train-zero/images/08.webp',
        '/stories/last-train-zero/images/09.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Last Passenger of Midnight', ar: 'المسافر الأخير عند منتصف الليل' },
      pages: [
        '/stories/last-train-zero/images/10.webp',
        '/stories/last-train-zero/images/11.webp',
        '/stories/last-train-zero/images/12.webp',
        '/stories/last-train-zero/images/13.webp',
        '/stories/last-train-zero/images/14.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Station of New Beginnings', ar: 'محطة البدايات الجديدة' },
      pages: [
        '/stories/last-train-zero/images/15.webp',
        '/stories/last-train-zero/images/16.webp',
        '/stories/last-train-zero/images/17.webp',
      ],
    },
  ],
  'sandglass-scribe': [
    {
      number: 1,
      title: { en: 'Sand of the Stars', ar: 'رمال النجوم' },
      pages: [
        '/stories/sandglass-scribe/images/01.webp',
        '/stories/sandglass-scribe/images/02.webp',
        '/stories/sandglass-scribe/images/03.webp',
        '/stories/sandglass-scribe/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Caravan of Lost Stars', ar: 'قافلة النجوم الضائعة' },
      pages: [
        '/stories/sandglass-scribe/images/05.webp',
        '/stories/sandglass-scribe/images/06.webp',
        '/stories/sandglass-scribe/images/07.webp',
        '/stories/sandglass-scribe/images/08.webp',
        '/stories/sandglass-scribe/images/09.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Eclipse of the Seven Libraries', ar: 'كسوف المكتبات السبع' },
      pages: [
        '/stories/sandglass-scribe/images/10.webp',
        '/stories/sandglass-scribe/images/11.webp',
        '/stories/sandglass-scribe/images/12.webp',
        '/stories/sandglass-scribe/images/13.webp',
        '/stories/sandglass-scribe/images/14.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Oasis of Living Ink', ar: 'واحة الحبر الحي' },
      pages: [
        '/stories/sandglass-scribe/images/15.webp',
        '/stories/sandglass-scribe/images/16.webp',
        '/stories/sandglass-scribe/images/17.webp',
      ],
    },
  ],
  'tiny-ghost-umbrella': [
    {
      number: 1,
      title: { en: 'The Paper Helmet', ar: 'الخوذة الورقية' },
      pages: [
        '/stories/tiny-ghost-umbrella/images/01.webp',
        '/stories/tiny-ghost-umbrella/images/02.webp',
        '/stories/tiny-ghost-umbrella/images/03.webp',
        '/stories/tiny-ghost-umbrella/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'Festival of Paper Lanterns', ar: 'مهرجان الفوانيس الورقية' },
      pages: [
        '/stories/tiny-ghost-umbrella/images/05.webp',
        '/stories/tiny-ghost-umbrella/images/06.webp',
        '/stories/tiny-ghost-umbrella/images/07.webp',
        '/stories/tiny-ghost-umbrella/images/08.webp',
        '/stories/tiny-ghost-umbrella/images/09.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The First Snowdrop Spirit', ar: 'زائر الثلج الأول' },
      pages: [
        '/stories/tiny-ghost-umbrella/images/10.webp',
        '/stories/tiny-ghost-umbrella/images/11.webp',
        '/stories/tiny-ghost-umbrella/images/12.webp',
        '/stories/tiny-ghost-umbrella/images/13.webp',
        '/stories/tiny-ghost-umbrella/images/14.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Cherry-Blossom Rain', ar: 'مطر أزهار الكرز' },
      pages: [
        '/stories/tiny-ghost-umbrella/images/15.webp',
        '/stories/tiny-ghost-umbrella/images/16.webp',
        '/stories/tiny-ghost-umbrella/images/17.webp',
      ],
    },
  ],
  'coral-postman': [
    {
      number: 1,
      title: { en: 'Fifty Years Beneath the Waves', ar: 'خمسون عاماً تحت الأمواج' },
      pages: [
        '/stories/coral-postman/images/01.webp',
        '/stories/coral-postman/images/02.webp',
        '/stories/coral-postman/images/03.webp',
        '/stories/coral-postman/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Sunken Music Box', ar: 'صندوق الموسيقى الغارق' },
      pages: [
        '/stories/coral-postman/images/05.webp',
        '/stories/coral-postman/images/06.webp',
        '/stories/coral-postman/images/07.webp',
        '/stories/coral-postman/images/08.webp',
        '/stories/coral-postman/images/09.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Lighthouse of the Deep', ar: 'منارة الأعماق' },
      pages: [
        '/stories/coral-postman/images/10.webp',
        '/stories/coral-postman/images/11.webp',
        '/stories/coral-postman/images/12.webp',
        '/stories/coral-postman/images/13.webp',
        '/stories/coral-postman/images/14.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Garden of Singing Shells', ar: 'حديقة الأصداف المغنّية' },
      pages: [
        '/stories/coral-postman/images/15.webp',
        '/stories/coral-postman/images/16.webp',
        '/stories/coral-postman/images/17.webp',
      ],
    },
  ],
  'winter-wolf-flute': [
    {
      number: 1,
      title: { en: 'Melody of the Aurora', ar: 'لحن الشفق القطبي' },
      pages: [
        '/stories/winter-wolf-flute/images/01.webp',
        '/stories/winter-wolf-flute/images/02.webp',
        '/stories/winter-wolf-flute/images/03.webp',
        '/stories/winter-wolf-flute/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Spring of the Twin Guardians', ar: 'ربيع الحارسين' },
      pages: [
        '/stories/winter-wolf-flute/images/05.webp',
        '/stories/winter-wolf-flute/images/06.webp',
        '/stories/winter-wolf-flute/images/07.webp',
        '/stories/winter-wolf-flute/images/08.webp',
        '/stories/winter-wolf-flute/images/09.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Festival of the Northern Lights', ar: 'مهرجان الشفق القطبي' },
      pages: [
        '/stories/winter-wolf-flute/images/10.webp',
        '/stories/winter-wolf-flute/images/11.webp',
        '/stories/winter-wolf-flute/images/12.webp',
        '/stories/winter-wolf-flute/images/13.webp',
        '/stories/winter-wolf-flute/images/14.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Thaw of the Emerald Valley', ar: 'ذوبان الوادي الزمردي' },
      pages: [
        '/stories/winter-wolf-flute/images/15.webp',
        '/stories/winter-wolf-flute/images/16.webp',
        '/stories/winter-wolf-flute/images/17.webp',
      ],
    },
  ],
  'cloud-shepherd': [
    {
      number: 1,
      title: { en: 'The Runaway Rain-Cloud', ar: 'الغيمة الهاربة' },
      pages: [
        '/stories/cloud-shepherd/images/01.webp',
        '/stories/cloud-shepherd/images/02.webp',
        '/stories/cloud-shepherd/images/03.webp',
        '/stories/cloud-shepherd/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Eastern Orchard Breeze', ar: 'نسيم البساتين الشرقية' },
      pages: [
        '/stories/cloud-shepherd/images/05.webp',
        '/stories/cloud-shepherd/images/06.webp',
        '/stories/cloud-shepherd/images/07.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'The Night of the Starlight Flock', ar: 'ليلة قطيع النجوم' },
      pages: [
        '/stories/cloud-shepherd/images/08.webp',
        '/stories/cloud-shepherd/images/09.webp',
        '/stories/cloud-shepherd/images/10.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Cloud-Harbor Regatta', ar: 'سباق مرفأ الغيوم' },
      pages: [
        '/stories/cloud-shepherd/images/11.webp',
        '/stories/cloud-shepherd/images/12.webp',
        '/stories/cloud-shepherd/images/13.webp',
        '/stories/cloud-shepherd/images/14.webp',
        '/stories/cloud-shepherd/images/15.webp',
      ],
    },
  ],
  'jade-dragon-apothecary': [
    {
      number: 1,
      title: { en: 'Tea of the Moon-Orchid', ar: 'شاي سحلبية القمر' },
      pages: [
        '/stories/jade-dragon-apothecary/images/01.webp',
        '/stories/jade-dragon-apothecary/images/02.webp',
        '/stories/jade-dragon-apothecary/images/03.webp',
        '/stories/jade-dragon-apothecary/images/04.webp',
      ],
    },
    {
      number: 2,
      title: { en: 'The Sleeping Bell of the Bamboo Bridge', ar: 'جرس جسر الخيزران النائم' },
      pages: [
        '/stories/jade-dragon-apothecary/images/05.webp',
        '/stories/jade-dragon-apothecary/images/06.webp',
        '/stories/jade-dragon-apothecary/images/07.webp',
      ],
    },
    {
      number: 3,
      title: { en: 'Festival of the Jade Lanterns', ar: 'مهرجان فوانيس اليشم' },
      pages: [
        '/stories/jade-dragon-apothecary/images/08.webp',
        '/stories/jade-dragon-apothecary/images/09.webp',
        '/stories/jade-dragon-apothecary/images/10.webp',
      ],
    },
    {
      number: 4,
      title: { en: 'The Spring of the Emerald Lotus', ar: 'نبع اللوتس الزمردي' },
      pages: [
        '/stories/jade-dragon-apothecary/images/11.webp',
        '/stories/jade-dragon-apothecary/images/12.webp',
        '/stories/jade-dragon-apothecary/images/13.webp',
        '/stories/jade-dragon-apothecary/images/14.webp',
        '/stories/jade-dragon-apothecary/images/15.webp',
      ],
    },
  ],
  'gate-of-three-lanterns': [
    {
      number: 1,
      title: { en: 'Interactive Story · 3 Endings', ar: 'قصة تفاعلية · 3 نهايات' },
      pages: [
        '/stories/gate-of-three-lanterns/images/01.webp',
        '/stories/gate-of-three-lanterns/images/02.webp',
        '/stories/gate-of-three-lanterns/images/03.webp',
        '/stories/gate-of-three-lanterns/images/04.webp',
        '/stories/gate-of-three-lanterns/images/05.webp',
        '/stories/gate-of-three-lanterns/images/06.webp',
        '/stories/gate-of-three-lanterns/images/07.webp',
        '/stories/gate-of-three-lanterns/images/08.webp',
        '/stories/gate-of-three-lanterns/images/09.webp',
        '/stories/gate-of-three-lanterns/images/10.webp',
        '/stories/gate-of-three-lanterns/images/11.webp',
        '/stories/gate-of-three-lanterns/images/12.webp',
      ],
    },
  ],
};

/** Flattened list of all unique story pages per title, in reading order. */
export const STORY_PAGES: Record<string, StoryPage[]> = Object.fromEntries(
  Object.entries(STORY_CHAPTERS).map(([id, chs]) => [id, chs.flatMap((c) => c.pages.map((src) => ({ src })))]),
);
