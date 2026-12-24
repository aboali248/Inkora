import type { Chapter } from '@/types/manga';

/** Licensed-style sample art: three original pages rotated across chapters. */
export const SAMPLE_PAGES = ['/pages/page-01.jpg', '/pages/page-02.jpg', '/pages/page-03.jpg'];

const CHAPTER_COUNTS: Record<string, number> = {
  'moonlit-blade': 48,
  'neon-requiem': 72,
  'starbound-teahouse': 40,
  'crimson-orchard': 18,
  'ashen-crown': 96,
  'echo-protocol': 24,
  'lantern-alley': 60,
  'iron-petal': 15,
};

/** Deterministic seed chapters so the catalog is stable across reloads. */
export function buildSeedChapters(mangaUpdatedAt: Record<string, string>): Chapter[] {
  const chapters: Chapter[] = [];
  for (const [mangaId, count] of Object.entries(CHAPTER_COUNTS)) {
    const updated = new Date(mangaUpdatedAt[mangaId] ?? Date.now()).getTime();
    for (let n = 1; n <= count; n++) {
      const pageCount = 12 + ((n * 7 + mangaId.length) % 9);
      chapters.push({
        id: `${mangaId}-c${n}`,
        mangaId,
        number: n,
        title: null,
        pages: Array.from({ length: pageCount }, (_, i) => SAMPLE_PAGES[(i + n) % SAMPLE_PAGES.length]!),
        publishedAt: new Date(updated - (count - n) * 7 * 86_400_000).toISOString(),
        views: 1000 + ((n * 977 + mangaId.length * 313) % 90_000),
      });
    }
  }
  return chapters;
}
