import type { SpeakerProfile, RawVoiceEntry } from '../storyVoices';

export type MoonlitSpeakerId = 'narrator' | 'kuroha' | 'shiro' | 'elder' | 'child' | 'bandit';

export const MOONLIT_SPEAKER_PROFILES: Record<MoonlitSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#8B5CF6' },
  kuroha: { id: 'kuroha', name: { en: 'Kuroha', ar: 'كوروها' }, color: '#EC4899' },
  shiro: { id: 'shiro', name: { en: 'Shiro', ar: 'شيرو' }, color: '#38BDF8' },
  elder: { id: 'elder', name: { en: 'Shrine Elder', ar: 'كاهن القرية' }, color: '#D97706' },
  child: { id: 'child', name: { en: 'Village Child', ar: 'طفل القرية' }, color: '#10B981' },
  bandit: { id: 'bandit', name: { en: 'Masked Leader', ar: 'زعيم المقنعين' }, color: '#EF4444' },
};

export const MOONLIT_VOICES: Record<string, RawVoiceEntry<MoonlitSpeakerId>[]> = {
  '/stories/moonlit-blade/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/01-0.mp3', en: '/stories/moonlit-blade/audio/en/01-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/01-1.mp3', en: '/stories/moonlit-blade/audio/en/01-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/01-2.mp3', en: '/stories/moonlit-blade/audio/en/01-2.mp3' },
  ],
  '/stories/moonlit-blade/images/07.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/07-0.mp3', en: '/stories/moonlit-blade/audio/en/07-0.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/07-1.mp3', en: '/stories/moonlit-blade/audio/en/07-1.mp3' },
    { speaker: 'elder', ar: '/stories/moonlit-blade/audio/ar/07-2.mp3', en: '/stories/moonlit-blade/audio/en/07-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/07-3.mp3', en: '/stories/moonlit-blade/audio/en/07-3.mp3' },
  ],
  '/stories/moonlit-blade/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/03-0.mp3', en: '/stories/moonlit-blade/audio/en/03-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/03-1.mp3', en: '/stories/moonlit-blade/audio/en/03-1.mp3' },
    { speaker: 'shiro', ar: '/stories/moonlit-blade/audio/ar/03-2.mp3', en: '/stories/moonlit-blade/audio/en/03-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/03-3.mp3', en: '/stories/moonlit-blade/audio/en/03-3.mp3' },
  ],
  '/stories/moonlit-blade/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/08-0.mp3', en: '/stories/moonlit-blade/audio/en/08-0.mp3' },
    { speaker: 'shiro', ar: '/stories/moonlit-blade/audio/ar/08-1.mp3', en: '/stories/moonlit-blade/audio/en/08-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/08-2.mp3', en: '/stories/moonlit-blade/audio/en/08-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/08-3.mp3', en: '/stories/moonlit-blade/audio/en/08-3.mp3' },
  ],
  '/stories/moonlit-blade/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/04-0.mp3', en: '/stories/moonlit-blade/audio/en/04-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/04-1.mp3', en: '/stories/moonlit-blade/audio/en/04-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/04-2.mp3', en: '/stories/moonlit-blade/audio/en/04-2.mp3' },
  ],
  '/stories/moonlit-blade/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/05-0.mp3', en: '/stories/moonlit-blade/audio/en/05-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/05-1.mp3', en: '/stories/moonlit-blade/audio/en/05-1.mp3' },
    { speaker: 'shiro', ar: '/stories/moonlit-blade/audio/ar/05-2.mp3', en: '/stories/moonlit-blade/audio/en/05-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/05-3.mp3', en: '/stories/moonlit-blade/audio/en/05-3.mp3' },
  ],
  '/stories/moonlit-blade/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/09-0.mp3', en: '/stories/moonlit-blade/audio/en/09-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/09-1.mp3', en: '/stories/moonlit-blade/audio/en/09-1.mp3' },
    { speaker: 'shiro', ar: '/stories/moonlit-blade/audio/ar/09-2.mp3', en: '/stories/moonlit-blade/audio/en/09-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/09-3.mp3', en: '/stories/moonlit-blade/audio/en/09-3.mp3' },
  ],
  '/stories/moonlit-blade/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/10-0.mp3', en: '/stories/moonlit-blade/audio/en/10-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/10-1.mp3', en: '/stories/moonlit-blade/audio/en/10-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/10-2.mp3', en: '/stories/moonlit-blade/audio/en/10-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/10-3.mp3', en: '/stories/moonlit-blade/audio/en/10-3.mp3' },
  ],
  '/stories/moonlit-blade/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/02-0.mp3', en: '/stories/moonlit-blade/audio/en/02-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/02-1.mp3', en: '/stories/moonlit-blade/audio/en/02-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/02-2.mp3', en: '/stories/moonlit-blade/audio/en/02-2.mp3' },
  ],
  '/stories/moonlit-blade/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/11-0.mp3', en: '/stories/moonlit-blade/audio/en/11-0.mp3' },
    { speaker: 'shiro', ar: '/stories/moonlit-blade/audio/ar/11-1.mp3', en: '/stories/moonlit-blade/audio/en/11-1.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/11-2.mp3', en: '/stories/moonlit-blade/audio/en/11-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/11-3.mp3', en: '/stories/moonlit-blade/audio/en/11-3.mp3' },
  ],
  '/stories/moonlit-blade/images/06.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/06-0.mp3', en: '/stories/moonlit-blade/audio/en/06-0.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/06-1.mp3', en: '/stories/moonlit-blade/audio/en/06-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/06-2.mp3', en: '/stories/moonlit-blade/audio/en/06-2.mp3' },
  ],
  '/stories/moonlit-blade/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/12-0.mp3', en: '/stories/moonlit-blade/audio/en/12-0.mp3' },
    { speaker: 'child', ar: '/stories/moonlit-blade/audio/ar/12-1.mp3', en: '/stories/moonlit-blade/audio/en/12-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/12-2.mp3', en: '/stories/moonlit-blade/audio/en/12-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/12-3.mp3', en: '/stories/moonlit-blade/audio/en/12-3.mp3' },
  ],
  '/stories/moonlit-blade/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/13-0.mp3', en: '/stories/moonlit-blade/audio/en/13-0.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/13-1.mp3', en: '/stories/moonlit-blade/audio/en/13-1.mp3' },
    { speaker: 'elder', ar: '/stories/moonlit-blade/audio/ar/13-2.mp3', en: '/stories/moonlit-blade/audio/en/13-2.mp3' },
    { speaker: 'bandit', ar: '/stories/moonlit-blade/audio/ar/13-3.mp3', en: '/stories/moonlit-blade/audio/en/13-3.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/13-4.mp3', en: '/stories/moonlit-blade/audio/en/13-4.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/13-5.mp3', en: '/stories/moonlit-blade/audio/en/13-5.mp3' },
  ],
  '/stories/moonlit-blade/images/14.webp': [
    { speaker: 'child', ar: '/stories/moonlit-blade/audio/ar/14-0.mp3', en: '/stories/moonlit-blade/audio/en/14-0.mp3' },
    { speaker: 'bandit', ar: '/stories/moonlit-blade/audio/ar/14-1.mp3', en: '/stories/moonlit-blade/audio/en/14-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/14-2.mp3', en: '/stories/moonlit-blade/audio/en/14-2.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/14-3.mp3', en: '/stories/moonlit-blade/audio/en/14-3.mp3' },
    { speaker: 'bandit', ar: '/stories/moonlit-blade/audio/ar/14-4.mp3', en: '/stories/moonlit-blade/audio/en/14-4.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/14-5.mp3', en: '/stories/moonlit-blade/audio/en/14-5.mp3' },
  ],
  '/stories/moonlit-blade/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/15-0.mp3', en: '/stories/moonlit-blade/audio/en/15-0.mp3' },
    { speaker: 'bandit', ar: '/stories/moonlit-blade/audio/ar/15-1.mp3', en: '/stories/moonlit-blade/audio/en/15-1.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/15-2.mp3', en: '/stories/moonlit-blade/audio/en/15-2.mp3' },
    { speaker: 'bandit', ar: '/stories/moonlit-blade/audio/ar/15-3.mp3', en: '/stories/moonlit-blade/audio/en/15-3.mp3' },
    { speaker: 'bandit', ar: '/stories/moonlit-blade/audio/ar/15-4.mp3', en: '/stories/moonlit-blade/audio/en/15-4.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/15-5.mp3', en: '/stories/moonlit-blade/audio/en/15-5.mp3' },
  ],
  '/stories/moonlit-blade/images/16.webp': [
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/16-0.mp3', en: '/stories/moonlit-blade/audio/en/16-0.mp3' },
    { speaker: 'elder', ar: '/stories/moonlit-blade/audio/ar/16-1.mp3', en: '/stories/moonlit-blade/audio/en/16-1.mp3' },
    { speaker: 'child', ar: '/stories/moonlit-blade/audio/ar/16-2.mp3', en: '/stories/moonlit-blade/audio/en/16-2.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/16-3.mp3', en: '/stories/moonlit-blade/audio/en/16-3.mp3' },
    { speaker: 'kuroha', ar: '/stories/moonlit-blade/audio/ar/16-4.mp3', en: '/stories/moonlit-blade/audio/en/16-4.mp3' },
    { speaker: 'narrator', ar: '/stories/moonlit-blade/audio/ar/16-5.mp3', en: '/stories/moonlit-blade/audio/en/16-5.mp3' },
  ],
};
