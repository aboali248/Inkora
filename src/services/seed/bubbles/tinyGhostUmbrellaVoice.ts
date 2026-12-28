import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type TinyGhostUmbrellaSpeakerId = 'narrator' | 'nour' | 'kotaro' | 'elder' | 'bunny';

export const TINY_GHOST_UMBRELLA_SPEAKERS: Record<TinyGhostUmbrellaSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  nour: { id: 'nour', name: { en: 'Nour', ar: 'نور' }, color: '#F59E0B' },
  kotaro: { id: 'kotaro', name: { en: 'Kotaro', ar: 'كوتارو' }, color: '#38BDF8' },
  elder: { id: 'elder', name: { en: 'Shrine Elder', ar: 'جدّة المعبد' }, color: '#A78BFA' },
  bunny: { id: 'bunny', name: { en: 'Snow Bunny', ar: 'أرنب الثلج' }, color: '#2DD4BF' },
};

const AUDIO_BASE = '/stories/tiny-ghost-umbrella/audio';
const entry = (speaker: TinyGhostUmbrellaSpeakerId, id: string): RawVoiceEntry<TinyGhostUmbrellaSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const TINY_GHOST_UMBRELLA_VOICE_MAP: Record<string, RawVoiceEntry<TinyGhostUmbrellaSpeakerId>[]> = {
  '/stories/tiny-ghost-umbrella/images/01.webp': [
    entry('narrator', '01-0'),
    entry('nour', '01-1'),
    entry('narrator', '01-2'),
    entry('kotaro', '01-3'),
    entry('nour', '01-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/02.webp': [
    entry('narrator', '02-0'),
    entry('kotaro', '02-1'),
    entry('nour', '02-2'),
    entry('kotaro', '02-3'),
    entry('nour', '02-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/03.webp': [
    entry('narrator', '03-0'),
    entry('kotaro', '03-1'),
    entry('elder', '03-2'),
    entry('elder', '03-3'),
    entry('narrator', '03-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/04.webp': [
    entry('narrator', '04-0'),
    entry('kotaro', '04-1'),
    entry('nour', '04-2'),
    entry('nour', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/05.webp': [
    entry('narrator', '05-0'),
    entry('nour', '05-1'),
    entry('kotaro', '05-2'),
    entry('nour', '05-3'),
    entry('narrator', '05-4'),
    entry('kotaro', '05-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/06.webp': [
    entry('narrator', '06-0'),
    entry('elder', '06-1'),
    entry('nour', '06-2'),
    entry('kotaro', '06-3'),
    entry('narrator', '06-4'),
    entry('nour', '06-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/07.webp': [
    entry('narrator', '07-0'),
    entry('nour', '07-1'),
    entry('kotaro', '07-2'),
    entry('narrator', '07-3'),
    entry('nour', '07-4'),
    entry('narrator', '07-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/08.webp': [
    entry('narrator', '08-0'),
    entry('kotaro', '08-1'),
    entry('nour', '08-2'),
    entry('elder', '08-3'),
    entry('kotaro', '08-4'),
    entry('nour', '08-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/09.webp': [
    entry('narrator', '09-0'),
    entry('kotaro', '09-1'),
    entry('nour', '09-2'),
    entry('nour', '09-3'),
    entry('narrator', '09-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/10.webp': [
    entry('narrator', '10-0'),
    entry('nour', '10-1'),
    entry('narrator', '10-2'),
    entry('kotaro', '10-3'),
    entry('nour', '10-4'),
    entry('nour', '10-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/11.webp': [
    entry('narrator', '11-0'),
    entry('kotaro', '11-1'),
    entry('narrator', '11-2'),
    entry('kotaro', '11-3'),
    entry('kotaro', '11-4'),
    entry('nour', '11-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/12.webp': [
    entry('narrator', '12-0'),
    entry('nour', '12-1'),
    entry('kotaro', '12-2'),
    entry('narrator', '12-3'),
    entry('nour', '12-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/13.webp': [
    entry('narrator', '13-0'),
    entry('nour', '13-1'),
    entry('kotaro', '13-2'),
    entry('narrator', '13-3'),
    entry('bunny', '13-4'),
    entry('kotaro', '13-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/14.webp': [
    entry('narrator', '14-0'),
    entry('kotaro', '14-1'),
    entry('nour', '14-2'),
    entry('nour', '14-3'),
    entry('narrator', '14-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/15.webp': [
    entry('narrator', '15-0'),
    entry('kotaro', '15-1'),
    entry('nour', '15-2'),
    entry('narrator', '15-3'),
    entry('nour', '15-4'),
  ],
  '/stories/tiny-ghost-umbrella/images/16.webp': [
    entry('narrator', '16-0'),
    entry('kotaro', '16-1'),
    entry('narrator', '16-2'),
    entry('nour', '16-3'),
    entry('nour', '16-4'),
    entry('kotaro', '16-5'),
  ],
  '/stories/tiny-ghost-umbrella/images/17.webp': [
    entry('narrator', '17-0'),
    entry('kotaro', '17-1'),
    entry('nour', '17-2'),
    entry('nour', '17-3'),
    entry('narrator', '17-4'),
  ],
};
