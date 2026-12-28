import type { Localized } from '@/types/common';

export type AmbiencePresetId =
  | 'ocean'
  | 'rain'
  | 'cyber-rain'
  | 'train'
  | 'blizzard'
  | 'reef'
  | 'desert'
  | 'hearth'
  | 'clockwork'
  | 'sky'
  | 'mist-forest';

export interface StoryAmbienceProfile {
  id: AmbiencePresetId;
  /** Real hosted stereo seamless-loop MP3 environmental Foley file (0% music). */
  audio: string;
  label: Localized;
  description: Localized;
}

const audioUrl = (id: AmbiencePresetId) => `/audio/ambience/${id}.mp3`;

const PRESETS: Record<AmbiencePresetId, StoryAmbienceProfile> = {
  ocean: {
    id: 'ocean',
    audio: audioUrl('ocean'),
    label: { en: 'Ocean Waves', ar: 'أمواج البحر' },
    description: { en: 'Coastal surf', ar: 'أمواج الساحل' },
  },
  rain: {
    id: 'rain',
    audio: audioUrl('rain'),
    label: { en: 'Night Rain', ar: 'مطر الليل' },
    description: { en: 'Soft rainfall', ar: 'مطر هادئ' },
  },
  'cyber-rain': {
    id: 'cyber-rain',
    audio: audioUrl('cyber-rain'),
    label: { en: 'City Rain', ar: 'مطر المدينة' },
    description: { en: 'Night rain', ar: 'مطر ليلي' },
  },
  train: {
    id: 'train',
    audio: audioUrl('train'),
    label: { en: 'Night Train', ar: 'سكة القطار' },
    description: { en: 'Rail rhythm', ar: 'إيقاع القضبان' },
  },
  blizzard: {
    id: 'blizzard',
    audio: audioUrl('blizzard'),
    label: { en: 'Snow Wind', ar: 'رياح الثلج' },
    description: { en: 'Alpine wind', ar: 'نسيم الجبل' },
  },
  reef: {
    id: 'reef',
    audio: audioUrl('reef'),
    label: { en: 'Sea Bubbles', ar: 'فقاعات البحر' },
    description: { en: 'Deep reef', ar: 'تيار الأعماق' },
  },
  desert: {
    id: 'desert',
    audio: audioUrl('desert'),
    label: { en: 'Desert Breeze', ar: 'نسيم الصحراء' },
    description: { en: 'Night breeze', ar: 'نسيم ليلي' },
  },
  hearth: {
    id: 'hearth',
    audio: audioUrl('hearth'),
    label: { en: 'Cozy Hearth', ar: 'دفء الموقد' },
    description: { en: 'Warm embers', ar: 'طقطقة الجمر' },
  },
  clockwork: {
    id: 'clockwork',
    audio: audioUrl('clockwork'),
    label: { en: 'Clockwork', ar: 'تروس الورشة' },
    description: { en: 'Brass ticks', ar: 'تكتكة التروس' },
  },
  sky: {
    id: 'sky',
    audio: audioUrl('sky'),
    label: { en: 'Sky Breeze', ar: 'رياح السماء' },
    description: { en: 'High wind', ar: 'نسيم عالٍ' },
  },
  'mist-forest': {
    id: 'mist-forest',
    audio: audioUrl('mist-forest'),
    label: { en: 'Forest Mist', ar: 'شلال الغابة' },
    description: { en: 'Waterfall mist', ar: 'همس الشلال' },
  },
};

/** Maps every Inkora story (by manga.id) to a real hosted non-musical environmental Foley MP3. */
const STORY_AMBIENCE_MAP: Record<string, AmbiencePresetId> = {
  'one-piece-golden-compass': 'ocean',
  'moonlit-blade': 'mist-forest',
  'neon-requiem': 'cyber-rain',
  'starbound-teahouse': 'rain',
  'crimson-orchard': 'rain',
  'ashen-crown': 'blizzard',
  'echo-protocol': 'cyber-rain',
  'lantern-alley': 'rain',
  'iron-petal': 'clockwork',
  'midnight-baker': 'hearth',
  'paper-wings': 'ocean',
  'clockwork-cat': 'clockwork',
  'last-train-zero': 'train',
  'sandglass-scribe': 'desert',
  'tiny-ghost-umbrella': 'rain',
  'coral-postman': 'reef',
  'winter-wolf-flute': 'blizzard',
  'cloud-shepherd': 'sky',
  'jade-dragon-apothecary': 'mist-forest',
  'gate-of-three-lanterns': 'desert',
};

export function getStoryAmbience(mangaId: string): StoryAmbienceProfile {
  const presetId = STORY_AMBIENCE_MAP[mangaId] ?? 'desert';
  return PRESETS[presetId];
}

export function getAmbiencePreset(id: AmbiencePresetId): StoryAmbienceProfile {
  return PRESETS[id];
}

export const ALL_AMBIENCE_PRESETS: readonly StoryAmbienceProfile[] = [
  PRESETS.rain,
  PRESETS.ocean,
  PRESETS.desert,
  PRESETS.hearth,
  PRESETS.blizzard,
  PRESETS['mist-forest'],
  PRESETS.train,
  PRESETS.reef,
  PRESETS.clockwork,
  PRESETS.sky,
  PRESETS['cyber-rain'],
];
