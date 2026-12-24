import { useCallback, useState } from 'react';
import { loadJson, saveJson } from '@/services/storage';

const KEY = 'recentSearches';
const MAX = 6;

export function useRecentSearches() {
  const [items, setItems] = useState<string[]>(() => loadJson<string[]>(KEY, []));

  const add = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setItems((prev) => {
      const next = [clean, ...prev.filter((t) => t !== clean)].slice(0, MAX);
      saveJson(KEY, next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    saveJson(KEY, []);
  }, []);

  return { items, add, clear };
}
