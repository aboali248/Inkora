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
        '/pages/one-piece-golden-compass/01.jpg',
        '/pages/one-piece-golden-compass/10.jpg',
        '/pages/one-piece-golden-compass/02.jpg',
        '/pages/one-piece-golden-compass/11.jpg',
        '/pages/one-piece-golden-compass/03.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'Plot of the Iron Fleet', ar: 'مؤامرة الأسطول الحديدي' },
      pages: [
        '/pages/one-piece-golden-compass/12.jpg',
        '/pages/one-piece-golden-compass/13.jpg',
        '/pages/one-piece-golden-compass/04.jpg',
        '/pages/one-piece-golden-compass/05.jpg',
        '/pages/one-piece-golden-compass/14.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'Battle for the Golden Beacon', ar: 'معركة منارة الذهب' },
      pages: [
        '/pages/one-piece-golden-compass/15.jpg',
        '/pages/one-piece-golden-compass/16.jpg',
        '/pages/one-piece-golden-compass/06.jpg',
        '/pages/one-piece-golden-compass/17.jpg',
        '/pages/one-piece-golden-compass/07.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'Dawn Light & the Star Chart', ar: 'نور الفجر وخريطة النجوم' },
      pages: [
        '/pages/one-piece-golden-compass/18.jpg',
        '/pages/one-piece-golden-compass/08.jpg',
        '/pages/one-piece-golden-compass/19.jpg',
        '/pages/one-piece-golden-compass/20.jpg',
        '/pages/one-piece-golden-compass/09.jpg',
      ],
    },
  ],
  'moonlit-blade': [
    {
      number: 1,
      title: { en: 'Night of the Bleeding Moon', ar: 'ليلة القمر الدامي' },
      pages: [
        '/pages/page-01.jpg',
        '/pages/moonlit-blade/07.jpg',
        '/pages/moonlit-blade/03.jpg',
        '/pages/moonlit-blade/08.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Cursed Sister', ar: 'الأخت الملعونة' },
      pages: [
        '/pages/moonlit-blade/04.jpg',
        '/pages/moonlit-blade/05.jpg',
        '/pages/moonlit-blade/09.jpg',
        '/pages/moonlit-blade/10.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'Dawn Beyond the Mist', ar: 'فجرٌ خلف الضباب' },
      pages: [
        '/pages/moonlit-blade/02.jpg',
        '/pages/moonlit-blade/11.jpg',
        '/pages/moonlit-blade/06.jpg',
        '/pages/moonlit-blade/12.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Shrine of the White Blossom', ar: 'معبد الزهرة البيضاء' },
      pages: [
        '/pages/moonlit-blade/13.jpg',
        '/pages/moonlit-blade/14.jpg',
        '/pages/moonlit-blade/15.jpg',
        '/pages/moonlit-blade/16.jpg',
      ],
    },
  ],
  'neon-requiem': [
    {
      number: 1,
      title: { en: 'The Unopened Chip', ar: 'الشريحة المحظورة' },
      pages: [
        '/pages/page-03.jpg',
        '/pages/neon-requiem/04.jpg',
        '/pages/neon-requiem/07.jpg',
        '/pages/neon-requiem/02.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'Stolen Summer', ar: 'صيفٌ مسروق' },
      pages: [
        '/pages/neon-requiem/08.jpg',
        '/pages/neon-requiem/03.jpg',
        '/pages/neon-requiem/09.jpg',
        '/pages/neon-requiem/10.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'Requiem of Lights', ar: 'رثاء الأضواء' },
      pages: [
        '/pages/neon-requiem/05.jpg',
        '/pages/neon-requiem/11.jpg',
        '/pages/neon-requiem/06.jpg',
        '/pages/neon-requiem/12.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'Two Coffees at Sunrise', ar: 'فنجانان عند الفجر' },
      pages: [
        '/pages/neon-requiem/13.jpg',
        '/pages/neon-requiem/14.jpg',
        '/pages/neon-requiem/15.jpg',
        '/pages/neon-requiem/16.jpg',
        '/pages/neon-requiem/17.jpg',
      ],
    },
  ],
  'starbound-teahouse': [
    {
      number: 1,
      title: { en: 'Open After Midnight', ar: 'مفتوحٌ بعد منتصف الليل' },
      pages: [
        '/pages/starbound-teahouse/01.jpg',
        '/pages/starbound-teahouse/07.jpg',
        '/pages/starbound-teahouse/02.jpg',
        '/pages/starbound-teahouse/03.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Paper Boat Wish', ar: 'أمنية القارب الورقي' },
      pages: [
        '/pages/starbound-teahouse/08.jpg',
        '/pages/starbound-teahouse/04.jpg',
        '/pages/starbound-teahouse/09.jpg',
        '/pages/starbound-teahouse/10.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'Under the Same Galaxy', ar: 'تحت المجرة ذاتها' },
      pages: [
        '/pages/starbound-teahouse/05.jpg',
        '/pages/starbound-teahouse/11.jpg',
        '/pages/starbound-teahouse/06.jpg',
        '/pages/starbound-teahouse/12.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Guest Under the Comet', ar: 'ضيفُ المذنّب' },
      pages: [
        '/pages/starbound-teahouse/13.jpg',
        '/pages/starbound-teahouse/14.jpg',
        '/pages/starbound-teahouse/15.jpg',
        '/pages/starbound-teahouse/16.jpg',
      ],
    },
  ],
  'crimson-orchard': [
    {
      number: 1,
      title: { en: 'The Open Gate', ar: 'البوابة المفتوحة' },
      pages: [
        '/pages/crimson-orchard/01.jpg',
        '/pages/crimson-orchard/02.jpg',
        '/pages/crimson-orchard/03.jpg',
        '/pages/crimson-orchard/07.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'Whispers in the Hall', ar: 'همساتٌ في الممر' },
      pages: [
        '/pages/crimson-orchard/06.jpg',
        '/pages/crimson-orchard/08.jpg',
        '/pages/crimson-orchard/04.jpg',
        '/pages/crimson-orchard/09.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Buried Names', ar: 'الأسماء المدفونة' },
      pages: [
        '/pages/crimson-orchard/10.jpg',
        '/pages/crimson-orchard/11.jpg',
        '/pages/crimson-orchard/05.jpg',
        '/pages/crimson-orchard/12.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Sixth Apple Tree', ar: 'شجرة التفاح السادسة' },
      pages: [
        '/pages/crimson-orchard/13.jpg',
        '/pages/crimson-orchard/14.jpg',
        '/pages/crimson-orchard/15.jpg',
        '/pages/crimson-orchard/16.jpg',
      ],
    },
  ],
  'ashen-crown': [
    {
      number: 1,
      title: { en: 'Return of the Exile', ar: 'عودة المنفي' },
      pages: [
        '/pages/ashen-crown/01.jpg',
        '/pages/ashen-crown/02.jpg',
        '/pages/ashen-crown/03.jpg',
        '/pages/ashen-crown/06.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Exodus of Ash', ar: 'مسيرة الرماد' },
      pages: [
        '/pages/ashen-crown/07.jpg',
        '/pages/ashen-crown/04.jpg',
        '/pages/ashen-crown/08.jpg',
        '/pages/page-02.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'A Crown Across the Water', ar: 'تاجٌ على الضفة الأخرى' },
      pages: [
        '/pages/ashen-crown/09.jpg',
        '/pages/ashen-crown/05.jpg',
        '/pages/ashen-crown/10.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Harbor of Sun and Ash', ar: 'ميناء الشمس والرماد' },
      pages: [
        '/pages/ashen-crown/11.jpg',
        '/pages/ashen-crown/12.jpg',
        '/pages/ashen-crown/13.jpg',
        '/pages/ashen-crown/14.jpg',
      ],
    },
  ],
  'echo-protocol': [
    {
      number: 1,
      title: { en: 'Ghost in the Core', ar: 'شبحٌ في القلب' },
      pages: [
        '/pages/echo-protocol/01.jpg',
        '/pages/echo-protocol/02.jpg',
        '/pages/echo-protocol/03.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'Hold the Bridge', ar: 'حماية الجسر' },
      pages: [
        '/pages/echo-protocol/04.jpg',
        '/pages/echo-protocol/05.jpg',
        '/pages/echo-protocol/06.jpg',
        '/pages/echo-protocol/07.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'End of Transmission', ar: 'نهاية الإرسال' },
      pages: [
        '/pages/echo-protocol/08.jpg',
        '/pages/echo-protocol/09.jpg',
        '/pages/echo-protocol/10.jpg',
        '/pages/echo-protocol/11.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'Signal from the Deep', ar: 'إشارةٌ من الأعماق' },
      pages: [
        '/pages/echo-protocol/12.jpg',
        '/pages/echo-protocol/13.jpg',
        '/pages/echo-protocol/14.jpg',
        '/pages/echo-protocol/15.jpg',
      ],
    },
  ],
  'lantern-alley': [
    {
      number: 1,
      title: { en: 'Under One Umbrella', ar: 'تحت مظلةٍ واحدة' },
      pages: [
        '/pages/lantern-alley/01.jpg',
        '/pages/lantern-alley/10.jpg',
        '/pages/lantern-alley/07.jpg',
        '/pages/lantern-alley/02.jpg',
        '/pages/lantern-alley/11.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Long Rain', ar: 'المطر الطويل' },
      pages: [
        '/pages/lantern-alley/04.jpg',
        '/pages/lantern-alley/08.jpg',
        '/pages/lantern-alley/12.jpg',
        '/pages/lantern-alley/03.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Paper Lantern Road', ar: 'طريق الفوانيس' },
      pages: [
        '/pages/lantern-alley/06.jpg',
        '/pages/lantern-alley/13.jpg',
        '/pages/lantern-alley/05.jpg',
        '/pages/lantern-alley/09.jpg',
        '/pages/lantern-alley/14.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Summer Lantern Festival', ar: 'مهرجان فوانيس الصيف' },
      pages: [
        '/pages/lantern-alley/15.jpg',
        '/pages/lantern-alley/16.jpg',
        '/pages/lantern-alley/17.jpg',
      ],
    },
  ],
  'iron-petal': [
    {
      number: 1,
      title: { en: 'The Forbidden Gear', ar: 'الترس المحظور' },
      pages: [
        '/pages/iron-petal/01.jpg',
        '/pages/iron-petal/08.jpg',
        '/pages/iron-petal/03.jpg',
        '/pages/iron-petal/09.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'Sparks Over the Square', ar: 'شررٌ فوق الساحة' },
      pages: [
        '/pages/iron-petal/02.jpg',
        '/pages/iron-petal/10.jpg',
        '/pages/iron-petal/04.jpg',
        '/pages/iron-petal/05.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Sky-Gates Open', ar: 'فتح بوابات السماء' },
      pages: [
        '/pages/iron-petal/07.jpg',
        '/pages/iron-petal/11.jpg',
        '/pages/iron-petal/06.jpg',
        '/pages/iron-petal/12.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Clockmaker’s Garden', ar: 'حديقة صانعة الساعات' },
      pages: [
        '/pages/iron-petal/13.jpg',
        '/pages/iron-petal/14.jpg',
        '/pages/iron-petal/15.jpg',
        '/pages/iron-petal/16.jpg',
        '/pages/iron-petal/17.jpg',
      ],
    },
  ],
  'midnight-baker': [
    {
      number: 1,
      title: { en: 'Bread of Memories', ar: 'خبز الذكريات' },
      pages: [
        '/pages/midnight-baker/01.jpg',
        '/pages/midnight-baker/02.jpg',
        '/pages/midnight-baker/03.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Night the Oven Went Cold', ar: 'الليلة التي برد فيها الفرن' },
      pages: [
        '/pages/midnight-baker/04.jpg',
        '/pages/midnight-baker/05.jpg',
        '/pages/midnight-baker/06.jpg',
        '/pages/midnight-baker/07.jpg',
        '/pages/midnight-baker/08.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Winter Solstice Loaf', ar: 'رغيف ليلة الشتاء' },
      pages: [
        '/pages/midnight-baker/09.jpg',
        '/pages/midnight-baker/10.jpg',
        '/pages/midnight-baker/11.jpg',
        '/pages/midnight-baker/12.jpg',
        '/pages/midnight-baker/13.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Spring Harvest Loaf', ar: 'رغيف موسم الربيع' },
      pages: [
        '/pages/midnight-baker/14.jpg',
        '/pages/midnight-baker/15.jpg',
        '/pages/midnight-baker/16.jpg',
        '/pages/midnight-baker/17.jpg',
      ],
    },
  ],
  'paper-wings': [
    {
      number: 1,
      title: { en: 'Across the Storm', ar: 'عبر العاصفة' },
      pages: [
        '/pages/paper-wings/01.jpg',
        '/pages/paper-wings/02.jpg',
        '/pages/paper-wings/03.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Sky-Harbor Race', ar: 'سباق ميناء السحاب' },
      pages: [
        '/pages/paper-wings/04.jpg',
        '/pages/paper-wings/05.jpg',
        '/pages/paper-wings/06.jpg',
        '/pages/paper-wings/07.jpg',
        '/pages/paper-wings/08.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'Rescue Above the Storm-Sea', ar: 'إنقاذ منطاد الغيوم' },
      pages: [
        '/pages/paper-wings/09.jpg',
        '/pages/paper-wings/10.jpg',
        '/pages/paper-wings/11.jpg',
        '/pages/paper-wings/12.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Island Beyond the Horizon', ar: 'الجزيرة خلف الأفق' },
      pages: [
        '/pages/paper-wings/13.jpg',
        '/pages/paper-wings/14.jpg',
        '/pages/paper-wings/15.jpg',
        '/pages/paper-wings/16.jpg',
        '/pages/paper-wings/17.jpg',
      ],
    },
  ],
  'clockwork-cat': [
    {
      number: 1,
      title: { en: 'The Unfinished Chime', ar: 'اللحن الناقص' },
      pages: [
        '/pages/clockwork-cat/01.jpg',
        '/pages/clockwork-cat/02.jpg',
        '/pages/clockwork-cat/03.jpg',
        '/pages/clockwork-cat/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Night the City Stopped', ar: 'الليلة التي توقّفت فيها المدينة' },
      pages: [
        '/pages/clockwork-cat/05.jpg',
        '/pages/clockwork-cat/06.jpg',
        '/pages/clockwork-cat/07.jpg',
        '/pages/clockwork-cat/08.jpg',
        '/pages/clockwork-cat/09.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Sun-Bell Festival', ar: 'مهرجان الساعة الشمسية' },
      pages: [
        '/pages/clockwork-cat/10.jpg',
        '/pages/clockwork-cat/11.jpg',
        '/pages/clockwork-cat/12.jpg',
        '/pages/clockwork-cat/13.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Harbor Lighthouse Automaton', ar: 'منارة الميناء الميكانيكية' },
      pages: [
        '/pages/clockwork-cat/14.jpg',
        '/pages/clockwork-cat/15.jpg',
        '/pages/clockwork-cat/16.jpg',
        '/pages/clockwork-cat/17.jpg',
      ],
    },
  ],
  'last-train-zero': [
    {
      number: 1,
      title: { en: 'The 11:58 Express', ar: 'قطار 11:58' },
      pages: [
        '/pages/last-train-zero/01.jpg',
        '/pages/last-train-zero/02.jpg',
        '/pages/last-train-zero/03.jpg',
        '/pages/last-train-zero/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Morning Return Ticket', ar: 'تذكرة العودة الصباحية' },
      pages: [
        '/pages/last-train-zero/05.jpg',
        '/pages/last-train-zero/06.jpg',
        '/pages/last-train-zero/07.jpg',
        '/pages/last-train-zero/08.jpg',
        '/pages/last-train-zero/09.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Last Passenger of Midnight', ar: 'المسافر الأخير عند منتصف الليل' },
      pages: [
        '/pages/last-train-zero/10.jpg',
        '/pages/last-train-zero/11.jpg',
        '/pages/last-train-zero/12.jpg',
        '/pages/last-train-zero/13.jpg',
        '/pages/last-train-zero/14.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Station of New Beginnings', ar: 'محطة البدايات الجديدة' },
      pages: [
        '/pages/last-train-zero/15.jpg',
        '/pages/last-train-zero/16.jpg',
        '/pages/last-train-zero/17.jpg',
      ],
    },
  ],
  'sandglass-scribe': [
    {
      number: 1,
      title: { en: 'Sand of the Stars', ar: 'رمال النجوم' },
      pages: [
        '/pages/sandglass-scribe/01.jpg',
        '/pages/sandglass-scribe/02.jpg',
        '/pages/sandglass-scribe/03.jpg',
        '/pages/sandglass-scribe/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Caravan of Lost Stars', ar: 'قافلة النجوم الضائعة' },
      pages: [
        '/pages/sandglass-scribe/05.jpg',
        '/pages/sandglass-scribe/06.jpg',
        '/pages/sandglass-scribe/07.jpg',
        '/pages/sandglass-scribe/08.jpg',
        '/pages/sandglass-scribe/09.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Eclipse of the Seven Libraries', ar: 'كسوف المكتبات السبع' },
      pages: [
        '/pages/sandglass-scribe/10.jpg',
        '/pages/sandglass-scribe/11.jpg',
        '/pages/sandglass-scribe/12.jpg',
        '/pages/sandglass-scribe/13.jpg',
        '/pages/sandglass-scribe/14.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Oasis of Living Ink', ar: 'واحة الحبر الحي' },
      pages: [
        '/pages/sandglass-scribe/15.jpg',
        '/pages/sandglass-scribe/16.jpg',
        '/pages/sandglass-scribe/17.jpg',
      ],
    },
  ],
  'tiny-ghost-umbrella': [
    {
      number: 1,
      title: { en: 'The Paper Helmet', ar: 'الخوذة الورقية' },
      pages: [
        '/pages/tiny-ghost-umbrella/01.jpg',
        '/pages/tiny-ghost-umbrella/02.jpg',
        '/pages/tiny-ghost-umbrella/03.jpg',
        '/pages/tiny-ghost-umbrella/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'Festival of Paper Lanterns', ar: 'مهرجان الفوانيس الورقية' },
      pages: [
        '/pages/tiny-ghost-umbrella/05.jpg',
        '/pages/tiny-ghost-umbrella/06.jpg',
        '/pages/tiny-ghost-umbrella/07.jpg',
        '/pages/tiny-ghost-umbrella/08.jpg',
        '/pages/tiny-ghost-umbrella/09.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The First Snowdrop Spirit', ar: 'زائر الثلج الأول' },
      pages: [
        '/pages/tiny-ghost-umbrella/10.jpg',
        '/pages/tiny-ghost-umbrella/11.jpg',
        '/pages/tiny-ghost-umbrella/12.jpg',
        '/pages/tiny-ghost-umbrella/13.jpg',
        '/pages/tiny-ghost-umbrella/14.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Cherry-Blossom Rain', ar: 'مطر أزهار الكرز' },
      pages: [
        '/pages/tiny-ghost-umbrella/15.jpg',
        '/pages/tiny-ghost-umbrella/16.jpg',
        '/pages/tiny-ghost-umbrella/17.jpg',
      ],
    },
  ],
  'coral-postman': [
    {
      number: 1,
      title: { en: 'Fifty Years Beneath the Waves', ar: 'خمسون عاماً تحت الأمواج' },
      pages: [
        '/pages/coral-postman/01.jpg',
        '/pages/coral-postman/02.jpg',
        '/pages/coral-postman/03.jpg',
        '/pages/coral-postman/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Sunken Music Box', ar: 'صندوق الموسيقى الغارق' },
      pages: [
        '/pages/coral-postman/05.jpg',
        '/pages/coral-postman/06.jpg',
        '/pages/coral-postman/07.jpg',
        '/pages/coral-postman/08.jpg',
        '/pages/coral-postman/09.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Lighthouse of the Deep', ar: 'منارة الأعماق' },
      pages: [
        '/pages/coral-postman/10.jpg',
        '/pages/coral-postman/11.jpg',
        '/pages/coral-postman/12.jpg',
        '/pages/coral-postman/13.jpg',
        '/pages/coral-postman/14.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Garden of Singing Shells', ar: 'حديقة الأصداف المغنّية' },
      pages: [
        '/pages/coral-postman/15.jpg',
        '/pages/coral-postman/16.jpg',
        '/pages/coral-postman/17.jpg',
      ],
    },
  ],
  'winter-wolf-flute': [
    {
      number: 1,
      title: { en: 'Melody of the Aurora', ar: 'لحن الشفق القطبي' },
      pages: [
        '/pages/winter-wolf-flute/01.jpg',
        '/pages/winter-wolf-flute/02.jpg',
        '/pages/winter-wolf-flute/03.jpg',
        '/pages/winter-wolf-flute/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Spring of the Twin Guardians', ar: 'ربيع الحارسين' },
      pages: [
        '/pages/winter-wolf-flute/05.jpg',
        '/pages/winter-wolf-flute/06.jpg',
        '/pages/winter-wolf-flute/07.jpg',
        '/pages/winter-wolf-flute/08.jpg',
        '/pages/winter-wolf-flute/09.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Festival of the Northern Lights', ar: 'مهرجان الشفق القطبي' },
      pages: [
        '/pages/winter-wolf-flute/10.jpg',
        '/pages/winter-wolf-flute/11.jpg',
        '/pages/winter-wolf-flute/12.jpg',
        '/pages/winter-wolf-flute/13.jpg',
        '/pages/winter-wolf-flute/14.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Thaw of the Emerald Valley', ar: 'ذوبان الوادي الزمردي' },
      pages: [
        '/pages/winter-wolf-flute/15.jpg',
        '/pages/winter-wolf-flute/16.jpg',
        '/pages/winter-wolf-flute/17.jpg',
      ],
    },
  ],
  'cloud-shepherd': [
    {
      number: 1,
      title: { en: 'The Runaway Rain-Cloud', ar: 'الغيمة الهاربة' },
      pages: [
        '/pages/cloud-shepherd/01.jpg',
        '/pages/cloud-shepherd/02.jpg',
        '/pages/cloud-shepherd/03.jpg',
        '/pages/cloud-shepherd/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Eastern Orchard Breeze', ar: 'نسيم البساتين الشرقية' },
      pages: [
        '/pages/cloud-shepherd/05.jpg',
        '/pages/cloud-shepherd/06.jpg',
        '/pages/cloud-shepherd/07.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'The Night of the Starlight Flock', ar: 'ليلة قطيع النجوم' },
      pages: [
        '/pages/cloud-shepherd/08.jpg',
        '/pages/cloud-shepherd/09.jpg',
        '/pages/cloud-shepherd/10.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Cloud-Harbor Regatta', ar: 'سباق مرفأ الغيوم' },
      pages: [
        '/pages/cloud-shepherd/11.jpg',
        '/pages/cloud-shepherd/12.jpg',
        '/pages/cloud-shepherd/13.jpg',
        '/pages/cloud-shepherd/14.jpg',
        '/pages/cloud-shepherd/15.jpg',
      ],
    },
  ],
  'jade-dragon-apothecary': [
    {
      number: 1,
      title: { en: 'Tea of the Moon-Orchid', ar: 'شاي سحلبية القمر' },
      pages: [
        '/pages/jade-dragon-apothecary/01.jpg',
        '/pages/jade-dragon-apothecary/02.jpg',
        '/pages/jade-dragon-apothecary/03.jpg',
        '/pages/jade-dragon-apothecary/04.jpg',
      ],
    },
    {
      number: 2,
      title: { en: 'The Sleeping Bell of the Bamboo Bridge', ar: 'جرس جسر الخيزران النائم' },
      pages: [
        '/pages/jade-dragon-apothecary/05.jpg',
        '/pages/jade-dragon-apothecary/06.jpg',
        '/pages/jade-dragon-apothecary/07.jpg',
      ],
    },
    {
      number: 3,
      title: { en: 'Festival of the Jade Lanterns', ar: 'مهرجان فوانيس اليشم' },
      pages: [
        '/pages/jade-dragon-apothecary/08.jpg',
        '/pages/jade-dragon-apothecary/09.jpg',
        '/pages/jade-dragon-apothecary/10.jpg',
      ],
    },
    {
      number: 4,
      title: { en: 'The Spring of the Emerald Lotus', ar: 'نبع اللوتس الزمردي' },
      pages: [
        '/pages/jade-dragon-apothecary/11.jpg',
        '/pages/jade-dragon-apothecary/12.jpg',
        '/pages/jade-dragon-apothecary/13.jpg',
        '/pages/jade-dragon-apothecary/14.jpg',
        '/pages/jade-dragon-apothecary/15.jpg',
      ],
    },
  ],
};

/** Flattened list of all unique story pages per title, in reading order. */
export const STORY_PAGES: Record<string, StoryPage[]> = Object.fromEntries(
  Object.entries(STORY_CHAPTERS).map(([id, chs]) => [id, chs.flatMap((c) => c.pages.map((src) => ({ src })))]),
);
