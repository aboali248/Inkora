import { useMemo } from 'react';
import { useCatalog } from '@/contexts/CatalogContext';
import { genreCounts, latestChapters, sortManga } from '@/services/catalogService';
import type { Lang } from '@/types/common';

export function useHomeData(lang: Lang) {
  const { manga, chapters, genres } = useCatalog();
  return useMemo(() => {
    const featured = sortManga(manga.filter((m) => m.featured), 'popular', lang).slice(0, 5);
    const counts = genreCounts(manga);
    return {
      featured: featured.length ? featured : sortManga(manga, 'popular', lang).slice(0, 3),
      trending: sortManga(manga, 'popular', lang).slice(0, 12),
      latest: sortManga(manga, 'latest', lang).slice(0, 12),
      recentlyAdded: sortManga(manga, 'newest', lang).slice(0, 12),
      popularManhwa: sortManga(manga.filter((m) => m.type === 'manhwa'), 'popular', lang).slice(0, 12),
      mostViewed: [...manga].sort((a, b) => b.views - a.views).slice(0, 12),
      topRated: sortManga(manga, 'rating', lang).slice(0, 12),
      categories: genres
        .map((g) => ({ ...g, count: counts[g.id] ?? 0 }))
        .filter((g) => g.count > 0)
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),
      recentChapters: latestChapters(chapters, 8),
    };
  }, [manga, chapters, genres, lang]);
}
