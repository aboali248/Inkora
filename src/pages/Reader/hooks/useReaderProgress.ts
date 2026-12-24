import { useEffect } from 'react';
import { useHistory } from '@/contexts/HistoryContext';

interface Options {
  mangaId: string;
  chapterId: string;
  index: number;
  total: number;
}

/** Auto-saves the current page to history, debounced so fast flips do not thrash storage. */
export function useReaderProgress({ mangaId, chapterId, index, total }: Options): void {
  const { recordProgress } = useHistory();
  useEffect(() => {
    if (total === 0) return;
    const id = window.setTimeout(() => recordProgress({ mangaId, chapterId, page: index, total }), 500);
    return () => window.clearTimeout(id);
  }, [mangaId, chapterId, index, total, recordProgress]);
}
