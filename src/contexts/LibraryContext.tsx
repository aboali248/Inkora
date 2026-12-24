import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { CustomList, LibraryEntry, LibraryState, LibraryStatus } from '@/types/user';
import type { TKey } from '@/i18n';
import { loadJson, saveJson } from '@/services/storage';
import { EMPTY_LIBRARY } from '@/services/userDataService';
import { uid } from '@/utils/localized';

type Result = { ok: true } | { ok: false; error: TKey };

interface LibraryContextValue extends LibraryState {
  getEntry: (mangaId: string) => LibraryEntry | undefined;
  toggleBookmark: (mangaId: string) => void;
  toggleFavorite: (mangaId: string) => void;
  setStatus: (mangaId: string, status: LibraryStatus | null) => void;
  createList: (name: string) => Result;
  renameList: (id: string, name: string) => Result;
  deleteList: (id: string) => void;
  toggleInList: (listId: string, mangaId: string) => void;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

const blankEntry = (): LibraryEntry => ({ bookmarked: false, favorite: false, status: null, addedAt: new Date().toISOString() });

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LibraryState>(() => loadJson<LibraryState>('library', EMPTY_LIBRARY));
  const stateRef = useRef(state);

  const update = useCallback((fn: (s: LibraryState) => LibraryState) => {
    const next = fn(stateRef.current);
    stateRef.current = next;
    saveJson('library', next);
    setState(next);
  }, []);

  const patchEntry = useCallback(
    (mangaId: string, fn: (e: LibraryEntry) => LibraryEntry) => {
      update((s) => {
        const current = s.entries[mangaId] ?? blankEntry();
        return { ...s, entries: { ...s.entries, [mangaId]: fn(current) } };
      });
    },
    [update],
  );

  const value = useMemo<LibraryContextValue>(
    () => ({
      ...state,
      getEntry: (mangaId) => state.entries[mangaId],
      toggleBookmark: (mangaId) => patchEntry(mangaId, (e) => ({ ...e, bookmarked: !e.bookmarked })),
      toggleFavorite: (mangaId) => patchEntry(mangaId, (e) => ({ ...e, favorite: !e.favorite })),
      setStatus: (mangaId, status) => patchEntry(mangaId, (e) => ({ ...e, status })),
      createList: (name) => {
        const clean = name.trim();
        if (!clean) return { ok: false, error: 'lib.nameRequired' };
        if (stateRef.current.lists.some((l) => l.name.toLowerCase() === clean.toLowerCase())) {
          return { ok: false, error: 'lib.nameExists' };
        }
        const list: CustomList = { id: uid('list'), name: clean, mangaIds: [], createdAt: new Date().toISOString() };
        update((s) => ({ ...s, lists: [...s.lists, list] }));
        return { ok: true };
      },
      renameList: (id, name) => {
        const clean = name.trim();
        if (!clean) return { ok: false, error: 'lib.nameRequired' };
        if (stateRef.current.lists.some((l) => l.id !== id && l.name.toLowerCase() === clean.toLowerCase())) {
          return { ok: false, error: 'lib.nameExists' };
        }
        update((s) => ({ ...s, lists: s.lists.map((l) => (l.id === id ? { ...l, name: clean } : l)) }));
        return { ok: true };
      },
      deleteList: (id) => update((s) => ({ ...s, lists: s.lists.filter((l) => l.id !== id) })),
      toggleInList: (listId, mangaId) =>
        update((s) => ({
          ...s,
          lists: s.lists.map((l) =>
            l.id !== listId
              ? l
              : {
                  ...l,
                  mangaIds: l.mangaIds.includes(mangaId)
                    ? l.mangaIds.filter((id) => id !== mangaId)
                    : [...l.mangaIds, mangaId],
                },
          ),
        })),
    }),
    [state, patchEntry, update],
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used inside LibraryProvider');
  return ctx;
}
