import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { CatalogState, HomeSection, Report, ReportStatus } from '@/types/catalog';
import type { Chapter, Genre, Manga } from '@/types/manga';
import { loadJson, saveJson } from '@/services/storage';
import { createSeedCatalog, CATALOG_VERSION } from '@/services/seed';

/** Every mutation returns false when browser storage refuses the write. */
export type CommitResult = boolean;

interface CatalogContextValue extends CatalogState {
  getMangaById: (id: string) => Manga | undefined;
  getMangaBySlug: (slug: string) => Manga | undefined;
  upsertManga: (manga: Manga) => CommitResult;
  deleteManga: (id: string) => CommitResult;
  setFeatured: (id: string, featured: boolean) => CommitResult;
  upsertChapter: (chapter: Chapter) => CommitResult;
  deleteChapter: (id: string) => CommitResult;
  setChapterPages: (id: string, pages: string[]) => CommitResult;
  addGenre: (genre: Genre) => CommitResult;
  renameGenre: (id: string, name: Genre['name']) => CommitResult;
  deleteGenre: (id: string) => CommitResult;
  setReportStatus: (id: string, status: ReportStatus) => CommitResult;
  setSections: (sections: HomeSection[]) => CommitResult;
  resetCatalog: () => CommitResult;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

function loadCatalog(): CatalogState {
  const stored = loadJson<CatalogState | null>('catalog', null);
  if (stored && stored.version === CATALOG_VERSION) return stored;
  const seed = createSeedCatalog();
  saveJson('catalog', seed);
  return seed;
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CatalogState>(loadCatalog);
  const stateRef = useRef(state);

  // Auto-refresh in-memory catalog when CATALOG_VERSION bumps (e.g. during live HMR updates).
  useEffect(() => {
    if (state.version !== CATALOG_VERSION) {
      const fresh = createSeedCatalog();
      saveJson('catalog', fresh);
      stateRef.current = fresh;
      setState(fresh);
    }
  }, [state.version]);

  /** Applies a change only after storage accepted it, so UI never drifts from disk. */
  const commit = useCallback((change: (prev: CatalogState) => CatalogState): CommitResult => {
    const next = change(stateRef.current);
    if (!saveJson('catalog', next)) return false;
    stateRef.current = next;
    setState(next);
    return true;
  }, []);

  const value = useMemo<CatalogContextValue>(() => {
    const byId = new Map(state.manga.map((m) => [m.id, m]));
    const bySlug = new Map(state.manga.map((m) => [m.slug, m]));
    return {
      ...state,
      getMangaById: (id) => byId.get(id),
      getMangaBySlug: (slug) => bySlug.get(slug),
      upsertManga: (manga) =>
        commit((s) => ({
          ...s,
          manga: s.manga.some((m) => m.id === manga.id)
            ? s.manga.map((m) => (m.id === manga.id ? manga : m))
            : [manga, ...s.manga],
        })),
      deleteManga: (id) =>
        commit((s) => ({
          ...s,
          manga: s.manga.filter((m) => m.id !== id),
          chapters: s.chapters.filter((c) => c.mangaId !== id),
        })),
      setFeatured: (id, featured) =>
        commit((s) => ({ ...s, manga: s.manga.map((m) => (m.id === id ? { ...m, featured } : m)) })),
      upsertChapter: (chapter) =>
        commit((s) => ({
          ...s,
          chapters: s.chapters.some((c) => c.id === chapter.id)
            ? s.chapters.map((c) => (c.id === chapter.id ? chapter : c))
            : [...s.chapters, chapter],
          manga: s.manga.map((m) => (m.id === chapter.mangaId ? { ...m, updatedAt: new Date().toISOString() } : m)),
        })),
      deleteChapter: (id) => commit((s) => ({ ...s, chapters: s.chapters.filter((c) => c.id !== id) })),
      setChapterPages: (id, pages) =>
        commit((s) => ({ ...s, chapters: s.chapters.map((c) => (c.id === id ? { ...c, pages } : c)) })),
      addGenre: (genre) => commit((s) => ({ ...s, genres: [...s.genres, genre] })),
      renameGenre: (id, name) =>
        commit((s) => ({ ...s, genres: s.genres.map((g) => (g.id === id ? { ...g, name } : g)) })),
      deleteGenre: (id) =>
        commit((s) => ({
          ...s,
          genres: s.genres.filter((g) => g.id !== id),
          manga: s.manga.map((m) => ({ ...m, genres: m.genres.filter((g) => g !== id) })),
        })),
      setReportStatus: (id, status) =>
        commit((s) => ({
          ...s,
          reports: s.reports.map((r: Report) => (r.id === id ? { ...r, status } : r)),
        })),
      setSections: (sections) => commit((s) => ({ ...s, sections })),
      resetCatalog: () => {
        const seed = createSeedCatalog();
        return commit(() => seed);
      },
    };
  }, [state, commit]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider');
  return ctx;
}
