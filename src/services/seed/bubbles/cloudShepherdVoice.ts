import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type CloudShepherdSpeakerId = 'narrator' | 'sami' | 'villager' | 'captain' | 'racer';

export const CLOUD_SHEPHERD_SPEAKERS: Record<CloudShepherdSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  sami: { id: 'sami', name: { en: 'Sami', ar: 'سامي' }, color: '#38BDF8' },
  villager: { id: 'villager', name: { en: 'Villager', ar: 'قروية' }, color: '#F472B6' },
  captain: { id: 'captain', name: { en: 'Harbor Captain', ar: 'قبطانة الميناء' }, color: '#A78BFA' },
  racer: { id: 'racer', name: { en: 'Sky Racer', ar: 'متسابق السحاب' }, color: '#F59E0B' },
};

const AUDIO_BASE = '/stories/cloud-shepherd/audio';
const entry = (speaker: CloudShepherdSpeakerId, id: string): RawVoiceEntry<CloudShepherdSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const CLOUD_SHEPHERD_VOICE_MAP: Record<string, RawVoiceEntry<CloudShepherdSpeakerId>[]> = {
  '/stories/cloud-shepherd/images/01.webp': [
    entry('narrator', '01-0'),
    entry('sami', '01-1'),
    entry('sami', '01-2'),
    entry('sami', '01-3'),
    entry('sami', '01-4'),
  ],
  '/stories/cloud-shepherd/images/02.webp': [
    entry('narrator', '02-0'),
    entry('sami', '02-1'),
    entry('narrator', '02-2'),
    entry('villager', '02-3'),
    entry('sami', '02-4'),
  ],
  '/stories/cloud-shepherd/images/03.webp': [
    entry('narrator', '03-0'),
    entry('sami', '03-1'),
    entry('narrator', '03-2'),
    entry('sami', '03-3'),
    entry('villager', '03-4'),
    entry('narrator', '03-5'),
  ],
  '/stories/cloud-shepherd/images/04.webp': [
    entry('narrator', '04-0'),
    entry('sami', '04-1'),
    entry('sami', '04-2'),
    entry('sami', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/cloud-shepherd/images/05.webp': [
    entry('narrator', '05-0'),
    entry('sami', '05-1'),
    entry('sami', '05-2'),
    entry('narrator', '05-3'),
    entry('sami', '05-4'),
    entry('villager', '05-5'),
  ],
  '/stories/cloud-shepherd/images/06.webp': [
    entry('narrator', '06-0'),
    entry('villager', '06-1'),
    entry('sami', '06-2'),
    entry('sami', '06-3'),
    entry('sami', '06-4'),
  ],
  '/stories/cloud-shepherd/images/07.webp': [
    entry('narrator', '07-0'),
    entry('sami', '07-1'),
    entry('narrator', '07-2'),
    entry('sami', '07-3'),
    entry('sami', '07-4'),
    entry('narrator', '07-5'),
  ],
  '/stories/cloud-shepherd/images/08.webp': [
    entry('narrator', '08-0'),
    entry('sami', '08-1'),
    entry('narrator', '08-2'),
    entry('sami', '08-3'),
    entry('sami', '08-4'),
    entry('narrator', '08-5'),
  ],
  '/stories/cloud-shepherd/images/09.webp': [
    entry('narrator', '09-0'),
    entry('sami', '09-1'),
    entry('sami', '09-2'),
    entry('sami', '09-3'),
    entry('narrator', '09-4'),
  ],
  '/stories/cloud-shepherd/images/10.webp': [
    entry('narrator', '10-0'),
    entry('sami', '10-1'),
    entry('sami', '10-2'),
    entry('sami', '10-3'),
    entry('narrator', '10-4'),
  ],
  '/stories/cloud-shepherd/images/11.webp': [
    entry('narrator', '11-0'),
    entry('sami', '11-1'),
    entry('sami', '11-2'),
    entry('sami', '11-3'),
    entry('sami', '11-4'),
    entry('narrator', '11-5'),
  ],
  '/stories/cloud-shepherd/images/12.webp': [
    entry('narrator', '12-0'),
    entry('captain', '12-1'),
    entry('captain', '12-2'),
    entry('sami', '12-3'),
    entry('sami', '12-4'),
    entry('narrator', '12-5'),
  ],
  '/stories/cloud-shepherd/images/13.webp': [
    entry('narrator', '13-0'),
    entry('sami', '13-1'),
    entry('narrator', '13-2'),
    entry('racer', '13-3'),
    entry('sami', '13-4'),
  ],
  '/stories/cloud-shepherd/images/14.webp': [
    entry('narrator', '14-0'),
    entry('sami', '14-1'),
    entry('racer', '14-2'),
    entry('narrator', '14-3'),
    entry('sami', '14-4'),
    entry('narrator', '14-5'),
  ],
  '/stories/cloud-shepherd/images/15.webp': [
    entry('narrator', '15-0'),
    entry('captain', '15-1'),
    entry('villager', '15-2'),
    entry('sami', '15-3'),
    entry('narrator', '15-4'),
  ],
};
