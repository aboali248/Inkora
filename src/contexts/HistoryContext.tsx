import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { HistoryItem, HistoryState } from '@/types/user';
import { loadJson, saveJson } from '@/services/storage';
import { EMPTY_HISTORY, MAX_ACTIVITY } from '@/services/userDataService';

interface ProgressInput {
  mangaId: string;
  chapterId: string;
  page: number;
  total: number;
}

interface HistoryContextValue extends HistoryState {
  getItem: (mangaId: string) => HistoryItem | undefined;
  recordProgress: (input: ProgressInput) => void;
  removeItem: (mangaId: string) => void;
  clearAll: () => void;
}

const HistoryContext = createContext<HistoryContextValue | null>(null);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<HistoryState>(() => loadJson<HistoryState>('history', EMPTY_HISTORY));
  const stateRef = useRef(state);

  const update = useCallback((fn: (s: HistoryState) => HistoryState) => {
    const next = fn(stateRef.current);
    stateRef.current = next;
    saveJson('history', next);
    setState(next);
  }, []);

  const value = useMemo<HistoryContextValue>(
    () => ({
      ...state,
      getItem: (mangaId) => state.items.find((i) => i.mangaId === mangaId),
      recordProgress: ({ mangaId, chapterId, page, total }) => {
        const prev = stateRef.current;
        const existing = prev.items.find((i) => i.mangaId === mangaId);
        const openedNew = !existing || existing.chapterId !== chapterId;
        const item: HistoryItem = { mangaId, chapterId, page, total, updatedAt: new Date().toISOString() };
        const items = [item, ...prev.items.filter((i) => i.mangaId !== mangaId)].slice(0, 100);
        const activity = openedNew
          ? [item.updatedAt, ...prev.activity].slice(0, MAX_ACTIVITY)
          : prev.activity;
        const same = existing && existing.chapterId === chapterId && existing.page === page && existing.total === total;
        if (same) return;
        update(() => ({ items, activity }));
      },
      removeItem: (mangaId) => update((s) => ({ ...s, items: s.items.filter((i) => i.mangaId !== mangaId) })),
      clearAll: () => update(() => EMPTY_HISTORY),
    }),
    [state, update],
  );

  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}

export function useHistory(): HistoryContextValue {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error('useHistory must be used inside HistoryProvider');
  return ctx;
}
