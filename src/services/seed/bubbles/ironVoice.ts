import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type IronSpeakerId = 'narrator' | 'lina' | 'gideon' | 'guard' | 'child';

export const IRON_SPEAKER_PROFILES: Record<IronSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#8b5cf6' },
  lina:     { id: 'lina',     name: { en: 'Lina', ar: 'لينا' }, color: '#f59e0b' },
  gideon:   { id: 'gideon',   name: { en: 'Master Gideon', ar: 'المعلم غيديون' }, color: '#10b981' },
  guard:    { id: 'guard',    name: { en: 'Guild Guard', ar: 'حرس النقابة' }, color: '#ef4444' },
  child:    { id: 'child',    name: { en: 'Apprentice Boy', ar: 'الطفل' }, color: '#38bdf8' },
};

export const IRON_VOICES: Record<string, RawVoiceEntry<IronSpeakerId>[]> = {
  '/stories/iron-petal/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/01-0.mp3', en: '/stories/iron-petal/audio/en/01-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/01-1.mp3', en: '/stories/iron-petal/audio/en/01-1.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/01-2.mp3', en: '/stories/iron-petal/audio/en/01-2.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/01-3.mp3', en: '/stories/iron-petal/audio/en/01-3.mp3' },
  ],
  '/stories/iron-petal/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/08-0.mp3', en: '/stories/iron-petal/audio/en/08-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/08-1.mp3', en: '/stories/iron-petal/audio/en/08-1.mp3' },
    { speaker: 'guard', ar: '/stories/iron-petal/audio/ar/08-2.mp3', en: '/stories/iron-petal/audio/en/08-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/08-3.mp3', en: '/stories/iron-petal/audio/en/08-3.mp3' },
    { speaker: 'guard', ar: '/stories/iron-petal/audio/ar/08-4.mp3', en: '/stories/iron-petal/audio/en/08-4.mp3' },
  ],
  '/stories/iron-petal/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/03-0.mp3', en: '/stories/iron-petal/audio/en/03-0.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/03-1.mp3', en: '/stories/iron-petal/audio/en/03-1.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/03-2.mp3', en: '/stories/iron-petal/audio/en/03-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/03-3.mp3', en: '/stories/iron-petal/audio/en/03-3.mp3' },
  ],
  '/stories/iron-petal/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/09-0.mp3', en: '/stories/iron-petal/audio/en/09-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/09-1.mp3', en: '/stories/iron-petal/audio/en/09-1.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/09-2.mp3', en: '/stories/iron-petal/audio/en/09-2.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/09-3.mp3', en: '/stories/iron-petal/audio/en/09-3.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/09-4.mp3', en: '/stories/iron-petal/audio/en/09-4.mp3' },
  ],
  '/stories/iron-petal/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/02-0.mp3', en: '/stories/iron-petal/audio/en/02-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/02-1.mp3', en: '/stories/iron-petal/audio/en/02-1.mp3' },
    { speaker: 'guard', ar: '/stories/iron-petal/audio/ar/02-2.mp3', en: '/stories/iron-petal/audio/en/02-2.mp3' },
  ],
  '/stories/iron-petal/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/10-0.mp3', en: '/stories/iron-petal/audio/en/10-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/10-1.mp3', en: '/stories/iron-petal/audio/en/10-1.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/10-2.mp3', en: '/stories/iron-petal/audio/en/10-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/10-3.mp3', en: '/stories/iron-petal/audio/en/10-3.mp3' },
    { speaker: 'guard', ar: '/stories/iron-petal/audio/ar/10-4.mp3', en: '/stories/iron-petal/audio/en/10-4.mp3' },
  ],
  '/stories/iron-petal/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/04-0.mp3', en: '/stories/iron-petal/audio/en/04-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/04-1.mp3', en: '/stories/iron-petal/audio/en/04-1.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/04-2.mp3', en: '/stories/iron-petal/audio/en/04-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/04-3.mp3', en: '/stories/iron-petal/audio/en/04-3.mp3' },
  ],
  '/stories/iron-petal/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/05-0.mp3', en: '/stories/iron-petal/audio/en/05-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/05-1.mp3', en: '/stories/iron-petal/audio/en/05-1.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/05-2.mp3', en: '/stories/iron-petal/audio/en/05-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/05-3.mp3', en: '/stories/iron-petal/audio/en/05-3.mp3' },
  ],
  '/stories/iron-petal/images/07.webp': [
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/07-0.mp3', en: '/stories/iron-petal/audio/en/07-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/07-1.mp3', en: '/stories/iron-petal/audio/en/07-1.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/07-2.mp3', en: '/stories/iron-petal/audio/en/07-2.mp3' },
  ],
  '/stories/iron-petal/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/11-0.mp3', en: '/stories/iron-petal/audio/en/11-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/11-1.mp3', en: '/stories/iron-petal/audio/en/11-1.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/11-2.mp3', en: '/stories/iron-petal/audio/en/11-2.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/11-3.mp3', en: '/stories/iron-petal/audio/en/11-3.mp3' },
    { speaker: 'guard', ar: '/stories/iron-petal/audio/ar/11-4.mp3', en: '/stories/iron-petal/audio/en/11-4.mp3' },
  ],
  '/stories/iron-petal/images/06.webp': [
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/06-0.mp3', en: '/stories/iron-petal/audio/en/06-0.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/06-1.mp3', en: '/stories/iron-petal/audio/en/06-1.mp3' },
    { speaker: 'guard', ar: '/stories/iron-petal/audio/ar/06-2.mp3', en: '/stories/iron-petal/audio/en/06-2.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/06-3.mp3', en: '/stories/iron-petal/audio/en/06-3.mp3' },
  ],
  '/stories/iron-petal/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/12-0.mp3', en: '/stories/iron-petal/audio/en/12-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/12-1.mp3', en: '/stories/iron-petal/audio/en/12-1.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/12-2.mp3', en: '/stories/iron-petal/audio/en/12-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/12-3.mp3', en: '/stories/iron-petal/audio/en/12-3.mp3' },
  ],
  '/stories/iron-petal/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/13-0.mp3', en: '/stories/iron-petal/audio/en/13-0.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/13-1.mp3', en: '/stories/iron-petal/audio/en/13-1.mp3' },
    { speaker: 'child', ar: '/stories/iron-petal/audio/ar/13-2.mp3', en: '/stories/iron-petal/audio/en/13-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/13-3.mp3', en: '/stories/iron-petal/audio/en/13-3.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/13-4.mp3', en: '/stories/iron-petal/audio/en/13-4.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/13-5.mp3', en: '/stories/iron-petal/audio/en/13-5.mp3' },
  ],
  '/stories/iron-petal/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/14-0.mp3', en: '/stories/iron-petal/audio/en/14-0.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/14-1.mp3', en: '/stories/iron-petal/audio/en/14-1.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/14-2.mp3', en: '/stories/iron-petal/audio/en/14-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/14-3.mp3', en: '/stories/iron-petal/audio/en/14-3.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/14-4.mp3', en: '/stories/iron-petal/audio/en/14-4.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/14-5.mp3', en: '/stories/iron-petal/audio/en/14-5.mp3' },
  ],
  '/stories/iron-petal/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/15-0.mp3', en: '/stories/iron-petal/audio/en/15-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/15-1.mp3', en: '/stories/iron-petal/audio/en/15-1.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/15-2.mp3', en: '/stories/iron-petal/audio/en/15-2.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/15-3.mp3', en: '/stories/iron-petal/audio/en/15-3.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/15-4.mp3', en: '/stories/iron-petal/audio/en/15-4.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/15-5.mp3', en: '/stories/iron-petal/audio/en/15-5.mp3' },
  ],
  '/stories/iron-petal/images/16.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/16-0.mp3', en: '/stories/iron-petal/audio/en/16-0.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/16-1.mp3', en: '/stories/iron-petal/audio/en/16-1.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/16-2.mp3', en: '/stories/iron-petal/audio/en/16-2.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/16-3.mp3', en: '/stories/iron-petal/audio/en/16-3.mp3' },
    { speaker: 'child', ar: '/stories/iron-petal/audio/ar/16-4.mp3', en: '/stories/iron-petal/audio/en/16-4.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/16-5.mp3', en: '/stories/iron-petal/audio/en/16-5.mp3' },
  ],
  '/stories/iron-petal/images/17.webp': [
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/17-0.mp3', en: '/stories/iron-petal/audio/en/17-0.mp3' },
    { speaker: 'gideon', ar: '/stories/iron-petal/audio/ar/17-1.mp3', en: '/stories/iron-petal/audio/en/17-1.mp3' },
    { speaker: 'child', ar: '/stories/iron-petal/audio/ar/17-2.mp3', en: '/stories/iron-petal/audio/en/17-2.mp3' },
    { speaker: 'lina', ar: '/stories/iron-petal/audio/ar/17-3.mp3', en: '/stories/iron-petal/audio/en/17-3.mp3' },
    { speaker: 'narrator', ar: '/stories/iron-petal/audio/ar/17-4.mp3', en: '/stories/iron-petal/audio/en/17-4.mp3' },
  ],
};
