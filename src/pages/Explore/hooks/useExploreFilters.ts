import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ListSort, MangaStatus, MangaType } from '@/types/manga';
import type { MangaFilters } from '@/services/catalogService';

export type ViewMode = 'grid' | 'list';

export const PAGE_SIZE = 6;
const SORTS: ListSort[] = ['popular', 'rating', 'latest', 'newest', 'title', 'year'];
const STATUSES: Array<MangaStatus | 'all'> = ['all', 'ongoing', 'completed', 'hiatus'];
const TYPES: Array<MangaType | 'all'> = ['all', 'manga', 'manhwa', 'manhua'];

export interface ExploreState extends MangaFilters {
  genres: string[];
  sort: ListSort;
  status: MangaStatus | 'all';
  type: MangaType | 'all';
  year: number | 'all';
  minRating: number;
  view: ViewMode;
  page: number;
}

export function useExploreFilters() {
  const [params, setParams] = useSearchParams();

  const state = useMemo<ExploreState>(() => {
    const sortParam = params.get('sort') as ListSort | null;
    const statusParam = params.get('status') as MangaStatus | 'all' | null;
    const typeParam = params.get('type') as MangaType | 'all' | null;
    const yearParam = Number(params.get('year'));
    const ratingParam = Number(params.get('rating'));
    const pageParam = Number(params.get('page'));
    return {
      query: params.get('q') ?? '',
      genres: params.get('genre')?.split(',').filter(Boolean) ?? [],
      sort: sortParam && SORTS.includes(sortParam) ? sortParam : 'popular',
      status: statusParam && STATUSES.includes(statusParam) ? statusParam : 'all',
      type: typeParam && TYPES.includes(typeParam) ? typeParam : 'all',
      year: yearParam > 1900 ? yearParam : 'all',
      minRating: ratingParam > 0 ? ratingParam : 0,
      view: params.get('view') === 'list' ? 'list' : 'grid',
      page: pageParam > 0 ? pageParam : 1,
    };
  }, [params]);

  const update = useCallback(
    (patch: Partial<Record<string, string | null>>, resetPage = true) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        for (const [k, v] of Object.entries(patch)) {
          if (v === undefined || v === null || v === '' || v === 'all' || v === '0') next.delete(k);
          else next.set(k, v);
        }
        if (resetPage && !('page' in patch)) next.delete('page');
        return next;
      }, { replace: true });
    },
    [setParams],
  );

  const toggleGenre = useCallback(
    (id: string) => {
      const set = new Set(state.genres);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      update({ genre: [...set].join(',') || null });
    },
    [state.genres, update],
  );

  const reset = useCallback(() => setParams(new URLSearchParams(), { replace: true }), [setParams]);

  return { state, update, toggleGenre, reset };
}
