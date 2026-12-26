import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ListSort } from '@/types/manga';
import type { MangaFilters } from '@/services/catalogService';

export type ViewMode = 'grid' | 'list';

export const PAGE_SIZE = 12;
const SORTS: ListSort[] = ['latest', 'newest', 'title'];

export interface ExploreState extends MangaFilters {
  genres: string[];
  sort: ListSort;
  view: ViewMode;
  page: number;
}

export function useExploreFilters() {
  const [params, setParams] = useSearchParams();

  const state = useMemo<ExploreState>(() => {
    const sortParam = params.get('sort') as ListSort | null;
    const pageParam = Number(params.get('page'));
    return {
      query: params.get('q') ?? '',
      genres: params.get('genre')?.split(',').filter(Boolean) ?? [],
      sort: sortParam && SORTS.includes(sortParam) ? sortParam : 'latest',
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
