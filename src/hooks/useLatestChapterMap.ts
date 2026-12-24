import { useMemo } from 'react';
import { useCatalog } from '@/contexts/CatalogContext';

/** Maps each manga id to its highest published chapter number. */
export function useLatestChapterMap(): Record<string, number> {
  const { chapters } = useCatalog();
  return useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of chapters) {
      if (c.number > (map[c.mangaId] ?? 0)) map[c.mangaId] = c.number;
    }
    return map;
  }, [chapters]);
}
