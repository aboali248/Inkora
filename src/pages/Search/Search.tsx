import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchX, Sparkles } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { filterManga } from '@/services/catalogService';
import { PageHeader } from '@/components/shared/PageHeader';
import { SearchBox } from '@/components/navigation/SearchBox';
import { MangaListItem } from '@/components/manga/MangaListItem';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { formatNumber } from '@/utils/format';

export function Search() {
  const [params] = useSearchParams();
  const q = (params.get('q') ?? '').trim();
  const { manga } = useCatalog();
  const { lang, t } = useLang();
  const results = useMemo(() => (q ? filterManga(manga, { query: q, sort: 'popular' }, lang) : []), [manga, q, lang]);
  useDocumentMeta(`${t('search.page.title')} · ${t('brand.name')}`);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <PageHeader title={t('search.page.title')} subtitle={q ? t('search.resultsFor', { q }) : t('search.emptyQuery')} />
      <SearchBox inputId="search-page" autoFocus={!q} className="max-w-2xl" />

      {!q ? (
        <EmptyState icon={<Sparkles className="size-7" aria-hidden />} title={t('search.emptyQuery')} action={<Link to="/explore"><Button variant="secondary">{t('lib.browse')}</Button></Link>} />
      ) : results.length === 0 ? (
        <EmptyState icon={<SearchX className="size-7" aria-hidden />} title={t('search.noResults', { q })} text={t('search.noResultsHint')} action={<Link to="/explore"><Button variant="secondary">{t('explore.title')}</Button></Link>} />
      ) : (
        <section aria-label={t('search.resultsCount', { n: results.length })} className="space-y-4">
          <p className="text-sm text-muted">{t('search.resultsCount', { n: formatNumber(results.length, lang) })}</p>
          <ul className="space-y-3">
            {results.map((m) => (
              <li key={m.id}><MangaListItem manga={m} /></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
