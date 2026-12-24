import { useMemo } from 'react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { useHistory } from '@/contexts/HistoryContext';
import { normalize } from '@/services/catalogService';
import { pick } from '@/utils/localized';
import type { Manga } from '@/types/manga';
import type { LibraryStatus } from '@/types/user';
import type { Lang } from '@/types/common';

export type ShelfKey = 'bookmarked' | 'favorites' | LibraryStatus | 'lists';
export type ShelfSort = 'recent' | 'title' | 'rating' | 'progress';

export function useShelf(shelf: Exclude<ShelfKey, 'lists'>, query: string, sort: ShelfSort, lang: Lang) {
  const { manga } = useCatalog();
  const { entries } = useLibrary();
  const { items: history } = useHistory();

  return useMemo(() => {
    const lastRead = new Map(history.map((h) => [h.mangaId, h.updatedAt]));
    const matches = (e: NonNullable<(typeof entries)[string]>) => {
      if (shelf === 'bookmarked') return e.bookmarked;
      if (shelf === 'favorites') return e.favorite;
      return e.status === shelf;
    };
    const q = normalize(query);
    const list: Array<{ manga: Manga; addedAt: string }> = [];
    for (const m of manga) {
      const e = entries[m.id];
      if (!e || !matches(e)) continue;
      if (q && !normalize([m.title.en, m.title.ar, ...m.altTitles].join(' ')).includes(q)) continue;
      list.push({ manga: m, addedAt: e.addedAt });
    }
    list.sort((a, b) => {
      switch (sort) {
        case 'title': return pick(a.manga.title, lang).localeCompare(pick(b.manga.title, lang), lang);
        case 'rating': return b.manga.rating - a.manga.rating;
        case 'progress': return (lastRead.get(b.manga.id) ?? '').localeCompare(lastRead.get(a.manga.id) ?? '');
        default: return b.addedAt.localeCompare(a.addedAt);
      }
    });
    return list;
  }, [manga, entries, history, shelf, query, sort, lang]);
}

export function useShelfCounts() {
  const { entries } = useLibrary();
  return useMemo(() => {
    const c = { bookmarked: 0, favorites: 0, reading: 0, completed: 0, planToRead: 0, dropped: 0 };
    for (const e of Object.values(entries)) {
      if (e.bookmarked) c.bookmarked++;
      if (e.favorite) c.favorites++;
      if (e.status) c[e.status]++;
    }
    return c;
  }, [entries]);
}
