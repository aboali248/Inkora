import type { Chapter } from '@/types/manga';
import { STORY_CHAPTERS } from './storyPages';

/** Builds deterministic seed chapters — every chapter has its own unique pages and title. */
export function buildSeedChapters(mangaUpdatedAt: Record<string, string>): Chapter[] {
  const chapters: Chapter[] = [];
  for (const [mangaId, defs] of Object.entries(STORY_CHAPTERS)) {
    const updated = new Date(mangaUpdatedAt[mangaId] ?? Date.now()).getTime();
    const total = defs.length;
    for (const def of defs) {
      chapters.push({
        id: `${mangaId}-c${def.number}`,
        mangaId,
        number: def.number,
        title: def.title,
        pages: [...def.pages],
        publishedAt: new Date(updated - (total - def.number) * 7 * 86_400_000).toISOString(),
        views: 14_000 + ((def.number * 4_977 + mangaId.length * 1_313) % 75_000),
      });
    }
  }
  return chapters;
}
