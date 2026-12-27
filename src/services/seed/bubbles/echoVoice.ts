import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type EchoSpeakerId =
  | 'narrator'
  | 'rei'
  | 'kenji'
  | 'pilot'
  | 'crowd'
  | 'child';

export const ECHO_SPEAKER_PROFILES: Record<EchoSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#8b5cf6' },
  rei:      { id: 'rei',      name: { en: 'Pilot Rei', ar: 'الطيارة راي' }, color: '#38bdf8' },
  kenji:    { id: 'kenji',    name: { en: 'Cmdr. Kenji', ar: 'القائد كينجي' }, color: '#f59e0b' },
  pilot:    { id: 'pilot',    name: { en: 'Test Pilot', ar: 'طيار الاختبار' }, color: '#64748b' },
  crowd:    { id: 'crowd',    name: { en: 'Rescued Families', ar: 'الأهالي الناجون' }, color: '#10b981' },
  child:    { id: 'child',    name: { en: 'Little Boy', ar: 'الطفل' }, color: '#f472b6' },
};

export const ECHO_VOICES: Record<string, RawVoiceEntry<EchoSpeakerId>[]> = {
  '/stories/echo-protocol/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/01-0.mp3', en: '/stories/echo-protocol/audio/en/01-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/01-1.mp3', en: '/stories/echo-protocol/audio/en/01-1.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/01-2.mp3', en: '/stories/echo-protocol/audio/en/01-2.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/01-3.mp3', en: '/stories/echo-protocol/audio/en/01-3.mp3' },
  ],
  '/stories/echo-protocol/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/02-0.mp3', en: '/stories/echo-protocol/audio/en/02-0.mp3' },
    { speaker: 'pilot', ar: '/stories/echo-protocol/audio/ar/02-1.mp3', en: '/stories/echo-protocol/audio/en/02-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/02-2.mp3', en: '/stories/echo-protocol/audio/en/02-2.mp3' },
  ],
  '/stories/echo-protocol/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/03-0.mp3', en: '/stories/echo-protocol/audio/en/03-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/03-1.mp3', en: '/stories/echo-protocol/audio/en/03-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/03-2.mp3', en: '/stories/echo-protocol/audio/en/03-2.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/03-3.mp3', en: '/stories/echo-protocol/audio/en/03-3.mp3' },
  ],
  '/stories/echo-protocol/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/04-0.mp3', en: '/stories/echo-protocol/audio/en/04-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/04-1.mp3', en: '/stories/echo-protocol/audio/en/04-1.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/04-2.mp3', en: '/stories/echo-protocol/audio/en/04-2.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/04-3.mp3', en: '/stories/echo-protocol/audio/en/04-3.mp3' },
  ],
  '/stories/echo-protocol/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/05-0.mp3', en: '/stories/echo-protocol/audio/en/05-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/05-1.mp3', en: '/stories/echo-protocol/audio/en/05-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/05-2.mp3', en: '/stories/echo-protocol/audio/en/05-2.mp3' },
  ],
  '/stories/echo-protocol/images/06.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/06-0.mp3', en: '/stories/echo-protocol/audio/en/06-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/06-1.mp3', en: '/stories/echo-protocol/audio/en/06-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/06-2.mp3', en: '/stories/echo-protocol/audio/en/06-2.mp3' },
  ],
  '/stories/echo-protocol/images/07.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/07-0.mp3', en: '/stories/echo-protocol/audio/en/07-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/07-1.mp3', en: '/stories/echo-protocol/audio/en/07-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/07-2.mp3', en: '/stories/echo-protocol/audio/en/07-2.mp3' },
  ],
  '/stories/echo-protocol/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/08-0.mp3', en: '/stories/echo-protocol/audio/en/08-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/08-1.mp3', en: '/stories/echo-protocol/audio/en/08-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/08-2.mp3', en: '/stories/echo-protocol/audio/en/08-2.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/08-3.mp3', en: '/stories/echo-protocol/audio/en/08-3.mp3' },
  ],
  '/stories/echo-protocol/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/09-0.mp3', en: '/stories/echo-protocol/audio/en/09-0.mp3' },
    { speaker: 'kenji', ar: '/stories/echo-protocol/audio/ar/09-1.mp3', en: '/stories/echo-protocol/audio/en/09-1.mp3' },
    { speaker: 'kenji', ar: '/stories/echo-protocol/audio/ar/09-2.mp3', en: '/stories/echo-protocol/audio/en/09-2.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/09-3.mp3', en: '/stories/echo-protocol/audio/en/09-3.mp3' },
  ],
  '/stories/echo-protocol/images/10.webp': [
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/10-0.mp3', en: '/stories/echo-protocol/audio/en/10-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/10-1.mp3', en: '/stories/echo-protocol/audio/en/10-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/10-2.mp3', en: '/stories/echo-protocol/audio/en/10-2.mp3' },
  ],
  '/stories/echo-protocol/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/11-0.mp3', en: '/stories/echo-protocol/audio/en/11-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/11-1.mp3', en: '/stories/echo-protocol/audio/en/11-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/11-2.mp3', en: '/stories/echo-protocol/audio/en/11-2.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/11-3.mp3', en: '/stories/echo-protocol/audio/en/11-3.mp3' },
  ],
  '/stories/echo-protocol/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/12-0.mp3', en: '/stories/echo-protocol/audio/en/12-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/12-1.mp3', en: '/stories/echo-protocol/audio/en/12-1.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/12-2.mp3', en: '/stories/echo-protocol/audio/en/12-2.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/12-3.mp3', en: '/stories/echo-protocol/audio/en/12-3.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/12-4.mp3', en: '/stories/echo-protocol/audio/en/12-4.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/12-5.mp3', en: '/stories/echo-protocol/audio/en/12-5.mp3' },
  ],
  '/stories/echo-protocol/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/13-0.mp3', en: '/stories/echo-protocol/audio/en/13-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/13-1.mp3', en: '/stories/echo-protocol/audio/en/13-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/13-2.mp3', en: '/stories/echo-protocol/audio/en/13-2.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/13-3.mp3', en: '/stories/echo-protocol/audio/en/13-3.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/13-4.mp3', en: '/stories/echo-protocol/audio/en/13-4.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/13-5.mp3', en: '/stories/echo-protocol/audio/en/13-5.mp3' },
  ],
  '/stories/echo-protocol/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/14-0.mp3', en: '/stories/echo-protocol/audio/en/14-0.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/14-1.mp3', en: '/stories/echo-protocol/audio/en/14-1.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/14-2.mp3', en: '/stories/echo-protocol/audio/en/14-2.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/14-3.mp3', en: '/stories/echo-protocol/audio/en/14-3.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/14-4.mp3', en: '/stories/echo-protocol/audio/en/14-4.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/14-5.mp3', en: '/stories/echo-protocol/audio/en/14-5.mp3' },
  ],
  '/stories/echo-protocol/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/15-0.mp3', en: '/stories/echo-protocol/audio/en/15-0.mp3' },
    { speaker: 'crowd', ar: '/stories/echo-protocol/audio/ar/15-1.mp3', en: '/stories/echo-protocol/audio/en/15-1.mp3' },
    { speaker: 'child', ar: '/stories/echo-protocol/audio/ar/15-2.mp3', en: '/stories/echo-protocol/audio/en/15-2.mp3' },
    { speaker: 'rei', ar: '/stories/echo-protocol/audio/ar/15-3.mp3', en: '/stories/echo-protocol/audio/en/15-3.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/15-4.mp3', en: '/stories/echo-protocol/audio/en/15-4.mp3' },
    { speaker: 'narrator', ar: '/stories/echo-protocol/audio/ar/15-5.mp3', en: '/stories/echo-protocol/audio/en/15-5.mp3' },
  ],
};
