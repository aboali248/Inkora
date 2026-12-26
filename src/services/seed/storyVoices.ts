import type { Lang, Localized } from '@/types/common';
import { normalizeStoryPageSrc } from './storyBubbles';
import { ONE_PIECE_SPEAKER_PROFILES, ONE_PIECE_VOICES } from './bubbles/onePieceVoice';
import { MOONLIT_SPEAKER_PROFILES, MOONLIT_VOICES } from './bubbles/moonlitVoice';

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
