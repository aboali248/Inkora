import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type CrimsonSpeakerId =
  | 'narrator'
  | 'yuna'
  | 'transfer'
  | 'mina'
  | 'headmaster'
  | 'teacher';

export const CRIMSON_SPEAKER_PROFILES: Record<CrimsonSpeakerId, SpeakerProfile> = {
  narrator:   { id: 'narrator',   name: { en: 'Narrator', ar: 'الراوي' }, color: '#8b5cf6' },
  yuna:       { id: 'yuna',       name: { en: 'Yuna', ar: 'يونا' }, color: '#f43f5e' },
  transfer:   { id: 'transfer',   name: { en: 'Transfer Student', ar: 'الطالبة المنتقلة' }, color: '#ec4899' },
  mina:       { id: 'mina',       name: { en: 'Mina’s Spirit', ar: 'روح مينا' }, color: '#38bdf8' },
  headmaster: { id: 'headmaster', name: { en: 'Headmaster', ar: 'مدير الأكاديمية' }, color: '#f59e0b' },
  teacher:    { id: 'teacher',    name: { en: 'Teacher', ar: 'المعلّم' }, color: '#10b981' },
};

export const CRIMSON_VOICES: Record<string, RawVoiceEntry<CrimsonSpeakerId>[]> = {
  '/stories/crimson-orchard/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/01-0.mp3', en: '/stories/crimson-orchard/audio/en/01-0.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/01-1.mp3', en: '/stories/crimson-orchard/audio/en/01-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/01-2.mp3', en: '/stories/crimson-orchard/audio/en/01-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/01-3.mp3', en: '/stories/crimson-orchard/audio/en/01-3.mp3' },
  ],
  '/stories/crimson-orchard/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/02-0.mp3', en: '/stories/crimson-orchard/audio/en/02-0.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/02-1.mp3', en: '/stories/crimson-orchard/audio/en/02-1.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/02-2.mp3', en: '/stories/crimson-orchard/audio/en/02-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/02-3.mp3', en: '/stories/crimson-orchard/audio/en/02-3.mp3' },
  ],
  '/stories/crimson-orchard/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/03-0.mp3', en: '/stories/crimson-orchard/audio/en/03-0.mp3' },
    { speaker: 'headmaster', ar: '/stories/crimson-orchard/audio/ar/03-1.mp3', en: '/stories/crimson-orchard/audio/en/03-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/03-2.mp3', en: '/stories/crimson-orchard/audio/en/03-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/03-3.mp3', en: '/stories/crimson-orchard/audio/en/03-3.mp3' },
  ],
  '/stories/crimson-orchard/images/07.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/07-0.mp3', en: '/stories/crimson-orchard/audio/en/07-0.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/07-1.mp3', en: '/stories/crimson-orchard/audio/en/07-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/07-2.mp3', en: '/stories/crimson-orchard/audio/en/07-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/07-3.mp3', en: '/stories/crimson-orchard/audio/en/07-3.mp3' },
  ],
  '/stories/crimson-orchard/images/06.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/06-0.mp3', en: '/stories/crimson-orchard/audio/en/06-0.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/06-1.mp3', en: '/stories/crimson-orchard/audio/en/06-1.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/06-2.mp3', en: '/stories/crimson-orchard/audio/en/06-2.mp3' },
  ],
  '/stories/crimson-orchard/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/08-0.mp3', en: '/stories/crimson-orchard/audio/en/08-0.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/08-1.mp3', en: '/stories/crimson-orchard/audio/en/08-1.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/08-2.mp3', en: '/stories/crimson-orchard/audio/en/08-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/08-3.mp3', en: '/stories/crimson-orchard/audio/en/08-3.mp3' },
  ],
  '/stories/crimson-orchard/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/04-0.mp3', en: '/stories/crimson-orchard/audio/en/04-0.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/04-1.mp3', en: '/stories/crimson-orchard/audio/en/04-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/04-2.mp3', en: '/stories/crimson-orchard/audio/en/04-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/04-3.mp3', en: '/stories/crimson-orchard/audio/en/04-3.mp3' },
  ],
  '/stories/crimson-orchard/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/09-0.mp3', en: '/stories/crimson-orchard/audio/en/09-0.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/09-1.mp3', en: '/stories/crimson-orchard/audio/en/09-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/09-2.mp3', en: '/stories/crimson-orchard/audio/en/09-2.mp3' },
  ],
  '/stories/crimson-orchard/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/10-0.mp3', en: '/stories/crimson-orchard/audio/en/10-0.mp3' },
    { speaker: 'headmaster', ar: '/stories/crimson-orchard/audio/ar/10-1.mp3', en: '/stories/crimson-orchard/audio/en/10-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/10-2.mp3', en: '/stories/crimson-orchard/audio/en/10-2.mp3' },
    { speaker: 'mina', ar: '/stories/crimson-orchard/audio/ar/10-3.mp3', en: '/stories/crimson-orchard/audio/en/10-3.mp3' },
  ],
  '/stories/crimson-orchard/images/11.webp': [
    { speaker: 'headmaster', ar: '/stories/crimson-orchard/audio/ar/11-0.mp3', en: '/stories/crimson-orchard/audio/en/11-0.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/11-1.mp3', en: '/stories/crimson-orchard/audio/en/11-1.mp3' },
    { speaker: 'mina', ar: '/stories/crimson-orchard/audio/ar/11-2.mp3', en: '/stories/crimson-orchard/audio/en/11-2.mp3' },
  ],
  '/stories/crimson-orchard/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/05-0.mp3', en: '/stories/crimson-orchard/audio/en/05-0.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/05-1.mp3', en: '/stories/crimson-orchard/audio/en/05-1.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/05-2.mp3', en: '/stories/crimson-orchard/audio/en/05-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/05-3.mp3', en: '/stories/crimson-orchard/audio/en/05-3.mp3' },
  ],
  '/stories/crimson-orchard/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/12-0.mp3', en: '/stories/crimson-orchard/audio/en/12-0.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/12-1.mp3', en: '/stories/crimson-orchard/audio/en/12-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/12-2.mp3', en: '/stories/crimson-orchard/audio/en/12-2.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/12-3.mp3', en: '/stories/crimson-orchard/audio/en/12-3.mp3' },
  ],
  '/stories/crimson-orchard/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/13-0.mp3', en: '/stories/crimson-orchard/audio/en/13-0.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/13-1.mp3', en: '/stories/crimson-orchard/audio/en/13-1.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/13-2.mp3', en: '/stories/crimson-orchard/audio/en/13-2.mp3' },
    { speaker: 'transfer', ar: '/stories/crimson-orchard/audio/ar/13-3.mp3', en: '/stories/crimson-orchard/audio/en/13-3.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/13-4.mp3', en: '/stories/crimson-orchard/audio/en/13-4.mp3' },
    { speaker: 'transfer', ar: '/stories/crimson-orchard/audio/ar/13-5.mp3', en: '/stories/crimson-orchard/audio/en/13-5.mp3' },
  ],
  '/stories/crimson-orchard/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/14-0.mp3', en: '/stories/crimson-orchard/audio/en/14-0.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/14-1.mp3', en: '/stories/crimson-orchard/audio/en/14-1.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/14-2.mp3', en: '/stories/crimson-orchard/audio/en/14-2.mp3' },
    { speaker: 'transfer', ar: '/stories/crimson-orchard/audio/ar/14-3.mp3', en: '/stories/crimson-orchard/audio/en/14-3.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/14-4.mp3', en: '/stories/crimson-orchard/audio/en/14-4.mp3' },
    { speaker: 'transfer', ar: '/stories/crimson-orchard/audio/ar/14-5.mp3', en: '/stories/crimson-orchard/audio/en/14-5.mp3' },
  ],
  '/stories/crimson-orchard/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/15-0.mp3', en: '/stories/crimson-orchard/audio/en/15-0.mp3' },
    { speaker: 'teacher', ar: '/stories/crimson-orchard/audio/ar/15-1.mp3', en: '/stories/crimson-orchard/audio/en/15-1.mp3' },
    { speaker: 'transfer', ar: '/stories/crimson-orchard/audio/ar/15-2.mp3', en: '/stories/crimson-orchard/audio/en/15-2.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/15-3.mp3', en: '/stories/crimson-orchard/audio/en/15-3.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/15-4.mp3', en: '/stories/crimson-orchard/audio/en/15-4.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/15-5.mp3', en: '/stories/crimson-orchard/audio/en/15-5.mp3' },
  ],
  '/stories/crimson-orchard/images/16.webp': [
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/16-0.mp3', en: '/stories/crimson-orchard/audio/en/16-0.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/16-1.mp3', en: '/stories/crimson-orchard/audio/en/16-1.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/16-2.mp3', en: '/stories/crimson-orchard/audio/en/16-2.mp3' },
    { speaker: 'transfer', ar: '/stories/crimson-orchard/audio/ar/16-3.mp3', en: '/stories/crimson-orchard/audio/en/16-3.mp3' },
    { speaker: 'yuna', ar: '/stories/crimson-orchard/audio/ar/16-4.mp3', en: '/stories/crimson-orchard/audio/en/16-4.mp3' },
    { speaker: 'narrator', ar: '/stories/crimson-orchard/audio/ar/16-5.mp3', en: '/stories/crimson-orchard/audio/en/16-5.mp3' },
  ],
};
