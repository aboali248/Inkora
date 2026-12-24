import type { Localized } from '@/types/common';

/** One original illustrated page plus the story line shown under it in the reader. */
export interface StoryPage {
  src: string;
  caption: Localized;
}

/**
 * Each title has its own pool of original pages, so stories don't share art.
 * Chapters draw from their title's pool only.
 */
export const STORY_PAGES: Record<string, StoryPage[]> = {
  'moonlit-blade': [
    { src: '/pages/page-01.jpg', caption: { en: 'The rain never stops over the old road.', ar: 'المطر مابيقفش على الطريق القديم.' } },
    { src: '/pages/moonlit-blade/02.jpg', caption: { en: 'Something in the mist is following the moon.', ar: 'حاجة في الضباب بتتبع القمر.' } },
  ],
  'neon-requiem': [
    { src: '/pages/page-03.jpg', caption: { en: 'Every memory here has a price tag.', ar: 'كل ذكرى هنا ليها سعر.' } },
    { src: '/pages/neon-requiem/02.jpg', caption: { en: 'The job pays well. Her past pays more.', ar: 'الشغلانة بتدفع كويس، وماضيها بيدفع أكتر.' } },
  ],
  'starbound-teahouse': [
    { src: '/pages/starbound-teahouse/01.jpg', caption: { en: 'The kettle is always warm for late travelers.', ar: 'الإبريق دايمًا سخن للمسافرين المتأخرين.' } },
    { src: '/pages/starbound-teahouse/02.jpg', caption: { en: 'Tonight the stars came in for tea.', ar: 'الليلة النجوم دخلت تشرب شاي.' } },
  ],
  'crimson-orchard': [
    { src: '/pages/crimson-orchard/01.jpg', caption: { en: 'Her seat stayed empty. Nobody moved it.', ar: 'كرسيها فضل فاضي، ومحدش حركه.' } },
  ],
  'ashen-crown': [
    { src: '/pages/ashen-crown/01.jpg', caption: { en: 'The capital still smokes after three winters.', ar: 'العاصمة لسه بتدخن بعد تلات شتاوات.' } },
    { src: '/pages/ashen-crown/02.jpg', caption: { en: 'The crown chose him. The court did not.', ar: 'التاج اختاره هو، والبلاط ما اختارهوش.' } },
    { src: '/pages/page-02.jpg', caption: { en: 'Beyond the ridge, the old oath still burns.', ar: 'ورا الجبل، القسم القديم لسه بيتحرق.' } },
  ],
  'echo-protocol': [
    { src: '/pages/echo-protocol/01.jpg', caption: { en: 'Unit 7 has been silent for six years. Until now.', ar: 'الوحدة 7 كانت ساكتة ست سنين. لحد دلوقتي.' } },
  ],
  'lantern-alley': [
    { src: '/pages/lantern-alley/01.jpg', caption: { en: 'Under the same lantern, for the third night in a row.', ar: 'تحت نفس الفانوس، لتالت ليلة على التوالي.' } },
  ],
  'iron-petal': [
    { src: '/pages/iron-petal/01.jpg', caption: { en: 'The guilds knock politely. Then they stop knocking.', ar: 'النقابات بتخبط بأدب، وبعدين بتبطل تخبط.' } },
  ],
};
