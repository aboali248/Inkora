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
import type { StoryBubble } from './bubbles/types';

export type { BubbleTail, StoryBubble } from './bubbles/types';

/** Speech and narration overlays keyed by page image URL, with continuous EN + Modern Standard AR stories. */
export const STORY_BUBBLES: Record<string, StoryBubble[]> = {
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
