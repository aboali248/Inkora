import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type CoralPostmanSpeakerId = 'narrator' | 'marwan' | 'keeper' | 'town';

export const CORAL_POSTMAN_SPEAKERS: Record<CoralPostmanSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  marwan: { id: 'marwan', name: { en: 'Marwan', ar: 'مروان' }, color: '#38BDF8' },
  keeper: { id: 'keeper', name: { en: 'Lighthouse Keeper', ar: 'حارس المنارة' }, color: '#F59E0B' },
  town: { id: 'town', name: { en: 'Pearl Townsfolk', ar: 'أهل مدينة اللؤلؤ' }, color: '#F472B6' },
};

const AUDIO_BASE = '/stories/coral-postman/audio';
const entry = (speaker: CoralPostmanSpeakerId, id: string): RawVoiceEntry<CoralPostmanSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const CORAL_POSTMAN_VOICE_MAP: Record<string, RawVoiceEntry<CoralPostmanSpeakerId>[]> = {
  '/stories/coral-postman/images/01.webp': [
    entry('narrator', '01-0'),
    entry('marwan', '01-1'),
    entry('marwan', '01-2'),
    entry('narrator', '01-3'),
    entry('marwan', '01-4'),
  ],
  '/stories/coral-postman/images/02.webp': [
    entry('narrator', '02-0'),
    entry('marwan', '02-1'),
    entry('narrator', '02-2'),
    entry('marwan', '02-3'),
    entry('marwan', '02-4'),
  ],
  '/stories/coral-postman/images/03.webp': [
    entry('narrator', '03-0'),
    entry('marwan', '03-1'),
    entry('marwan', '03-2'),
    entry('keeper', '03-3'),
    entry('keeper', '03-4'),
  ],
  '/stories/coral-postman/images/04.webp': [
    entry('narrator', '04-0'),
    entry('marwan', '04-1'),
    entry('marwan', '04-2'),
    entry('keeper', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/coral-postman/images/05.webp': [
    entry('narrator', '05-0'),
    entry('marwan', '05-1'),
    entry('marwan', '05-2'),
    entry('narrator', '05-3'),
    entry('keeper', '05-4'),
    entry('keeper', '05-5'),
  ],
  '/stories/coral-postman/images/06.webp': [
    entry('narrator', '06-0'),
    entry('marwan', '06-1'),
    entry('narrator', '06-2'),
    entry('marwan', '06-3'),
    entry('marwan', '06-4'),
  ],
  '/stories/coral-postman/images/07.webp': [
    entry('narrator', '07-0'),
    entry('marwan', '07-1'),
    entry('narrator', '07-2'),
    entry('marwan', '07-3'),
    entry('marwan', '07-4'),
    entry('narrator', '07-5'),
  ],
  '/stories/coral-postman/images/08.webp': [
    entry('narrator', '08-0'),
    entry('keeper', '08-1'),
    entry('marwan', '08-2'),
    entry('keeper', '08-3'),
    entry('narrator', '08-4'),
  ],
  '/stories/coral-postman/images/09.webp': [
    entry('narrator', '09-0'),
    entry('marwan', '09-1'),
    entry('marwan', '09-2'),
    entry('marwan', '09-3'),
    entry('narrator', '09-4'),
  ],
  '/stories/coral-postman/images/10.webp': [
    entry('narrator', '10-0'),
    entry('town', '10-1'),
    entry('town', '10-2'),
    entry('narrator', '10-3'),
    entry('marwan', '10-4'),
    entry('keeper', '10-5'),
  ],
  '/stories/coral-postman/images/11.webp': [
    entry('narrator', '11-0'),
    entry('marwan', '11-1'),
    entry('narrator', '11-2'),
    entry('marwan', '11-3'),
    entry('marwan', '11-4'),
  ],
  '/stories/coral-postman/images/12.webp': [
    entry('narrator', '12-0'),
    entry('marwan', '12-1'),
    entry('narrator', '12-2'),
    entry('marwan', '12-3'),
    entry('narrator', '12-4'),
  ],
  '/stories/coral-postman/images/13.webp': [
    entry('narrator', '13-0'),
    entry('marwan', '13-1'),
    entry('town', '13-2'),
    entry('marwan', '13-3'),
    entry('keeper', '13-4'),
  ],
  '/stories/coral-postman/images/14.webp': [
    entry('narrator', '14-0'),
    entry('marwan', '14-1'),
    entry('marwan', '14-2'),
    entry('marwan', '14-3'),
    entry('narrator', '14-4'),
  ],
  '/stories/coral-postman/images/15.webp': [
    entry('narrator', '15-0'),
    entry('marwan', '15-1'),
    entry('narrator', '15-2'),
    entry('marwan', '15-3'),
    entry('marwan', '15-4'),
  ],
  '/stories/coral-postman/images/16.webp': [
    entry('narrator', '16-0'),
    entry('marwan', '16-1'),
    entry('marwan', '16-2'),
    entry('keeper', '16-3'),
    entry('narrator', '16-4'),
    entry('marwan', '16-5'),
    entry('keeper', '16-6'),
  ],
  '/stories/coral-postman/images/17.webp': [
    entry('narrator', '17-0'),
    entry('marwan', '17-1'),
    entry('marwan', '17-2'),
    entry('marwan', '17-3'),
    entry('narrator', '17-4'),
  ],
};
