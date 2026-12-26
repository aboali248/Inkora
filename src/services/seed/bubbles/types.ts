import type { Localized } from '@/types/common';

export type BubbleTail = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'none';

/**
 * One story bubble or narration caption placed over a page image.
 * Coordinates are physical percentages of the image box (never flipped by RTL):
 * use `x` (from left) OR `right` (from right), and `y` (from top) OR `bottom` (from bottom).
 */
export interface StoryBubble {
  kind: 'speech' | 'narration';
  x?: number;
  right?: number;
  y?: number;
  bottom?: number;
  /** Max width as % of the rendered image width (default 42). */
  maxW?: number;
  /** Pointer corner for speech bubbles (default 'bottom-left'). */
  tail?: BubbleTail;
  text: Localized;
}

export interface BubblePos {
  x?: number;
  right?: number;
  y?: number;
  bottom?: number;
  maxW?: number;
  tail?: BubbleTail;
}

export const narr = (pos: BubblePos, en: string, ar: string): StoryBubble => ({
  kind: 'narration',
  ...pos,
  text: { en, ar },
});

export const speech = (pos: BubblePos, en: string, ar: string): StoryBubble => ({
  kind: 'speech',
  ...pos,
  text: { en, ar },
});
