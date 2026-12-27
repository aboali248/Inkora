import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type AshenSpeakerId =
  | 'narrator'
  | 'kaelen'
  | 'rina'
  | 'chancellor'
  | 'guard'
  | 'baker';

export const ASHEN_SPEAKER_PROFILES: Record<AshenSpeakerId, SpeakerProfile> = {
  narrator:   { id: 'narrator',   name: { en: 'Narrator', ar: 'الراوي' }, color: '#8b5cf6' },
  kaelen:     { id: 'kaelen',     name: { en: 'King Kaelen', ar: 'الملك كايلن' }, color: '#f59e0b' },
  rina:       { id: 'rina',       name: { en: 'Rina', ar: 'رينا' }, color: '#f43f5e' },
  chancellor: { id: 'chancellor', name: { en: 'Chancellor', ar: 'المستشار' }, color: '#64748b' },
  guard:      { id: 'guard',      name: { en: 'Old Guard', ar: 'الحرس القديم' }, color: '#10b981' },
  baker:      { id: 'baker',      name: { en: 'Elder Baker', ar: 'الخبّاز الحكيم' }, color: '#0ea5e9' },
};

export const ASHEN_VOICES: Record<string, RawVoiceEntry<AshenSpeakerId>[]> = {
  '/stories/ashen-crown/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/01-0.mp3', en: '/stories/ashen-crown/audio/en/01-0.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/01-1.mp3', en: '/stories/ashen-crown/audio/en/01-1.mp3' },
    { speaker: 'guard', ar: '/stories/ashen-crown/audio/ar/01-2.mp3', en: '/stories/ashen-crown/audio/en/01-2.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/01-3.mp3', en: '/stories/ashen-crown/audio/en/01-3.mp3' },
  ],
  '/stories/ashen-crown/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/02-0.mp3', en: '/stories/ashen-crown/audio/en/02-0.mp3' },
    { speaker: 'chancellor', ar: '/stories/ashen-crown/audio/ar/02-1.mp3', en: '/stories/ashen-crown/audio/en/02-1.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/02-2.mp3', en: '/stories/ashen-crown/audio/en/02-2.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/02-3.mp3', en: '/stories/ashen-crown/audio/en/02-3.mp3' },
  ],
  '/stories/ashen-crown/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/03-0.mp3', en: '/stories/ashen-crown/audio/en/03-0.mp3' },
    { speaker: 'baker', ar: '/stories/ashen-crown/audio/ar/03-1.mp3', en: '/stories/ashen-crown/audio/en/03-1.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/03-2.mp3', en: '/stories/ashen-crown/audio/en/03-2.mp3' },
  ],
  '/stories/ashen-crown/images/06.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/06-0.mp3', en: '/stories/ashen-crown/audio/en/06-0.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/06-1.mp3', en: '/stories/ashen-crown/audio/en/06-1.mp3' },
    { speaker: 'guard', ar: '/stories/ashen-crown/audio/ar/06-2.mp3', en: '/stories/ashen-crown/audio/en/06-2.mp3' },
  ],
  '/stories/ashen-crown/images/07.webp': [
    { speaker: 'guard', ar: '/stories/ashen-crown/audio/ar/07-0.mp3', en: '/stories/ashen-crown/audio/en/07-0.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/07-1.mp3', en: '/stories/ashen-crown/audio/en/07-1.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/07-2.mp3', en: '/stories/ashen-crown/audio/en/07-2.mp3' },
  ],
  '/stories/ashen-crown/images/04.webp': [
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/04-0.mp3', en: '/stories/ashen-crown/audio/en/04-0.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/04-1.mp3', en: '/stories/ashen-crown/audio/en/04-1.mp3' },
  ],
  '/stories/ashen-crown/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/08-0.mp3', en: '/stories/ashen-crown/audio/en/08-0.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/08-1.mp3', en: '/stories/ashen-crown/audio/en/08-1.mp3' },
    { speaker: 'rina', ar: '/stories/ashen-crown/audio/ar/08-2.mp3', en: '/stories/ashen-crown/audio/en/08-2.mp3' },
  ],
  '/stories/ashen-crown/images/00.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/00-0.mp3', en: '/stories/ashen-crown/audio/en/00-0.mp3' },
    { speaker: 'rina', ar: '/stories/ashen-crown/audio/ar/00-1.mp3', en: '/stories/ashen-crown/audio/en/00-1.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/00-2.mp3', en: '/stories/ashen-crown/audio/en/00-2.mp3' },
  ],
  '/stories/ashen-crown/images/09.webp': [
    { speaker: 'chancellor', ar: '/stories/ashen-crown/audio/ar/09-0.mp3', en: '/stories/ashen-crown/audio/en/09-0.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/09-1.mp3', en: '/stories/ashen-crown/audio/en/09-1.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/09-2.mp3', en: '/stories/ashen-crown/audio/en/09-2.mp3' },
  ],
  '/stories/ashen-crown/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/05-0.mp3', en: '/stories/ashen-crown/audio/en/05-0.mp3' },
    { speaker: 'baker', ar: '/stories/ashen-crown/audio/ar/05-1.mp3', en: '/stories/ashen-crown/audio/en/05-1.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/05-2.mp3', en: '/stories/ashen-crown/audio/en/05-2.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/05-3.mp3', en: '/stories/ashen-crown/audio/en/05-3.mp3' },
  ],
  '/stories/ashen-crown/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/10-0.mp3', en: '/stories/ashen-crown/audio/en/10-0.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/10-1.mp3', en: '/stories/ashen-crown/audio/en/10-1.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/10-2.mp3', en: '/stories/ashen-crown/audio/en/10-2.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/10-3.mp3', en: '/stories/ashen-crown/audio/en/10-3.mp3' },
  ],
  '/stories/ashen-crown/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/11-0.mp3', en: '/stories/ashen-crown/audio/en/11-0.mp3' },
    { speaker: 'rina', ar: '/stories/ashen-crown/audio/ar/11-1.mp3', en: '/stories/ashen-crown/audio/en/11-1.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/11-2.mp3', en: '/stories/ashen-crown/audio/en/11-2.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/11-3.mp3', en: '/stories/ashen-crown/audio/en/11-3.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/11-4.mp3', en: '/stories/ashen-crown/audio/en/11-4.mp3' },
    { speaker: 'rina', ar: '/stories/ashen-crown/audio/ar/11-5.mp3', en: '/stories/ashen-crown/audio/en/11-5.mp3' },
  ],
  '/stories/ashen-crown/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/12-0.mp3', en: '/stories/ashen-crown/audio/en/12-0.mp3' },
    { speaker: 'chancellor', ar: '/stories/ashen-crown/audio/ar/12-1.mp3', en: '/stories/ashen-crown/audio/en/12-1.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/12-2.mp3', en: '/stories/ashen-crown/audio/en/12-2.mp3' },
    { speaker: 'guard', ar: '/stories/ashen-crown/audio/ar/12-3.mp3', en: '/stories/ashen-crown/audio/en/12-3.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/12-4.mp3', en: '/stories/ashen-crown/audio/en/12-4.mp3' },
    { speaker: 'chancellor', ar: '/stories/ashen-crown/audio/ar/12-5.mp3', en: '/stories/ashen-crown/audio/en/12-5.mp3' },
  ],
  '/stories/ashen-crown/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/13-0.mp3', en: '/stories/ashen-crown/audio/en/13-0.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/13-1.mp3', en: '/stories/ashen-crown/audio/en/13-1.mp3' },
    { speaker: 'rina', ar: '/stories/ashen-crown/audio/ar/13-2.mp3', en: '/stories/ashen-crown/audio/en/13-2.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/13-3.mp3', en: '/stories/ashen-crown/audio/en/13-3.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/13-4.mp3', en: '/stories/ashen-crown/audio/en/13-4.mp3' },
    { speaker: 'guard', ar: '/stories/ashen-crown/audio/ar/13-5.mp3', en: '/stories/ashen-crown/audio/en/13-5.mp3' },
  ],
  '/stories/ashen-crown/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/14-0.mp3', en: '/stories/ashen-crown/audio/en/14-0.mp3' },
    { speaker: 'rina', ar: '/stories/ashen-crown/audio/ar/14-1.mp3', en: '/stories/ashen-crown/audio/en/14-1.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/14-2.mp3', en: '/stories/ashen-crown/audio/en/14-2.mp3' },
    { speaker: 'rina', ar: '/stories/ashen-crown/audio/ar/14-3.mp3', en: '/stories/ashen-crown/audio/en/14-3.mp3' },
    { speaker: 'kaelen', ar: '/stories/ashen-crown/audio/ar/14-4.mp3', en: '/stories/ashen-crown/audio/en/14-4.mp3' },
    { speaker: 'narrator', ar: '/stories/ashen-crown/audio/ar/14-5.mp3', en: '/stories/ashen-crown/audio/en/14-5.mp3' },
  ],
};
