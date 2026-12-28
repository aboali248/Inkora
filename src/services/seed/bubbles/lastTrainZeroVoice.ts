import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type LastTrainZeroSpeakerId = 'narrator' | 'zain' | 'nadia' | 'conductor' | 'maestro' | 'painter';

export const LAST_TRAIN_ZERO_SPEAKERS: Record<LastTrainZeroSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  zain: { id: 'zain', name: { en: 'Zain', ar: 'زين' }, color: '#38BDF8' },
  nadia: { id: 'nadia', name: { en: 'Nadia', ar: 'نادية' }, color: '#F472B6' },
  conductor: { id: 'conductor', name: { en: 'Phantom Conductor', ar: 'محصّلة القطار' }, color: '#34D399' },
  maestro: { id: 'maestro', name: { en: 'Maestro', ar: 'عازف الكمان' }, color: '#F59E0B' },
  painter: { id: 'painter', name: { en: 'Young Painter', ar: 'الرسّامة الشابة' }, color: '#C084FC' },
};

const AUDIO_BASE = '/stories/last-train-zero/audio';
const entry = (speaker: LastTrainZeroSpeakerId, id: string): RawVoiceEntry<LastTrainZeroSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const LAST_TRAIN_ZERO_VOICE_MAP: Record<string, RawVoiceEntry<LastTrainZeroSpeakerId>[]> = {
  '/stories/last-train-zero/images/01.webp': [
    entry('narrator', '01-0'),
    entry('zain', '01-1'),
    entry('zain', '01-2'),
    entry('narrator', '01-3'),
    entry('zain', '01-4'),
  ],
  '/stories/last-train-zero/images/02.webp': [
    entry('narrator', '02-0'),
    entry('conductor', '02-1'),
    entry('zain', '02-2'),
    entry('conductor', '02-3'),
    entry('conductor', '02-4'),
  ],
  '/stories/last-train-zero/images/03.webp': [
    entry('narrator', '03-0'),
    entry('conductor', '03-1'),
    entry('zain', '03-2'),
    entry('conductor', '03-3'),
    entry('narrator', '03-4'),
  ],
  '/stories/last-train-zero/images/04.webp': [
    entry('narrator', '04-0'),
    entry('zain', '04-1'),
    entry('zain', '04-2'),
    entry('nadia', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/last-train-zero/images/05.webp': [
    entry('narrator', '05-0'),
    entry('nadia', '05-1'),
    entry('zain', '05-2'),
    entry('nadia', '05-3'),
    entry('narrator', '05-4'),
    entry('zain', '05-5'),
  ],
  '/stories/last-train-zero/images/06.webp': [
    entry('narrator', '06-0'),
    entry('nadia', '06-1'),
    entry('narrator', '06-2'),
    entry('zain', '06-3'),
    entry('conductor', '06-4'),
    entry('conductor', '06-5'),
  ],
  '/stories/last-train-zero/images/07.webp': [
    entry('narrator', '07-0'),
    entry('nadia', '07-1'),
    entry('nadia', '07-2'),
    entry('zain', '07-3'),
    entry('narrator', '07-4'),
    entry('conductor', '07-5'),
  ],
  '/stories/last-train-zero/images/08.webp': [
    entry('nadia', '08-0'),
    entry('narrator', '08-1'),
    entry('narrator', '08-2'),
    entry('nadia', '08-3'),
    entry('zain', '08-4'),
    entry('narrator', '08-5'),
  ],
  '/stories/last-train-zero/images/09.webp': [
    entry('narrator', '09-0'),
    entry('nadia', '09-1'),
    entry('zain', '09-2'),
    entry('nadia', '09-3'),
    entry('narrator', '09-4'),
  ],
  '/stories/last-train-zero/images/10.webp': [
    entry('narrator', '10-0'),
    entry('nadia', '10-1'),
    entry('narrator', '10-2'),
    entry('zain', '10-3'),
    entry('narrator', '10-4'),
    entry('nadia', '10-5'),
  ],
  '/stories/last-train-zero/images/11.webp': [
    entry('narrator', '11-0'),
    entry('zain', '11-1'),
    entry('conductor', '11-2'),
    entry('narrator', '11-3'),
    entry('maestro', '11-4'),
  ],
  '/stories/last-train-zero/images/12.webp': [
    entry('narrator', '12-0'),
    entry('narrator', '12-1'),
    entry('nadia', '12-2'),
    entry('maestro', '12-3'),
    entry('maestro', '12-4'),
    entry('narrator', '12-5'),
  ],
  '/stories/last-train-zero/images/13.webp': [
    entry('narrator', '13-0'),
    entry('painter', '13-1'),
    entry('nadia', '13-2'),
    entry('maestro', '13-3'),
    entry('narrator', '13-4'),
    entry('conductor', '13-5'),
  ],
  '/stories/last-train-zero/images/14.webp': [
    entry('narrator', '14-0'),
    entry('nadia', '14-1'),
    entry('zain', '14-2'),
    entry('nadia', '14-3'),
    entry('narrator', '14-4'),
  ],
  '/stories/last-train-zero/images/15.webp': [
    entry('narrator', '15-0'),
    entry('nadia', '15-1'),
    entry('maestro', '15-2'),
    entry('narrator', '15-3'),
    entry('nadia', '15-4'),
  ],
  '/stories/last-train-zero/images/16.webp': [
    entry('narrator', '16-0'),
    entry('painter', '16-1'),
    entry('zain', '16-2'),
    entry('narrator', '16-3'),
    entry('painter', '16-4'),
    entry('narrator', '16-5'),
  ],
  '/stories/last-train-zero/images/17.webp': [
    entry('narrator', '17-0'),
    entry('painter', '17-1'),
    entry('nadia', '17-2'),
    entry('zain', '17-3'),
    entry('narrator', '17-4'),
  ],
};
