import type { Localized } from '@/types/common';

/** One original illustrated page plus the story line shown under it in the reader. */
export interface StoryPage {
  src: string;
  caption: Localized;
}

/**
 * Each title has its own pool of original pages in mixed art styles
 * (ink, watercolor, sumi-e, western comic, woodcut, oil, synthwave).
 * Chapters draw from their title's pool only, so stories never share art.
 */
export const STORY_PAGES: Record<string, StoryPage[]> = {
  'moonlit-blade': [
    { src: '/pages/page-01.jpg', caption: { en: 'The rain never stops over the old road.', ar: 'المطر مابيقفش على الطريق القديم.' } },
    { src: '/pages/moonlit-blade/02.jpg', caption: { en: 'Something in the mist is following the moon.', ar: 'حاجة في الضباب بتتبع القمر.' } },
    { src: '/pages/moonlit-blade/03.jpg', caption: { en: 'She laid the blade down, and the shrine went quiet.', ar: 'حطّت السيف على الأرض، والمعبد سكت.' } },
  ],
  'neon-requiem': [
    { src: '/pages/page-03.jpg', caption: { en: 'Every memory here has a price tag.', ar: 'كل ذكرى هنا ليها سعر.' } },
    { src: '/pages/neon-requiem/02.jpg', caption: { en: 'The job pays well. Her past pays more.', ar: 'الشغلانة بتدفع كويس، وماضيها بيدفع أكتر.' } },
    { src: '/pages/neon-requiem/03.jpg', caption: { en: 'When the last sign goes dark, the city forgets too.', ar: 'لما آخر لافتة تنطفي، المدينة هتنسى كمان.' } },
  ],
  'starbound-teahouse': [
    { src: '/pages/starbound-teahouse/01.jpg', caption: { en: 'The kettle is always warm for late travelers.', ar: 'الإبريق دايمًا سخن للمسافرين المتأخرين.' } },
    { src: '/pages/starbound-teahouse/02.jpg', caption: { en: 'Tonight the stars came in for tea.', ar: 'الليلة النجوم دخلت تشرب شاي.' } },
    { src: '/pages/starbound-teahouse/03.jpg', caption: { en: 'Someone drew the constellation of a friend.', ar: 'حد رسم كوكبة لصاحبه.' } },
  ],
  'crimson-orchard': [
    { src: '/pages/crimson-orchard/01.jpg', caption: { en: 'Her seat stayed empty. Nobody moved it.', ar: 'كرسيها فضل فاضي، ومحدش حركه.' } },
    { src: '/pages/crimson-orchard/02.jpg', caption: { en: 'A note under the door. No name, only a date.', ar: 'ورقة تحت الباب. من غير اسم، بس تاريخ.' } },
    { src: '/pages/crimson-orchard/03.jpg', caption: { en: 'The old class photo was turned face down for a reason.', ar: 'صورة الفصل القديمة كانت مقلوبة لسبب.' } },
    { src: '/pages/crimson-orchard/04.jpg', caption: { en: 'At dusk, the orchard whispers the names of the silent.', ar: 'مع الغروب، البستان بيهمس بأسامي اللي ساكتين.' } },
  ],
  'ashen-crown': [
    { src: '/pages/ashen-crown/01.jpg', caption: { en: 'The capital still smokes after three winters.', ar: 'العاصمة لسه بتدخن بعد تلات شتاوات.' } },
    { src: '/pages/ashen-crown/02.jpg', caption: { en: 'The crown chose him. The court did not.', ar: 'التاج اختاره هو، والبلاط ما اختارهوش.' } },
    { src: '/pages/ashen-crown/03.jpg', caption: { en: 'He walked into the ash without looking back.', ar: 'مشي في الرماد من غير ما يبص ورا.' } },
    { src: '/pages/page-02.jpg', caption: { en: 'Beyond the ridge, the old oath still burns.', ar: 'ورا الجبل، القسم القديم لسه بيتحرق.' } },
  ],
  'echo-protocol': [
    { src: '/pages/echo-protocol/01.jpg', caption: { en: 'Unit 7 has been silent for six years. Until now.', ar: 'الوحدة 7 كانت ساكتة ست سنين. لحد دلوقتي.' } },
    { src: '/pages/echo-protocol/02.jpg', caption: { en: 'The cockpit lights came on before anyone touched the switch.', ar: 'أنوار الكابينة ولعت قبل ما حد يلمس المفتاح.' } },
    { src: '/pages/echo-protocol/03.jpg', caption: { en: 'A voice on the radio knew her callsign.', ar: 'صوت في الراديو عرف اسم النداء بتاعها.' } },
    { src: '/pages/echo-protocol/04.jpg', caption: { en: 'The machine turned its head. It was waiting for her.', ar: 'الماكينة لفت راسها. كانت مستنياها.' } },
  ],
  'lantern-alley': [
    { src: '/pages/lantern-alley/01.jpg', caption: { en: 'Under the same lantern, for the third night in a row.', ar: 'تحت نفس الفانوس، لتالت ليلة على التوالي.' } },
    { src: '/pages/lantern-alley/02.jpg', caption: { en: 'One bowl, two spoons, and a laugh that lasted too long.', ar: 'طبق واحد، ملعقتين، وضحكة طولت شوية.' } },
    { src: '/pages/lantern-alley/03.jpg', caption: { en: 'The letter was never opened. The lantern went out instead.', ar: 'الجواب ماتفتحش. الفانوس طفى بدله.' } },
  ],
  'iron-petal': [
    { src: '/pages/iron-petal/01.jpg', caption: { en: 'The guilds knock politely. Then they stop knocking.', ar: 'النقابات بتخبط بأدب، وبعدين بتبطل تخبط.' } },
    { src: '/pages/iron-petal/02.jpg', caption: { en: 'The petals opened, and the square went silent.', ar: 'البتلات اتفتحت، والميدان سكت.' } },
    { src: '/pages/iron-petal/03.jpg', caption: { en: 'Her mentor gave her one gear. It was the key to everything.', ar: 'أستاذها أداها ترس واحد. كان مفتاح كل حاجة.' } },
  ],
};
