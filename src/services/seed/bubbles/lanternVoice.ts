import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type LanternSpeakerId = 'narrator' | 'jiyeon' | 'seojun';

export const LANTERN_SPEAKER_PROFILES: Record<LanternSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#8b5cf6' },
  jiyeon:   { id: 'jiyeon',   name: { en: 'Jiyeon', ar: 'جيون' }, color: '#ec4899' },
  seojun:   { id: 'seojun',   name: { en: 'Seojun', ar: 'سيوجون' }, color: '#f59e0b' },
};

export const LANTERN_VOICES: Record<string, RawVoiceEntry<LanternSpeakerId>[]> = {
  '/stories/lantern-alley/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/01-0.mp3', en: '/stories/lantern-alley/audio/en/01-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/01-1.mp3', en: '/stories/lantern-alley/audio/en/01-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/01-2.mp3', en: '/stories/lantern-alley/audio/en/01-2.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/01-3.mp3', en: '/stories/lantern-alley/audio/en/01-3.mp3' },
  ],
  '/stories/lantern-alley/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/10-0.mp3', en: '/stories/lantern-alley/audio/en/10-0.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/10-1.mp3', en: '/stories/lantern-alley/audio/en/10-1.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/10-2.mp3', en: '/stories/lantern-alley/audio/en/10-2.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/10-3.mp3', en: '/stories/lantern-alley/audio/en/10-3.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/10-4.mp3', en: '/stories/lantern-alley/audio/en/10-4.mp3' },
  ],
  '/stories/lantern-alley/images/07.webp': [
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/07-0.mp3', en: '/stories/lantern-alley/audio/en/07-0.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/07-1.mp3', en: '/stories/lantern-alley/audio/en/07-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/07-2.mp3', en: '/stories/lantern-alley/audio/en/07-2.mp3' },
  ],
  '/stories/lantern-alley/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/02-0.mp3', en: '/stories/lantern-alley/audio/en/02-0.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/02-1.mp3', en: '/stories/lantern-alley/audio/en/02-1.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/02-2.mp3', en: '/stories/lantern-alley/audio/en/02-2.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/02-3.mp3', en: '/stories/lantern-alley/audio/en/02-3.mp3' },
  ],
  '/stories/lantern-alley/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/11-0.mp3', en: '/stories/lantern-alley/audio/en/11-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/11-1.mp3', en: '/stories/lantern-alley/audio/en/11-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/11-2.mp3', en: '/stories/lantern-alley/audio/en/11-2.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/11-3.mp3', en: '/stories/lantern-alley/audio/en/11-3.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/11-4.mp3', en: '/stories/lantern-alley/audio/en/11-4.mp3' },
  ],
  '/stories/lantern-alley/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/04-0.mp3', en: '/stories/lantern-alley/audio/en/04-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/04-1.mp3', en: '/stories/lantern-alley/audio/en/04-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/04-2.mp3', en: '/stories/lantern-alley/audio/en/04-2.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/04-3.mp3', en: '/stories/lantern-alley/audio/en/04-3.mp3' },
  ],
  '/stories/lantern-alley/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/08-0.mp3', en: '/stories/lantern-alley/audio/en/08-0.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/08-1.mp3', en: '/stories/lantern-alley/audio/en/08-1.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/08-2.mp3', en: '/stories/lantern-alley/audio/en/08-2.mp3' },
  ],
  '/stories/lantern-alley/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/12-0.mp3', en: '/stories/lantern-alley/audio/en/12-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/12-1.mp3', en: '/stories/lantern-alley/audio/en/12-1.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/12-2.mp3', en: '/stories/lantern-alley/audio/en/12-2.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/12-3.mp3', en: '/stories/lantern-alley/audio/en/12-3.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/12-4.mp3', en: '/stories/lantern-alley/audio/en/12-4.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/12-5.mp3', en: '/stories/lantern-alley/audio/en/12-5.mp3' },
  ],
  '/stories/lantern-alley/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/03-0.mp3', en: '/stories/lantern-alley/audio/en/03-0.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/03-1.mp3', en: '/stories/lantern-alley/audio/en/03-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/03-2.mp3', en: '/stories/lantern-alley/audio/en/03-2.mp3' },
  ],
  '/stories/lantern-alley/images/06.webp': [
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/06-0.mp3', en: '/stories/lantern-alley/audio/en/06-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/06-1.mp3', en: '/stories/lantern-alley/audio/en/06-1.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/06-2.mp3', en: '/stories/lantern-alley/audio/en/06-2.mp3' },
  ],
  '/stories/lantern-alley/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/13-0.mp3', en: '/stories/lantern-alley/audio/en/13-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/13-1.mp3', en: '/stories/lantern-alley/audio/en/13-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/13-2.mp3', en: '/stories/lantern-alley/audio/en/13-2.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/13-3.mp3', en: '/stories/lantern-alley/audio/en/13-3.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/13-4.mp3', en: '/stories/lantern-alley/audio/en/13-4.mp3' },
  ],
  '/stories/lantern-alley/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/05-0.mp3', en: '/stories/lantern-alley/audio/en/05-0.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/05-1.mp3', en: '/stories/lantern-alley/audio/en/05-1.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/05-2.mp3', en: '/stories/lantern-alley/audio/en/05-2.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/05-3.mp3', en: '/stories/lantern-alley/audio/en/05-3.mp3' },
  ],
  '/stories/lantern-alley/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/09-0.mp3', en: '/stories/lantern-alley/audio/en/09-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/09-1.mp3', en: '/stories/lantern-alley/audio/en/09-1.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/09-2.mp3', en: '/stories/lantern-alley/audio/en/09-2.mp3' },
  ],
  '/stories/lantern-alley/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/14-0.mp3', en: '/stories/lantern-alley/audio/en/14-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/14-1.mp3', en: '/stories/lantern-alley/audio/en/14-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/14-2.mp3', en: '/stories/lantern-alley/audio/en/14-2.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/14-3.mp3', en: '/stories/lantern-alley/audio/en/14-3.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/14-4.mp3', en: '/stories/lantern-alley/audio/en/14-4.mp3' },
  ],
  '/stories/lantern-alley/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/15-0.mp3', en: '/stories/lantern-alley/audio/en/15-0.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/15-1.mp3', en: '/stories/lantern-alley/audio/en/15-1.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/15-2.mp3', en: '/stories/lantern-alley/audio/en/15-2.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/15-3.mp3', en: '/stories/lantern-alley/audio/en/15-3.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/15-4.mp3', en: '/stories/lantern-alley/audio/en/15-4.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/15-5.mp3', en: '/stories/lantern-alley/audio/en/15-5.mp3' },
  ],
  '/stories/lantern-alley/images/16.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/16-0.mp3', en: '/stories/lantern-alley/audio/en/16-0.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/16-1.mp3', en: '/stories/lantern-alley/audio/en/16-1.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/16-2.mp3', en: '/stories/lantern-alley/audio/en/16-2.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/16-3.mp3', en: '/stories/lantern-alley/audio/en/16-3.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/16-4.mp3', en: '/stories/lantern-alley/audio/en/16-4.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/16-5.mp3', en: '/stories/lantern-alley/audio/en/16-5.mp3' },
  ],
  '/stories/lantern-alley/images/17.webp': [
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/17-0.mp3', en: '/stories/lantern-alley/audio/en/17-0.mp3' },
    { speaker: 'jiyeon', ar: '/stories/lantern-alley/audio/ar/17-1.mp3', en: '/stories/lantern-alley/audio/en/17-1.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/17-2.mp3', en: '/stories/lantern-alley/audio/en/17-2.mp3' },
    { speaker: 'seojun', ar: '/stories/lantern-alley/audio/ar/17-3.mp3', en: '/stories/lantern-alley/audio/en/17-3.mp3' },
    { speaker: 'narrator', ar: '/stories/lantern-alley/audio/ar/17-4.mp3', en: '/stories/lantern-alley/audio/en/17-4.mp3' },
  ],
};
