import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type SandglassScribeSpeakerId = 'narrator' | 'tariq' | 'falcon' | 'elder' | 'child';

export const SANDGLASS_SCRIBE_SPEAKERS: Record<SandglassScribeSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  tariq: { id: 'tariq', name: { en: 'Tariq', ar: 'طارق' }, color: '#38BDF8' },
  falcon: { id: 'falcon', name: { en: 'Star Falcon', ar: 'صقر النجوم' }, color: '#2DD4BF' },
  elder: { id: 'elder', name: { en: 'Desert Elder', ar: 'شيخ الواحة' }, color: '#F59E0B' },
  child: { id: 'child', name: { en: 'Young Scribe', ar: 'كاتبٌ صغير' }, color: '#F472B6' },
};

const AUDIO_BASE = '/stories/sandglass-scribe/audio';
const entry = (speaker: SandglassScribeSpeakerId, id: string): RawVoiceEntry<SandglassScribeSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const SANDGLASS_SCRIBE_VOICE_MAP: Record<string, RawVoiceEntry<SandglassScribeSpeakerId>[]> = {
  '/stories/sandglass-scribe/images/01.webp': [
    entry('narrator', '01-0'),
    entry('elder', '01-1'),
    entry('tariq', '01-2'),
    entry('narrator', '01-3'),
    entry('tariq', '01-4'),
  ],
  '/stories/sandglass-scribe/images/02.webp': [
    entry('narrator', '02-0'),
    entry('tariq', '02-1'),
    entry('narrator', '02-2'),
    entry('tariq', '02-3'),
    entry('falcon', '02-4'),
  ],
  '/stories/sandglass-scribe/images/03.webp': [
    entry('narrator', '03-0'),
    entry('tariq', '03-1'),
    entry('narrator', '03-2'),
    entry('tariq', '03-3'),
    entry('falcon', '03-4'),
    entry('narrator', '03-5'),
  ],
  '/stories/sandglass-scribe/images/04.webp': [
    entry('narrator', '04-0'),
    entry('child', '04-1'),
    entry('child', '04-2'),
    entry('tariq', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/sandglass-scribe/images/05.webp': [
    entry('narrator', '05-0'),
    entry('elder', '05-1'),
    entry('narrator', '05-2'),
    entry('tariq', '05-3'),
    entry('narrator', '05-4'),
    entry('tariq', '05-5'),
  ],
  '/stories/sandglass-scribe/images/06.webp': [
    entry('narrator', '06-0'),
    entry('tariq', '06-1'),
    entry('narrator', '06-2'),
    entry('tariq', '06-3'),
    entry('narrator', '06-4'),
    entry('tariq', '06-5'),
  ],
  '/stories/sandglass-scribe/images/07.webp': [
    entry('narrator', '07-0'),
    entry('elder', '07-1'),
    entry('tariq', '07-2'),
    entry('narrator', '07-3'),
    entry('tariq', '07-4'),
    entry('elder', '07-5'),
  ],
  '/stories/sandglass-scribe/images/08.webp': [
    entry('narrator', '08-0'),
    entry('elder', '08-1'),
    entry('child', '08-2'),
    entry('elder', '08-3'),
    entry('narrator', '08-4'),
  ],
  '/stories/sandglass-scribe/images/09.webp': [
    entry('narrator', '09-0'),
    entry('tariq', '09-1'),
    entry('tariq', '09-2'),
    entry('tariq', '09-3'),
    entry('narrator', '09-4'),
  ],
  '/stories/sandglass-scribe/images/10.webp': [
    entry('narrator', '10-0'),
    entry('elder', '10-1'),
    entry('child', '10-2'),
    entry('narrator', '10-3'),
    entry('tariq', '10-4'),
    entry('tariq', '10-5'),
  ],
  '/stories/sandglass-scribe/images/11.webp': [
    entry('narrator', '11-0'),
    entry('tariq', '11-1'),
    entry('tariq', '11-2'),
    entry('narrator', '11-3'),
    entry('elder', '11-4'),
  ],
  '/stories/sandglass-scribe/images/12.webp': [
    entry('narrator', '12-0'),
    entry('tariq', '12-1'),
    entry('narrator', '12-2'),
    entry('child', '12-3'),
    entry('child', '12-4'),
  ],
  '/stories/sandglass-scribe/images/13.webp': [
    entry('narrator', '13-0'),
    entry('tariq', '13-1'),
    entry('elder', '13-2'),
    entry('tariq', '13-3'),
    entry('child', '13-4'),
    entry('narrator', '13-5'),
  ],
  '/stories/sandglass-scribe/images/14.webp': [
    entry('narrator', '14-0'),
    entry('tariq', '14-1'),
    entry('tariq', '14-2'),
    entry('tariq', '14-3'),
    entry('narrator', '14-4'),
  ],
  '/stories/sandglass-scribe/images/15.webp': [
    entry('narrator', '15-0'),
    entry('elder', '15-1'),
    entry('tariq', '15-2'),
    entry('narrator', '15-3'),
    entry('tariq', '15-4'),
  ],
  '/stories/sandglass-scribe/images/16.webp': [
    entry('narrator', '16-0'),
    entry('tariq', '16-1'),
    entry('narrator', '16-2'),
    entry('child', '16-3'),
    entry('narrator', '16-4'),
    entry('tariq', '16-5'),
  ],
  '/stories/sandglass-scribe/images/17.webp': [
    entry('narrator', '17-0'),
    entry('tariq', '17-1'),
    entry('tariq', '17-2'),
    entry('child', '17-3'),
    entry('narrator', '17-4'),
  ],
};
