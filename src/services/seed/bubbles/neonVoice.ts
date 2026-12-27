import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type NeonSpeakerId =
  | 'narrator'
  | 'sora'
  | 'minho'
  | 'broker'
  | 'hunter'
  | 'mother'
  | 'child';

export const NEON_SPEAKER_PROFILES: Record<NeonSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#8b5cf6' },
  sora:     { id: 'sora',     name: { en: 'Sora', ar: 'سورا' }, color: '#ec4899' },
  minho:    { id: 'minho',    name: { en: 'Minho', ar: 'مينهو' }, color: '#06b6d4' },
  broker:   { id: 'broker',   name: { en: 'Broker', ar: 'تاجر السوق' }, color: '#f59e0b' },
  hunter:   { id: 'hunter',   name: { en: 'Mnemos Hunter', ar: 'صيّاد نيموس' }, color: '#ef4444' },
  mother:   { id: 'mother',   name: { en: 'District Mother', ar: 'أمّ من الحي' }, color: '#a855f7' },
  child:    { id: 'child',    name: { en: 'Child', ar: 'الطفل' }, color: '#10b981' },
};

export const NEON_VOICES: Record<string, RawVoiceEntry<NeonSpeakerId>[]> = {
  '/stories/neon-requiem/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/01-0.mp3', en: '/stories/neon-requiem/audio/en/01-0.mp3' },
    { speaker: 'broker', ar: '/stories/neon-requiem/audio/ar/01-1.mp3', en: '/stories/neon-requiem/audio/en/01-1.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/01-2.mp3', en: '/stories/neon-requiem/audio/en/01-2.mp3' },
  ],
  '/stories/neon-requiem/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/04-0.mp3', en: '/stories/neon-requiem/audio/en/04-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/04-1.mp3', en: '/stories/neon-requiem/audio/en/04-1.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/04-2.mp3', en: '/stories/neon-requiem/audio/en/04-2.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/04-3.mp3', en: '/stories/neon-requiem/audio/en/04-3.mp3' },
  ],
  '/stories/neon-requiem/images/07.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/07-0.mp3', en: '/stories/neon-requiem/audio/en/07-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/07-1.mp3', en: '/stories/neon-requiem/audio/en/07-1.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/07-2.mp3', en: '/stories/neon-requiem/audio/en/07-2.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/07-3.mp3', en: '/stories/neon-requiem/audio/en/07-3.mp3' },
  ],
  '/stories/neon-requiem/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/02-0.mp3', en: '/stories/neon-requiem/audio/en/02-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/02-1.mp3', en: '/stories/neon-requiem/audio/en/02-1.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/02-2.mp3', en: '/stories/neon-requiem/audio/en/02-2.mp3' },
  ],
  '/stories/neon-requiem/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/08-0.mp3', en: '/stories/neon-requiem/audio/en/08-0.mp3' },
    { speaker: 'hunter', ar: '/stories/neon-requiem/audio/ar/08-1.mp3', en: '/stories/neon-requiem/audio/en/08-1.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/08-2.mp3', en: '/stories/neon-requiem/audio/en/08-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/08-3.mp3', en: '/stories/neon-requiem/audio/en/08-3.mp3' },
  ],
  '/stories/neon-requiem/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/03-0.mp3', en: '/stories/neon-requiem/audio/en/03-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/03-1.mp3', en: '/stories/neon-requiem/audio/en/03-1.mp3' },
    { speaker: 'broker', ar: '/stories/neon-requiem/audio/ar/03-2.mp3', en: '/stories/neon-requiem/audio/en/03-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/03-3.mp3', en: '/stories/neon-requiem/audio/en/03-3.mp3' },
  ],
  '/stories/neon-requiem/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/09-0.mp3', en: '/stories/neon-requiem/audio/en/09-0.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/09-1.mp3', en: '/stories/neon-requiem/audio/en/09-1.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/09-2.mp3', en: '/stories/neon-requiem/audio/en/09-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/09-3.mp3', en: '/stories/neon-requiem/audio/en/09-3.mp3' },
  ],
  '/stories/neon-requiem/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/10-0.mp3', en: '/stories/neon-requiem/audio/en/10-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/10-1.mp3', en: '/stories/neon-requiem/audio/en/10-1.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/10-2.mp3', en: '/stories/neon-requiem/audio/en/10-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/10-3.mp3', en: '/stories/neon-requiem/audio/en/10-3.mp3' },
  ],
  '/stories/neon-requiem/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/05-0.mp3', en: '/stories/neon-requiem/audio/en/05-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/05-1.mp3', en: '/stories/neon-requiem/audio/en/05-1.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/05-2.mp3', en: '/stories/neon-requiem/audio/en/05-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/05-3.mp3', en: '/stories/neon-requiem/audio/en/05-3.mp3' },
  ],
  '/stories/neon-requiem/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/11-0.mp3', en: '/stories/neon-requiem/audio/en/11-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/11-1.mp3', en: '/stories/neon-requiem/audio/en/11-1.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/11-2.mp3', en: '/stories/neon-requiem/audio/en/11-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/11-3.mp3', en: '/stories/neon-requiem/audio/en/11-3.mp3' },
  ],
  '/stories/neon-requiem/images/06.webp': [
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/06-0.mp3', en: '/stories/neon-requiem/audio/en/06-0.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/06-1.mp3', en: '/stories/neon-requiem/audio/en/06-1.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/06-2.mp3', en: '/stories/neon-requiem/audio/en/06-2.mp3' },
  ],
  '/stories/neon-requiem/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/12-0.mp3', en: '/stories/neon-requiem/audio/en/12-0.mp3' },
    { speaker: 'mother', ar: '/stories/neon-requiem/audio/ar/12-1.mp3', en: '/stories/neon-requiem/audio/en/12-1.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/12-2.mp3', en: '/stories/neon-requiem/audio/en/12-2.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/12-3.mp3', en: '/stories/neon-requiem/audio/en/12-3.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/12-4.mp3', en: '/stories/neon-requiem/audio/en/12-4.mp3' },
  ],
  '/stories/neon-requiem/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/13-0.mp3', en: '/stories/neon-requiem/audio/en/13-0.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/13-1.mp3', en: '/stories/neon-requiem/audio/en/13-1.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/13-2.mp3', en: '/stories/neon-requiem/audio/en/13-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/13-3.mp3', en: '/stories/neon-requiem/audio/en/13-3.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/13-4.mp3', en: '/stories/neon-requiem/audio/en/13-4.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/13-5.mp3', en: '/stories/neon-requiem/audio/en/13-5.mp3' },
  ],
  '/stories/neon-requiem/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/14-0.mp3', en: '/stories/neon-requiem/audio/en/14-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/14-1.mp3', en: '/stories/neon-requiem/audio/en/14-1.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/14-2.mp3', en: '/stories/neon-requiem/audio/en/14-2.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/14-3.mp3', en: '/stories/neon-requiem/audio/en/14-3.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/14-4.mp3', en: '/stories/neon-requiem/audio/en/14-4.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/14-5.mp3', en: '/stories/neon-requiem/audio/en/14-5.mp3' },
  ],
  '/stories/neon-requiem/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/15-0.mp3', en: '/stories/neon-requiem/audio/en/15-0.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/15-1.mp3', en: '/stories/neon-requiem/audio/en/15-1.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/15-2.mp3', en: '/stories/neon-requiem/audio/en/15-2.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/15-3.mp3', en: '/stories/neon-requiem/audio/en/15-3.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/15-4.mp3', en: '/stories/neon-requiem/audio/en/15-4.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/15-5.mp3', en: '/stories/neon-requiem/audio/en/15-5.mp3' },
  ],
  '/stories/neon-requiem/images/16.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/16-0.mp3', en: '/stories/neon-requiem/audio/en/16-0.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/16-1.mp3', en: '/stories/neon-requiem/audio/en/16-1.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/16-2.mp3', en: '/stories/neon-requiem/audio/en/16-2.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/16-3.mp3', en: '/stories/neon-requiem/audio/en/16-3.mp3' },
    { speaker: 'child', ar: '/stories/neon-requiem/audio/ar/16-4.mp3', en: '/stories/neon-requiem/audio/en/16-4.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/16-5.mp3', en: '/stories/neon-requiem/audio/en/16-5.mp3' },
  ],
  '/stories/neon-requiem/images/17.webp': [
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/17-0.mp3', en: '/stories/neon-requiem/audio/en/17-0.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/17-1.mp3', en: '/stories/neon-requiem/audio/en/17-1.mp3' },
    { speaker: 'sora', ar: '/stories/neon-requiem/audio/ar/17-2.mp3', en: '/stories/neon-requiem/audio/en/17-2.mp3' },
    { speaker: 'minho', ar: '/stories/neon-requiem/audio/ar/17-3.mp3', en: '/stories/neon-requiem/audio/en/17-3.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/17-4.mp3', en: '/stories/neon-requiem/audio/en/17-4.mp3' },
    { speaker: 'narrator', ar: '/stories/neon-requiem/audio/ar/17-5.mp3', en: '/stories/neon-requiem/audio/en/17-5.mp3' },
  ],
};
