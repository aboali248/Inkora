import type { Manga } from '@/types/manga';
import { daysAgoIso } from '@/utils/format';

const NOW = Date.now();
const ago = (d: number) => daysAgoIso(d, NOW);
const cover = (name: string) => `/covers/${name}.jpg`;

export const SEED_MANGA: Manga[] = [
  {
    id: 'moonlit-blade', slug: 'moonlit-blade',
    title: { en: 'Moonlit Blade', ar: 'نصل ضوء القمر' },
    altTitles: ['Tsuki no Ken', 'Ghost Moon Sword'],
    cover: cover('moonlit-blade'), banner: '/hero/hero-banner.jpg',
    type: 'manga', status: 'ongoing', year: 2021, rating: 4.8, views: 2400000, popularity: 98,
    authors: ['Hana Mizuki'], artists: ['Hana Mizuki'], genres: ['action', 'fantasy', 'historical'],
    tags: ['Swordplay', 'Wandering', 'Curse', 'Yokai'],
    description: {
      en: 'A masterless swordswoman hunts the spirits that feed on the moon’s light, and discovers that the curse on her blade was forged by someone she trusted.',
      ar: 'محاربة بلا سيد تطارد الأرواح التي تتغذى على ضوء القمر، لتكتشف أن اللعنة على نصلها صنعها شخص وثقت به.',
    },
    updatedAt: ago(1), addedAt: ago(900), featured: true,
  },
  {
    id: 'neon-requiem', slug: 'neon-requiem',
    title: { en: 'Neon Requiem', ar: 'رثاء النيون' },
    altTitles: ['Neon Lament', 'Requiem of Lights'],
    cover: cover('neon-requiem'), banner: cover('neon-requiem'),
    type: 'manhwa', status: 'ongoing', year: 2023, rating: 4.6, views: 1800000, popularity: 91,
    authors: ['Seo Jiwon'], artists: ['Min Ara'], genres: ['thriller', 'scifi', 'drama'],
    tags: ['Cyberpunk', 'Hacker', 'Memory', 'Noir'],
    description: {
      en: 'In a city where memories are sold by the hour, a street hacker takes a job that could erase her own past.',
      ar: 'في مدينة تُباع فيها الذكريات بالساعة، تقبل قرصانة شوارع مهمة قد تمحو ماضيها هي.',
    },
    updatedAt: ago(2), addedAt: ago(420), featured: true,
  },
  {
    id: 'starbound-teahouse', slug: 'starbound-teahouse',
    title: { en: 'Starbound Teahouse', ar: 'مقهى النجوم' },
    altTitles: ['Hoshi no Chaya', 'The Star Tea Room'],
    cover: cover('starbound-teahouse'), banner: cover('starbound-teahouse'),
    type: 'manga', status: 'completed', year: 2019, rating: 4.9, views: 3100000, popularity: 95,
    authors: ['Aoi Kanzaki'], artists: ['Aoi Kanzaki'], genres: ['slice-of-life', 'comedy', 'romance'],
    tags: ['Healing', 'Tea', 'Night', 'Found Family'],
    description: {
      en: 'A tiny teahouse at the edge of the city stays open all night for travelers, dreamers and the stars that visit its window.',
      ar: 'مقهى صغير على أطراف المدينة يبقى مفتوحاً طوال الليل للمسافرين والحالمين والنجوم التي تزور نافذته.',
    },
    updatedAt: ago(300), addedAt: ago(1200), featured: false,
  },
  {
    id: 'crimson-orchard', slug: 'crimson-orchard-academy',
    title: { en: 'Crimson Orchard Academy', ar: 'أكاديمية البستان القرمزي' },
    altTitles: ['Orchard of Red Petals'],
    cover: cover('crimson-orchard'), banner: cover('crimson-orchard'),
    type: 'manhwa', status: 'hiatus', year: 2022, rating: 4.4, views: 980000, popularity: 74,
    authors: ['Lee Doyun'], artists: ['Lee Doyun'], genres: ['mystery', 'thriller', 'drama'],
    tags: ['School', 'Supernatural', 'Investigation'],
    description: {
      en: 'When a student vanishes on the first day of autumn, the orchard behind the academy starts whispering the names of those who stayed silent.',
      ar: 'عندما يختفي طالب في أول يوم من الخريف، يبدأ البستان خلف الأكاديمية بهمس أسماء من التزموا الصمت.',
    },
    updatedAt: ago(120), addedAt: ago(260), featured: false,
  },
  {
    id: 'ashen-crown', slug: 'the-ashen-crown',
    title: { en: 'The Ashen Crown', ar: 'التاج الرماد' },
    altTitles: ['Huihui de Huangguan'],
    cover: cover('ashen-crown'), banner: cover('ashen-crown'),
    type: 'manhua', status: 'ongoing', year: 2020, rating: 4.7, views: 2750000, popularity: 96,
    authors: ['Lin Yuzhen'], artists: ['Chen Hao'], genres: ['fantasy', 'historical', 'drama'],
    tags: ['Royalty', 'Politics', 'Redemption'],
    description: {
      en: 'An exiled prince returns to a capital reduced to ash, carrying a crown that only burns for the worthy.',
      ar: 'أمير منفي يعود إلى عاصمة تحولت إلى رماد، ومعه تاج لا يتوهج إلا لمن يستحقه.',
    },
    updatedAt: ago(0), addedAt: ago(1000), featured: true,
  },
  {
    id: 'echo-protocol', slug: 'echo-protocol',
    title: { en: 'Echo Protocol', ar: 'بروتوكول الصدى' },
    altTitles: ['Echo Kōdo'],
    cover: cover('echo-protocol'), banner: cover('echo-protocol'),
    type: 'manga', status: 'ongoing', year: 2024, rating: 4.5, views: 1250000, popularity: 84,
    authors: ['Ren Takahashi'], artists: ['Ren Takahashi'], genres: ['scifi', 'action'],
    tags: ['Mecha', 'Military', 'Space Station'],
    description: {
      en: 'A decommissioned pilot is pulled back into the war when her old mech starts answering to a voice nobody else can hear.',
      ar: 'طيّارة متقاعدة تُعاد إلى الحرب عندما يبدأ الروبوت القديم الخاص بها بالاستجابة لصوت لا يسمعه أحد غيرها.',
    },
    updatedAt: ago(3), addedAt: ago(90), featured: true,
  },
  {
    id: 'lantern-alley', slug: 'lantern-alley',
    title: { en: 'Lantern Alley', ar: 'زقاق الفوانيس' },
    altTitles: ['Chodong Gil', 'The Paper Lantern Road'],
    cover: cover('lantern-alley'), banner: cover('lantern-alley'),
    type: 'manhwa', status: 'completed', year: 2018, rating: 4.7, views: 2050000, popularity: 89,
    authors: ['Park Sooah'], artists: ['Park Sooah'], genres: ['romance', 'drama', 'slice-of-life'],
    tags: ['Rain', 'Second Chance', 'City Life'],
    description: {
      en: 'Two strangers keep meeting under the same paper lanterns on a rainy evening street, and slowly learn that neither of them is just passing through.',
      ar: 'غريبان يتكرر لقاؤهما تحت الفوانيس الورقية في زقاق ممطر، ويكتشفان ببطء أن أياً منهما ليس عابراً.',
    },
    updatedAt: ago(200), addedAt: ago(1500), featured: false,
  },
  {
    id: 'iron-petal', slug: 'iron-petal',
    title: { en: 'Iron Petal', ar: 'البتلة الحديدية' },
    altTitles: ['Tiejing Hua'],
    cover: cover('iron-petal'), banner: cover('iron-petal'),
    type: 'manhua', status: 'hiatus', year: 2021, rating: 4.3, views: 760000, popularity: 70,
    authors: ['Wen Qiao'], artists: ['Zhou Lan'], genres: ['fantasy', 'action', 'comedy'],
    tags: ['Steampunk', 'Inventors', 'Guilds'],
    description: {
      en: 'A brass-goggled inventor builds a mechanical flower that can bloom into a weapon, and the city’s guilds want it back.',
      ar: 'مخترعة ترتدي نظارات نحاسية تبني زهرة ميكانيكية تتفتح كسلاح، وتريد نقابات المدينة استعادتها.',
    },
    updatedAt: ago(90), addedAt: ago(340), featured: false,
  },
];
