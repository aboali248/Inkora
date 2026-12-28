import { MOONLIT_BUBBLES } from './bubbles/moonlit';
import { NEON_BUBBLES } from './bubbles/neon';
import { STARBOUND_BUBBLES } from './bubbles/starbound';
import { CRIMSON_BUBBLES } from './bubbles/crimson';
import { ASHEN_BUBBLES } from './bubbles/ashen';
import { ECHO_BUBBLES } from './bubbles/echo';
import { LANTERN_BUBBLES } from './bubbles/lantern';
import { IRON_BUBBLES } from './bubbles/iron';
import { MIDNIGHT_BAKER_BUBBLES } from './bubbles/midnightBaker';
import { PAPER_WINGS_BUBBLES } from './bubbles/paperWings';
import { CLOCKWORK_CAT_BUBBLES } from './bubbles/clockworkCat';
import { LAST_TRAIN_ZERO_BUBBLES } from './bubbles/lastTrainZero';
import { SANDGLASS_SCRIBE_BUBBLES } from './bubbles/sandglassScribe';
import { TINY_GHOST_UMBRELLA_BUBBLES } from './bubbles/tinyGhostUmbrella';
import { CORAL_POSTMAN_BUBBLES } from './bubbles/coralPostman';
import { WINTER_WOLF_FLUTE_BUBBLES } from './bubbles/winterWolfFlute';
import { CLOUD_SHEPHERD_BUBBLES } from './bubbles/cloudShepherd';
import { JADE_DRAGON_APOTHECARY_BUBBLES } from './bubbles/jadeDragonApothecary';
import { ONE_PIECE_GOLDEN_COMPASS_BUBBLES } from './bubbles/onePieceGoldenCompass';
import { GATE_OF_THREE_LANTERNS_BUBBLES } from './bubbles/gateOfThreeLanterns';
import type { StoryBubble } from './bubbles/types';

export type { BubbleTail, StoryBubble } from './bubbles/types';

/** Speech and narration overlays keyed by page image URL, with continuous EN + Modern Standard AR stories. */
export const STORY_BUBBLES: Record<string, StoryBubble[]> = {
  ...GATE_OF_THREE_LANTERNS_BUBBLES,
  ...ONE_PIECE_GOLDEN_COMPASS_BUBBLES,
  ...MOONLIT_BUBBLES,
  ...NEON_BUBBLES,
  ...STARBOUND_BUBBLES,
  ...CRIMSON_BUBBLES,
  ...ASHEN_BUBBLES,
  ...ECHO_BUBBLES,
  ...LANTERN_BUBBLES,
  ...IRON_BUBBLES,
  ...MIDNIGHT_BAKER_BUBBLES,
  ...PAPER_WINGS_BUBBLES,
  ...CLOCKWORK_CAT_BUBBLES,
  ...LAST_TRAIN_ZERO_BUBBLES,
  ...SANDGLASS_SCRIBE_BUBBLES,
  ...TINY_GHOST_UMBRELLA_BUBBLES,
  ...CORAL_POSTMAN_BUBBLES,
  ...WINTER_WOLF_FLUTE_BUBBLES,
  ...CLOUD_SHEPHERD_BUBBLES,
  ...JADE_DRAGON_APOTHECARY_BUBBLES,
};

const LEGACY_PAGE_ALIASES: Record<string, string> = {
  '/pages/page-01.jpg': '/stories/moonlit-blade/images/01.webp',
  '/pages/page-02.jpg': '/stories/ashen-crown/images/00.webp',
  '/pages/page-03.jpg': '/stories/neon-requiem/images/01.webp',
};

/** Normalizes any legacy `/pages/...` or `.jpg` page URL to its canonical `/stories/<slug>/images/<n>.webp` key. */
export function normalizeStoryPageSrc(src: string): string {
  if (!src) return src;
  const alias = LEGACY_PAGE_ALIASES[src];
  if (alias) return alias;
  let next = src;
  if (next.startsWith('/pages/')) {
    const rest = next.slice('/pages/'.length);
    const slash = rest.indexOf('/');
    if (slash > 0) {
      next = `/stories/${rest.slice(0, slash)}/images/${rest.slice(slash + 1)}`;
    }
  }
  if (next.endsWith('.jpg') || next.endsWith('.jpeg') || next.endsWith('.png')) {
    next = next.replace(/\.(?:jpe?g|png)$/i, '.webp');
  }
  return next;
}

/** Looks up story bubbles by canonical or legacy page URL so bubbles never disappear across migrations or HMR. */
export function getStoryBubbles(src: string): StoryBubble[] | undefined {
  return STORY_BUBBLES[src] ?? STORY_BUBBLES[normalizeStoryPageSrc(src)];
}
