import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type WinterWolfFluteSpeakerId = 'narrator' | 'badr' | 'elder' | 'villager';

export const WINTER_WOLF_FLUTE_SPEAKERS: Record<WinterWolfFluteSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  badr: { id: 'badr', name: { en: 'Badr', ar: 'بدر' }, color: '#38BDF8' },
  elder: { id: 'elder', name: { en: 'Village Elder', ar: 'شيخ القرية' }, color: '#F59E0B' },
  villager: { id: 'villager', name: { en: 'Villager', ar: 'ابنة القرية' }, color: '#F472B6' },
};

const AUDIO_BASE = '/stories/winter-wolf-flute/audio';
const entry = (speaker: WinterWolfFluteSpeakerId, id: string): RawVoiceEntry<WinterWolfFluteSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const WINTER_WOLF_FLUTE_VOICE_MAP: Record<string, RawVoiceEntry<WinterWolfFluteSpeakerId>[]> = {
  '/stories/winter-wolf-flute/images/01.webp': [
    entry('narrator', '01-0'),
    entry('elder', '01-1'),
    entry('badr', '01-2'),
    entry('narrator', '01-3'),
    entry('badr', '01-4'),
  ],
  '/stories/winter-wolf-flute/images/02.webp': [
    entry('narrator', '02-0'),
    entry('badr', '02-1'),
    entry('narrator', '02-2'),
    entry('badr', '02-3'),
    entry('badr', '02-4'),
  ],
  '/stories/winter-wolf-flute/images/03.webp': [
    entry('badr', '03-0'),
    entry('narrator', '03-1'),
    entry('badr', '03-2'),
    entry('narrator', '03-3'),
    entry('badr', '03-4'),
  ],
  '/stories/winter-wolf-flute/images/04.webp': [
    entry('narrator', '04-0'),
    entry('villager', '04-1'),
    entry('badr', '04-2'),
    entry('elder', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/winter-wolf-flute/images/05.webp': [
    entry('narrator', '05-0'),
    entry('elder', '05-1'),
    entry('badr', '05-2'),
    entry('badr', '05-3'),
    entry('narrator', '05-4'),
    entry('badr', '05-5'),
  ],
  '/stories/winter-wolf-flute/images/06.webp': [
    entry('narrator', '06-0'),
    entry('narrator', '06-1'),
    entry('badr', '06-2'),
    entry('badr', '06-3'),
    entry('badr', '06-4'),
    entry('badr', '06-5'),
  ],
  '/stories/winter-wolf-flute/images/07.webp': [
    entry('narrator', '07-0'),
    entry('badr', '07-1'),
    entry('badr', '07-2'),
    entry('narrator', '07-3'),
    entry('badr', '07-4'),
    entry('narrator', '07-5'),
  ],
  '/stories/winter-wolf-flute/images/08.webp': [
    entry('narrator', '08-0'),
    entry('villager', '08-1'),
    entry('badr', '08-2'),
    entry('elder', '08-3'),
    entry('narrator', '08-4'),
  ],
  '/stories/winter-wolf-flute/images/09.webp': [
    entry('narrator', '09-0'),
    entry('badr', '09-1'),
    entry('badr', '09-2'),
    entry('badr', '09-3'),
    entry('narrator', '09-4'),
  ],
  '/stories/winter-wolf-flute/images/10.webp': [
    entry('narrator', '10-0'),
    entry('elder', '10-1'),
    entry('narrator', '10-2'),
    entry('villager', '10-3'),
    entry('badr', '10-4'),
    entry('narrator', '10-5'),
  ],
  '/stories/winter-wolf-flute/images/11.webp': [
    entry('narrator', '11-0'),
    entry('badr', '11-1'),
    entry('badr', '11-2'),
    entry('narrator', '11-3'),
    entry('badr', '11-4'),
    entry('villager', '11-5'),
  ],
  '/stories/winter-wolf-flute/images/12.webp': [
    entry('narrator', '12-0'),
    entry('elder', '12-1'),
    entry('narrator', '12-2'),
    entry('badr', '12-3'),
    entry('narrator', '12-4'),
    entry('villager', '12-5'),
  ],
  '/stories/winter-wolf-flute/images/13.webp': [
    entry('narrator', '13-0'),
    entry('villager', '13-1'),
    entry('badr', '13-2'),
    entry('elder', '13-3'),
    entry('badr', '13-4'),
    entry('narrator', '13-5'),
  ],
  '/stories/winter-wolf-flute/images/14.webp': [
    entry('narrator', '14-0'),
    entry('badr', '14-1'),
    entry('badr', '14-2'),
    entry('badr', '14-3'),
    entry('narrator', '14-4'),
  ],
  '/stories/winter-wolf-flute/images/15.webp': [
    entry('narrator', '15-0'),
    entry('narrator', '15-1'),
    entry('elder', '15-2'),
    entry('narrator', '15-3'),
    entry('badr', '15-4'),
  ],
  '/stories/winter-wolf-flute/images/16.webp': [
    entry('narrator', '16-0'),
    entry('elder', '16-1'),
    entry('narrator', '16-2'),
    entry('villager', '16-3'),
    entry('narrator', '16-4'),
    entry('badr', '16-5'),
  ],
  '/stories/winter-wolf-flute/images/17.webp': [
    entry('narrator', '17-0'),
    entry('badr', '17-1'),
    entry('badr', '17-2'),
    entry('badr', '17-3'),
    entry('narrator', '17-4'),
  ],
};
