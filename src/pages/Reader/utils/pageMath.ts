import type { ReaderMode } from '@/types/reader';

/**
 * Paged modes use spreads. In double-page mode page 0 is shown alone (cover),
 * then pages are paired as [1,2], [3,4], ...
 */
export function spreadStart(index: number, mode: ReaderMode): number {
  if (mode !== 'double') return index;
  if (index <= 0) return 0;
  return index % 2 === 1 ? index : index - 1;
}

export function spreadPages(index: number, total: number, mode: ReaderMode): number[] {
  if (total === 0) return [];
  if (mode !== 'double') return [index];
  const start = spreadStart(index, mode);
  if (start === 0) return [0];
  return [start, start + 1].filter((p) => p < total);
}

export function nextIndex(index: number, total: number, mode: ReaderMode): number | null {
  if (mode !== 'double') return index + 1 < total ? index + 1 : null;
  const start = spreadStart(index, mode);
  const next = start === 0 ? 1 : start + 2;
  return next < total ? next : null;
}

export function prevIndex(index: number, mode: ReaderMode): number | null {
  if (mode !== 'double') return index > 0 ? index - 1 : null;
  const start = spreadStart(index, mode);
  if (start === 0) return null;
  return start === 1 ? 0 : start - 2;
}

/** Display order for a spread: RTL manga shows the higher page on the left. */
export function displayOrder(pages: number[], direction: 'ltr' | 'rtl'): number[] {
  return direction === 'rtl' ? [...pages].reverse() : pages;
}
