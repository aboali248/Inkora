import { useMemo, useState } from 'react';
import { SearchX, SlidersHorizontal, X } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { filterManga } from '@/services/catalogService';
import { PageHeader } from '@/components/shared/PageHeader';
import { MangaGrid } from '@/components/manga/MangaGrid';
import { MangaListItem } from '@/components/manga/MangaListItem';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { useExploreFilters, PAGE_SIZE } from './hooks/useExploreFilters';
import { FilterPanel } from './filters/FilterPanel';
import { ResultsToolbar } from './components/ResultsToolbar';
import { useLatestChapterMap } from '@/hooks/useLatestChapterMap';
import { cn } from '@/utils/cn';

export function Explore() {
  const { manga, chapters } = useCatalog();
  const { lang, t } = useLang();
  const { state, update, toggleGenre, reset } = useExploreFilters();
  const [showFilters, setShowFilters] = useState(false);
  const latest = useLatestChapterMap();
  useDocumentMeta(`${t('explore.title')} · ${t('brand.name')}`, t('explore.subtitle'));

  const years = useMemo(() => [...new Set(manga.map((m) => m.year))].sort((a, b) => b - a), [manga]);
  const results = useMemo(
    () => filterManga(manga, { query: state.query, genres: state.genres, status: state.status, type: state.type, year: state.year, minRating: state.minRating, sort: state.sort }, lang),
    [manga, state, lang],
  );
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(state.page, pageCount);
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const chapterCount = (id: string) => chapters.filter((c) => c.mangaId === id).length;
  const panelProps = { state, update, toggleGenre, reset, years };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      <PageHeader title={t('explore.title')} subtitle={t('explore.subtitle')} />
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr] xl:grid-cols-[20rem_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            aria-controls="explore-filters"
            className="mb-4 flex w-full items-center justify-between rounded-xl border border-line bg-card px-4 py-3 text-sm font-semibold lg:hidden"
          >
            <span className="inline-flex items-center gap-2"><SlidersHorizontal className="size-4" aria-hidden />{showFilters ? t('explore.hideFilters') : t('explore.showFilters')}</span>
            {showFilters && <X className="size-4" aria-hidden />}
          </button>
          <aside id="explore-filters" aria-label={t('explore.filters')} className={cn('panel rounded-3xl p-5', showFilters ? 'block' : 'hidden', 'lg:block')}>
            <FilterPanel {...panelProps} />
          </aside>
        </div>

        <section className="min-w-0 space-y-6" aria-label={t('explore.results', { n: results.length })}>
          <ResultsToolbar
            count={results.length}
            sort={state.sort}
            view={state.view}
            onSort={(sort) => update({ sort })}
            onView={(view) => update({ view })}
          />
          {results.length === 0 ? (
            <EmptyState
              icon={<SearchX className="size-7" aria-hidden />}
              title={t('explore.empty')}
              text={t('explore.emptyText')}
              action={<Button variant="secondary" onClick={reset}>{t('explore.clear')}</Button>}
            />
          ) : state.view === 'grid' ? (
            <MangaGrid items={pageItems} showLatest />
          ) : (
            <ul className="space-y-3">
              {pageItems.map((m) => (
                <li key={m.id}>
                  <MangaListItem manga={m} chapterCount={chapterCount(m.id)} action={latest[m.id] !== undefined ? <span className="text-xs font-semibold text-muted">{t('common.chapter')} {latest[m.id]}</span> : undefined} />
                </li>
              ))}
            </ul>
          )}
          <Pagination page={page} pageCount={pageCount} onChange={(p) => update({ page: String(p) }, false)} />
        </section>
      </div>
    </div>
  );
}
