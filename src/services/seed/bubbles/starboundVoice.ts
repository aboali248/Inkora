import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type StarboundSpeakerId =
  | 'narrator'
  | 'haru'
  | 'hana'
  | 'master'
  | 'grandma'
  | 'violinist'
  | 'guest';

export const STARBOUND_SPEAKER_PROFILES: Record<StarboundSpeakerId, SpeakerProfile> = {
  narrator:  { id: 'narrator',  name: { en: 'Narrator', ar: 'الراوي' }, color: '#8b5cf6' },
  haru:      { id: 'haru',      name: { en: 'Haru', ar: 'هارو' }, color: '#38bdf8' },
  hana:      { id: 'hana',      name: { en: 'Hana', ar: 'هانا' }, color: '#f472b6' },
  master:    { id: 'master',    name: { en: 'Tea Master', ar: 'المعلّم' }, color: '#f59e0b' },
  grandma:   { id: 'grandma',   name: { en: 'Grandma', ar: 'الجدّة' }, color: '#a78bfa' },
  violinist: { id: 'violinist', name: { en: 'Violinist', ar: 'عازفة الكمان' }, color: '#34d399' },
  guest:     { id: 'guest',     name: { en: 'Guest', ar: 'ضيفة المقهى' }, color: '#fb923c' },
};

export const STARBOUND_VOICES: Record<string, RawVoiceEntry<StarboundSpeakerId>[]> = {
  '/stories/starbound-teahouse/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/01-0.mp3', en: '/stories/starbound-teahouse/audio/en/01-0.mp3' },
    { speaker: 'master', ar: '/stories/starbound-teahouse/audio/ar/01-1.mp3', en: '/stories/starbound-teahouse/audio/en/01-1.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/01-2.mp3', en: '/stories/starbound-teahouse/audio/en/01-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/01-3.mp3', en: '/stories/starbound-teahouse/audio/en/01-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/07.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/07-0.mp3', en: '/stories/starbound-teahouse/audio/en/07-0.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/07-1.mp3', en: '/stories/starbound-teahouse/audio/en/07-1.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/07-2.mp3', en: '/stories/starbound-teahouse/audio/en/07-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/07-3.mp3', en: '/stories/starbound-teahouse/audio/en/07-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/02-0.mp3', en: '/stories/starbound-teahouse/audio/en/02-0.mp3' },
    { speaker: 'guest', ar: '/stories/starbound-teahouse/audio/ar/02-1.mp3', en: '/stories/starbound-teahouse/audio/en/02-1.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/02-2.mp3', en: '/stories/starbound-teahouse/audio/en/02-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/02-3.mp3', en: '/stories/starbound-teahouse/audio/en/02-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/03-0.mp3', en: '/stories/starbound-teahouse/audio/en/03-0.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/03-1.mp3', en: '/stories/starbound-teahouse/audio/en/03-1.mp3' },
  ],
  '/stories/starbound-teahouse/images/08.webp': [
    { speaker: 'master', ar: '/stories/starbound-teahouse/audio/ar/08-0.mp3', en: '/stories/starbound-teahouse/audio/en/08-0.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/08-1.mp3', en: '/stories/starbound-teahouse/audio/en/08-1.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/08-2.mp3', en: '/stories/starbound-teahouse/audio/en/08-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/08-3.mp3', en: '/stories/starbound-teahouse/audio/en/08-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/04-0.mp3', en: '/stories/starbound-teahouse/audio/en/04-0.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/04-1.mp3', en: '/stories/starbound-teahouse/audio/en/04-1.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/04-2.mp3', en: '/stories/starbound-teahouse/audio/en/04-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/04-3.mp3', en: '/stories/starbound-teahouse/audio/en/04-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/09-0.mp3', en: '/stories/starbound-teahouse/audio/en/09-0.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/09-1.mp3', en: '/stories/starbound-teahouse/audio/en/09-1.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/09-2.mp3', en: '/stories/starbound-teahouse/audio/en/09-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/09-3.mp3', en: '/stories/starbound-teahouse/audio/en/09-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/10-0.mp3', en: '/stories/starbound-teahouse/audio/en/10-0.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/10-1.mp3', en: '/stories/starbound-teahouse/audio/en/10-1.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/10-2.mp3', en: '/stories/starbound-teahouse/audio/en/10-2.mp3' },
    { speaker: 'master', ar: '/stories/starbound-teahouse/audio/ar/10-3.mp3', en: '/stories/starbound-teahouse/audio/en/10-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/05-0.mp3', en: '/stories/starbound-teahouse/audio/en/05-0.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/05-1.mp3', en: '/stories/starbound-teahouse/audio/en/05-1.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/05-2.mp3', en: '/stories/starbound-teahouse/audio/en/05-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/05-3.mp3', en: '/stories/starbound-teahouse/audio/en/05-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/11-0.mp3', en: '/stories/starbound-teahouse/audio/en/11-0.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/11-1.mp3', en: '/stories/starbound-teahouse/audio/en/11-1.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/11-2.mp3', en: '/stories/starbound-teahouse/audio/en/11-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/11-3.mp3', en: '/stories/starbound-teahouse/audio/en/11-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/06.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/06-0.mp3', en: '/stories/starbound-teahouse/audio/en/06-0.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/06-1.mp3', en: '/stories/starbound-teahouse/audio/en/06-1.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/06-2.mp3', en: '/stories/starbound-teahouse/audio/en/06-2.mp3' },
  ],
  '/stories/starbound-teahouse/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/12-0.mp3', en: '/stories/starbound-teahouse/audio/en/12-0.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/12-1.mp3', en: '/stories/starbound-teahouse/audio/en/12-1.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/12-2.mp3', en: '/stories/starbound-teahouse/audio/en/12-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/12-3.mp3', en: '/stories/starbound-teahouse/audio/en/12-3.mp3' },
  ],
  '/stories/starbound-teahouse/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/13-0.mp3', en: '/stories/starbound-teahouse/audio/en/13-0.mp3' },
    { speaker: 'grandma', ar: '/stories/starbound-teahouse/audio/ar/13-1.mp3', en: '/stories/starbound-teahouse/audio/en/13-1.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/13-2.mp3', en: '/stories/starbound-teahouse/audio/en/13-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/13-3.mp3', en: '/stories/starbound-teahouse/audio/en/13-3.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/13-4.mp3', en: '/stories/starbound-teahouse/audio/en/13-4.mp3' },
    { speaker: 'violinist', ar: '/stories/starbound-teahouse/audio/ar/13-5.mp3', en: '/stories/starbound-teahouse/audio/en/13-5.mp3' },
  ],
  '/stories/starbound-teahouse/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/14-0.mp3', en: '/stories/starbound-teahouse/audio/en/14-0.mp3' },
    { speaker: 'violinist', ar: '/stories/starbound-teahouse/audio/ar/14-1.mp3', en: '/stories/starbound-teahouse/audio/en/14-1.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/14-2.mp3', en: '/stories/starbound-teahouse/audio/en/14-2.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/14-3.mp3', en: '/stories/starbound-teahouse/audio/en/14-3.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/14-4.mp3', en: '/stories/starbound-teahouse/audio/en/14-4.mp3' },
    { speaker: 'violinist', ar: '/stories/starbound-teahouse/audio/ar/14-5.mp3', en: '/stories/starbound-teahouse/audio/en/14-5.mp3' },
  ],
  '/stories/starbound-teahouse/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/15-0.mp3', en: '/stories/starbound-teahouse/audio/en/15-0.mp3' },
    { speaker: 'hana', ar: '/stories/starbound-teahouse/audio/ar/15-1.mp3', en: '/stories/starbound-teahouse/audio/en/15-1.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/15-2.mp3', en: '/stories/starbound-teahouse/audio/en/15-2.mp3' },
    { speaker: 'grandma', ar: '/stories/starbound-teahouse/audio/ar/15-3.mp3', en: '/stories/starbound-teahouse/audio/en/15-3.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/15-4.mp3', en: '/stories/starbound-teahouse/audio/en/15-4.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/15-5.mp3', en: '/stories/starbound-teahouse/audio/en/15-5.mp3' },
  ],
  '/stories/starbound-teahouse/images/16.webp': [
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/16-0.mp3', en: '/stories/starbound-teahouse/audio/en/16-0.mp3' },
    { speaker: 'violinist', ar: '/stories/starbound-teahouse/audio/ar/16-1.mp3', en: '/stories/starbound-teahouse/audio/en/16-1.mp3' },
    { speaker: 'haru', ar: '/stories/starbound-teahouse/audio/ar/16-2.mp3', en: '/stories/starbound-teahouse/audio/en/16-2.mp3' },
    { speaker: 'grandma', ar: '/stories/starbound-teahouse/audio/ar/16-3.mp3', en: '/stories/starbound-teahouse/audio/en/16-3.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/16-4.mp3', en: '/stories/starbound-teahouse/audio/en/16-4.mp3' },
    { speaker: 'narrator', ar: '/stories/starbound-teahouse/audio/ar/16-5.mp3', en: '/stories/starbound-teahouse/audio/en/16-5.mp3' },
  ],
};
