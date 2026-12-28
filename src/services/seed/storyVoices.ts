import type { Lang, Localized } from '@/types/common';
import { normalizeStoryPageSrc } from './storyBubbles';
import { ONE_PIECE_SPEAKER_PROFILES, ONE_PIECE_VOICES } from './bubbles/onePieceVoice';
import { MOONLIT_SPEAKER_PROFILES, MOONLIT_VOICES } from './bubbles/moonlitVoice';
import { NEON_SPEAKER_PROFILES, NEON_VOICES } from './bubbles/neonVoice';
import { STARBOUND_SPEAKER_PROFILES, STARBOUND_VOICES } from './bubbles/starboundVoice';
import { CRIMSON_SPEAKER_PROFILES, CRIMSON_VOICES } from './bubbles/crimsonVoice';
import { ASHEN_SPEAKER_PROFILES, ASHEN_VOICES } from './bubbles/ashenVoice';
import { ECHO_SPEAKER_PROFILES, ECHO_VOICES } from './bubbles/echoVoice';
import { LANTERN_SPEAKER_PROFILES, LANTERN_VOICES } from './bubbles/lanternVoice';
import { IRON_SPEAKER_PROFILES, IRON_VOICES } from './bubbles/ironVoice';
import { MIDNIGHT_BAKER_SPEAKER_PROFILES, MIDNIGHT_BAKER_VOICES } from './bubbles/midnightBakerVoice';
import { PAPER_WINGS_SPEAKER_PROFILES, PAPER_WINGS_VOICES } from './bubbles/paperWingsVoice';
import { CLOCKWORK_CAT_SPEAKERS, CLOCKWORK_CAT_VOICE_MAP } from './bubbles/clockworkCatVoice';
import { LAST_TRAIN_ZERO_SPEAKERS, LAST_TRAIN_ZERO_VOICE_MAP } from './bubbles/lastTrainZeroVoice';
import { SANDGLASS_SCRIBE_SPEAKERS, SANDGLASS_SCRIBE_VOICE_MAP } from './bubbles/sandglassScribeVoice';
import { TINY_GHOST_UMBRELLA_SPEAKERS, TINY_GHOST_UMBRELLA_VOICE_MAP } from './bubbles/tinyGhostUmbrellaVoice';
import { CORAL_POSTMAN_SPEAKERS, CORAL_POSTMAN_VOICE_MAP } from './bubbles/coralPostmanVoice';
import { WINTER_WOLF_FLUTE_SPEAKERS, WINTER_WOLF_FLUTE_VOICE_MAP } from './bubbles/winterWolfFluteVoice';
import { CLOUD_SHEPHERD_SPEAKERS, CLOUD_SHEPHERD_VOICE_MAP } from './bubbles/cloudShepherdVoice';
import { JADE_DRAGON_APOTHECARY_SPEAKERS, JADE_DRAGON_APOTHECARY_VOICE_MAP } from './bubbles/jadeDragonApothecaryVoice';
import { GATE_OF_THREE_LANTERNS_SPEAKERS, GATE_OF_THREE_LANTERNS_VOICE_MAP } from './bubbles/gateOfThreeLanternsVoice';

export interface SpeakerProfile {
  id: string;
  name: Localized;
  color: string;
}

export interface RawVoiceEntry<T extends string = string> {
  speaker: T;
  ar?: string;
  en?: string;
}

export interface BubbleVoiceMeta {
  speaker: SpeakerProfile;
  audio: { ar?: string; en?: string };
}

interface StoryVoiceRegistry {
  profiles: Record<string, SpeakerProfile>;
  pages: Record<string, RawVoiceEntry[]>;
}

const REGISTRIES: readonly StoryVoiceRegistry[] = [
  { profiles: ONE_PIECE_SPEAKER_PROFILES, pages: ONE_PIECE_VOICES },
  { profiles: MOONLIT_SPEAKER_PROFILES, pages: MOONLIT_VOICES },
  { profiles: NEON_SPEAKER_PROFILES, pages: NEON_VOICES },
  { profiles: STARBOUND_SPEAKER_PROFILES, pages: STARBOUND_VOICES },
  { profiles: CRIMSON_SPEAKER_PROFILES, pages: CRIMSON_VOICES },
  { profiles: ASHEN_SPEAKER_PROFILES, pages: ASHEN_VOICES },
  { profiles: ECHO_SPEAKER_PROFILES, pages: ECHO_VOICES },
  { profiles: LANTERN_SPEAKER_PROFILES, pages: LANTERN_VOICES },
  { profiles: IRON_SPEAKER_PROFILES, pages: IRON_VOICES },
  { profiles: MIDNIGHT_BAKER_SPEAKER_PROFILES, pages: MIDNIGHT_BAKER_VOICES },
  { profiles: PAPER_WINGS_SPEAKER_PROFILES, pages: PAPER_WINGS_VOICES },
  { profiles: CLOCKWORK_CAT_SPEAKERS, pages: CLOCKWORK_CAT_VOICE_MAP },
  { profiles: LAST_TRAIN_ZERO_SPEAKERS, pages: LAST_TRAIN_ZERO_VOICE_MAP },
  { profiles: SANDGLASS_SCRIBE_SPEAKERS, pages: SANDGLASS_SCRIBE_VOICE_MAP },
  { profiles: TINY_GHOST_UMBRELLA_SPEAKERS, pages: TINY_GHOST_UMBRELLA_VOICE_MAP },
  { profiles: CORAL_POSTMAN_SPEAKERS, pages: CORAL_POSTMAN_VOICE_MAP },
  { profiles: WINTER_WOLF_FLUTE_SPEAKERS, pages: WINTER_WOLF_FLUTE_VOICE_MAP },
  { profiles: CLOUD_SHEPHERD_SPEAKERS, pages: CLOUD_SHEPHERD_VOICE_MAP },
  { profiles: JADE_DRAGON_APOTHECARY_SPEAKERS, pages: JADE_DRAGON_APOTHECARY_VOICE_MAP },
  { profiles: GATE_OF_THREE_LANTERNS_SPEAKERS, pages: GATE_OF_THREE_LANTERNS_VOICE_MAP },
];

export function getBubbleVoice(pageSrc: string, bubbleIdx: number): BubbleVoiceMeta | null {
  const canonical = normalizeStoryPageSrc(pageSrc);
  for (const reg of REGISTRIES) {
    const entry = reg.pages[pageSrc]?.[bubbleIdx] ?? reg.pages[canonical]?.[bubbleIdx];
    if (!entry) continue;
    const speaker = reg.profiles[entry.speaker];
    if (!speaker) continue;
    return {
      speaker,
      audio: { ar: entry.ar, en: entry.en },
    };
  }
  return null;
}

export function hasPageVoice(pageSrc: string, lang?: Lang): boolean {
  const canonical = normalizeStoryPageSrc(pageSrc);
  for (const reg of REGISTRIES) {
    const list = reg.pages[pageSrc] ?? reg.pages[canonical];
    if (!list || list.length === 0) continue;
    if (!lang) return list.some((e) => Boolean(e.ar || e.en));
    return list.some((e) => Boolean(e[lang]));
  }
  return false;
}
