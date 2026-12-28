import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type GateOfThreeLanternsSpeakerId = 'narrator' | 'kareem' | 'salma' | 'sentinel' | 'noor';

export const GATE_OF_THREE_LANTERNS_SPEAKERS: Record<GateOfThreeLanternsSpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  kareem: { id: 'kareem', name: { en: 'Kareem', ar: 'كريم' }, color: '#38BDF8' },
  salma: { id: 'salma', name: { en: 'Salma', ar: 'سلمى' }, color: '#F472B6' },
  sentinel: { id: 'sentinel', name: { en: 'Gate Sentinel', ar: 'حارس البوابة' }, color: '#F59E0B' },
  noor: { id: 'noor', name: { en: 'Noor (Lantern Spirit)', ar: 'نور (روح الفانوس)' }, color: '#34D399' },
};

const AUDIO_BASE = '/stories/gate-of-three-lanterns/audio';
const entry = (speaker: GateOfThreeLanternsSpeakerId, id: string): RawVoiceEntry<GateOfThreeLanternsSpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const GATE_OF_THREE_LANTERNS_VOICE_MAP: Record<string, RawVoiceEntry<GateOfThreeLanternsSpeakerId>[]> = {
  '/stories/gate-of-three-lanterns/images/01.webp': [
    entry('narrator', 'p01_0'),
    entry('kareem', 'p01_1'),
    entry('salma', 'p01_2'),
    entry('kareem', 'p01_3'),
    entry('salma', 'p01_4'),
  ],
  '/stories/gate-of-three-lanterns/images/02.webp': [
    entry('narrator', 'p02_0'),
    entry('kareem', 'p02_1'),
    entry('sentinel', 'p02_2'),
    entry('salma', 'p02_3'),
  ],
  '/stories/gate-of-three-lanterns/images/03.webp': [
    entry('narrator', 'p03_0'),
    entry('salma', 'p03_1'),
    entry('salma', 'p03_2'),
    entry('kareem', 'p03_3'),
  ],
  '/stories/gate-of-three-lanterns/images/04.webp': [
    entry('narrator', 'p04_0'),
    entry('salma', 'p04_1'),
    entry('kareem', 'p04_2'),
    entry('kareem', 'p04_3'),
    entry('salma', 'p04_4'),
  ],
  '/stories/gate-of-three-lanterns/images/05.webp': [
    entry('narrator', 'p05_0'),
    entry('kareem', 'p05_1'),
    entry('salma', 'p05_2'),
    entry('kareem', 'p05_3'),
    entry('salma', 'p05_4'),
  ],
  '/stories/gate-of-three-lanterns/images/06.webp': [
    entry('narrator', 'p06_0'),
    entry('kareem', 'p06_1'),
    entry('salma', 'p06_2'),
    entry('kareem', 'p06_3'),
  ],
  '/stories/gate-of-three-lanterns/images/07.webp': [
    entry('narrator', 'p07_0'),
    entry('kareem', 'p07_1'),
    entry('salma', 'p07_2'),
    entry('sentinel', 'p07_3'),
    entry('narrator', 'p07_4'),
  ],
  '/stories/gate-of-three-lanterns/images/08.webp': [
    entry('narrator', 'p08_0'),
    entry('kareem', 'p08_1'),
    entry('sentinel', 'p08_2'),
    entry('sentinel', 'p08_3'),
    entry('salma', 'p08_4'),
  ],
  '/stories/gate-of-three-lanterns/images/09.webp': [
    entry('sentinel', 'p09_0'),
    entry('sentinel', 'p09_1'),
    entry('kareem', 'p09_2'),
    entry('salma', 'p09_3'),
  ],
  '/stories/gate-of-three-lanterns/images/10.webp': [
    entry('kareem', 'p10_0'),
    entry('salma', 'p10_1'),
    entry('sentinel', 'p10_2'),
    entry('narrator', 'p10_3'),
  ],
  '/stories/gate-of-three-lanterns/images/11.webp': [
    entry('narrator', 'p11_0'),
    entry('kareem', 'p11_1'),
    entry('noor', 'p11_2'),
    entry('sentinel', 'p11_3'),
    entry('salma', 'p11_4'),
  ],
  '/stories/gate-of-three-lanterns/images/12.webp': [
    entry('narrator', 'p12_0'),
    entry('noor', 'p12_1'),
    entry('kareem', 'p12_2'),
    entry('salma', 'p12_3'),
  ],
};
