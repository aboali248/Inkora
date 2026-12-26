import type { Localized } from '@/types/common';

export type OnePieceSpeakerId = 'narrator' | 'luffy' | 'nami' | 'zoro' | 'chopper' | 'orin' | 'kurogane';

export interface SpeakerProfile {
  id: OnePieceSpeakerId;
  name: Localized;
  color: string;
}

export interface BubbleVoiceMeta {
  speaker: SpeakerProfile;
  audio: { ar: string; en: string };
}

export const ONE_PIECE_SPEAKER_PROFILES: Record<OnePieceSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#8B5CF6' },
  luffy: { id: 'luffy', name: { en: 'Luffy', ar: 'لوفي' }, color: '#EF4444' },
  nami: { id: 'nami', name: { en: 'Nami', ar: 'نامي' }, color: '#F97316' },
  zoro: { id: 'zoro', name: { en: 'Zoro', ar: 'زورو' }, color: '#10B981' },
  chopper: { id: 'chopper', name: { en: 'Chopper', ar: 'تشوبر' }, color: '#EC4899' },
  orin: { id: 'orin', name: { en: 'Keeper Orin', ar: 'الحارس أورين' }, color: '#D97706' },
  kurogane: { id: 'kurogane', name: { en: 'Capt. Kurogane', ar: 'القبطان كوروغاني' }, color: '#6366F1' },
};

interface RawEntry {
  speaker: OnePieceSpeakerId;
  ar: string;
  en: string;
}

export const ONE_PIECE_VOICES: Record<string, RawEntry[]> = {
  '/stories/one-piece-golden-compass/images/01.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/01-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/01-0.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/01-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/01-1.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/01-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/01-2.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/01-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/01-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/10.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/10-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/10-0.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/10-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/10-1.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/10-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/10-2.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/10-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/10-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/02.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/02-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/02-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/02-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/02-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/02-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/02-2.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/02-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/02-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/11.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/11-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/11-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/11-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/11-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/11-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/11-2.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/11-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/11-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/03.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/03-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/03-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/03-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/03-1.mp3' },
    { speaker: 'orin', ar: '/stories/one-piece-golden-compass/audio/ar/03-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/03-2.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/03-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/03-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/12.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/12-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/12-0.mp3' },
    { speaker: 'orin', ar: '/stories/one-piece-golden-compass/audio/ar/12-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/12-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/12-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/12-2.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/12-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/12-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/13.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/13-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/13-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/13-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/13-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/13-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/13-2.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/13-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/13-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/04.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/04-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/04-0.mp3' },
    { speaker: 'kurogane', ar: '/stories/one-piece-golden-compass/audio/ar/04-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/04-1.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/04-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/04-2.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/04-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/04-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/05.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/05-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/05-0.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/05-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/05-1.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/05-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/05-2.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/05-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/05-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/14.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/14-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/14-0.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/14-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/14-1.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/14-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/14-2.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/14-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/14-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/15.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/15-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/15-0.mp3' },
    { speaker: 'kurogane', ar: '/stories/one-piece-golden-compass/audio/ar/15-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/15-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/15-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/15-2.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/15-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/15-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/16.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/16-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/16-0.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/16-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/16-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/16-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/16-2.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/16-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/16-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/06.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/06-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/06-0.mp3' },
    { speaker: 'kurogane', ar: '/stories/one-piece-golden-compass/audio/ar/06-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/06-1.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/06-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/06-2.mp3' },
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/06-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/06-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/17.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/17-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/17-0.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/17-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/17-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/17-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/17-2.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/17-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/17-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/07.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/07-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/07-0.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/07-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/07-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/07-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/07-2.mp3' },
    { speaker: 'orin', ar: '/stories/one-piece-golden-compass/audio/ar/07-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/07-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/18.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/18-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/18-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/18-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/18-1.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/18-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/18-2.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/18-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/18-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/08.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/08-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/08-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/08-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/08-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/08-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/08-2.mp3' },
    { speaker: 'zoro', ar: '/stories/one-piece-golden-compass/audio/ar/08-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/08-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/19.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/19-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/19-0.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/19-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/19-1.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/19-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/19-2.mp3' },
    { speaker: 'orin', ar: '/stories/one-piece-golden-compass/audio/ar/19-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/19-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/20.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/20-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/20-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/20-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/20-1.mp3' },
    { speaker: 'chopper', ar: '/stories/one-piece-golden-compass/audio/ar/20-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/20-2.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/20-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/20-3.mp3' },
  ],
  '/stories/one-piece-golden-compass/images/09.webp': [
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/09-0.mp3', en: '/stories/one-piece-golden-compass/audio/en/09-0.mp3' },
    { speaker: 'luffy', ar: '/stories/one-piece-golden-compass/audio/ar/09-1.mp3', en: '/stories/one-piece-golden-compass/audio/en/09-1.mp3' },
    { speaker: 'nami', ar: '/stories/one-piece-golden-compass/audio/ar/09-2.mp3', en: '/stories/one-piece-golden-compass/audio/en/09-2.mp3' },
    { speaker: 'narrator', ar: '/stories/one-piece-golden-compass/audio/ar/09-3.mp3', en: '/stories/one-piece-golden-compass/audio/en/09-3.mp3' },
  ],
};

export function getBubbleVoice(pageSrc: string, bubbleIdx: number): BubbleVoiceMeta | null {
  const entry = ONE_PIECE_VOICES[pageSrc]?.[bubbleIdx];
  if (!entry) return null;
  return {
    speaker: ONE_PIECE_SPEAKER_PROFILES[entry.speaker],
    audio: { ar: entry.ar, en: entry.en },
  };
}

export function hasPageVoice(pageSrc: string): boolean {
  return Boolean(ONE_PIECE_VOICES[pageSrc]?.length);
}
