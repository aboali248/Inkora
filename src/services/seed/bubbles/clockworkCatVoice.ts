import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type ClockworkCatSpeakerId = 'narrator' | 'sora' | 'elder' | 'town' | 'child';

export const CLOCKWORK_CAT_SPEAKERS: Record<ClockworkCatSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  sora: { id: 'sora', name: { en: 'Sora', ar: 'سورا' }, color: '#F59E0B' },
  elder: { id: 'elder', name: { en: 'Stationmaster & Elders', ar: 'مدير المحطة والشيوخ' }, color: '#60A5FA' },
  town: { id: 'town', name: { en: 'Townsfolk', ar: 'أهل ساحة الجرس' }, color: '#34D399' },
  child: { id: 'child', name: { en: 'Festival Child', ar: 'طفل المهرجان' }, color: '#F472B6' },
};

const AUDIO_BASE = '/stories/clockwork-cat/audio';
const entry = (speaker: ClockworkCatSpeakerId, id: string): RawVoiceEntry<ClockworkCatSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const CLOCKWORK_CAT_VOICE_MAP: Record<string, RawVoiceEntry<ClockworkCatSpeakerId>[]> = {
  '/stories/clockwork-cat/images/01.webp': [
    entry('narrator', '01-0'),
    entry('elder', '01-1'),
    entry('sora', '01-2'),
    entry('narrator', '01-3'),
    entry('sora', '01-4'),
    entry('town', '01-5'),
  ],
  '/stories/clockwork-cat/images/02.webp': [
    entry('sora', '02-0'),
    entry('sora', '02-1'),
    entry('narrator', '02-2'),
    entry('sora', '02-3'),
    entry('sora', '02-4'),
  ],
  '/stories/clockwork-cat/images/03.webp': [
    entry('narrator', '03-0'),
    entry('sora', '03-1'),
    entry('sora', '03-2'),
    entry('narrator', '03-3'),
    entry('sora', '03-4'),
  ],
  '/stories/clockwork-cat/images/04.webp': [
    entry('narrator', '04-0'),
    entry('town', '04-1'),
    entry('elder', '04-2'),
    entry('sora', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/clockwork-cat/images/05.webp': [
    entry('narrator', '05-0'),
    entry('town', '05-1'),
    entry('narrator', '05-2'),
    entry('sora', '05-3'),
    entry('narrator', '05-4'),
    entry('sora', '05-5'),
  ],
  '/stories/clockwork-cat/images/06.webp': [
    entry('narrator', '06-0'),
    entry('sora', '06-1'),
    entry('narrator', '06-2'),
    entry('sora', '06-3'),
    entry('sora', '06-4'),
    entry('narrator', '06-5'),
  ],
  '/stories/clockwork-cat/images/07.webp': [
    entry('sora', '07-0'),
    entry('narrator', '07-1'),
    entry('narrator', '07-2'),
    entry('sora', '07-3'),
    entry('sora', '07-4'),
    entry('narrator', '07-5'),
  ],
  '/stories/clockwork-cat/images/08.webp': [
    entry('narrator', '08-0'),
    entry('sora', '08-1'),
    entry('sora', '08-2'),
    entry('narrator', '08-3'),
    entry('town', '08-4'),
    entry('elder', '08-5'),
  ],
  '/stories/clockwork-cat/images/09.webp': [
    entry('narrator', '09-0'),
    entry('sora', '09-1'),
    entry('sora', '09-2'),
    entry('sora', '09-3'),
    entry('narrator', '09-4'),
  ],
  '/stories/clockwork-cat/images/10.webp': [
    entry('narrator', '10-0'),
    entry('sora', '10-1'),
    entry('narrator', '10-2'),
    entry('sora', '10-3'),
    entry('sora', '10-4'),
    entry('sora', '10-5'),
  ],
  '/stories/clockwork-cat/images/11.webp': [
    entry('narrator', '11-0'),
    entry('sora', '11-1'),
    entry('sora', '11-2'),
    entry('sora', '11-3'),
    entry('narrator', '11-4'),
  ],
  '/stories/clockwork-cat/images/12.webp': [
    entry('narrator', '12-0'),
    entry('town', '12-1'),
    entry('elder', '12-2'),
    entry('sora', '12-3'),
    entry('narrator', '12-4'),
    entry('child', '12-5'),
  ],
  '/stories/clockwork-cat/images/13.webp': [
    entry('narrator', '13-0'),
    entry('sora', '13-1'),
    entry('sora', '13-2'),
    entry('sora', '13-3'),
    entry('narrator', '13-4'),
  ],
  '/stories/clockwork-cat/images/14.webp': [
    entry('narrator', '14-0'),
    entry('elder', '14-1'),
    entry('narrator', '14-2'),
    entry('sora', '14-3'),
    entry('sora', '14-4'),
  ],
  '/stories/clockwork-cat/images/15.webp': [
    entry('narrator', '15-0'),
    entry('sora', '15-1'),
    entry('sora', '15-2'),
    entry('narrator', '15-3'),
    entry('sora', '15-4'),
    entry('narrator', '15-5'),
  ],
  '/stories/clockwork-cat/images/16.webp': [
    entry('narrator', '16-0'),
    entry('elder', '16-1'),
    entry('town', '16-2'),
    entry('child', '16-3'),
    entry('sora', '16-4'),
    entry('narrator', '16-5'),
  ],
  '/stories/clockwork-cat/images/17.webp': [
    entry('narrator', '17-0'),
    entry('sora', '17-1'),
    entry('sora', '17-2'),
    entry('sora', '17-3'),
    entry('narrator', '17-4'),
  ],
};
