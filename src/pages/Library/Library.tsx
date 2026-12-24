import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookOpen, CheckCheck, Clock, Heart, ListMusic, PauseCircle, Search } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Segmented } from '@/components/ui/Segmented';
import { TextField, SelectField } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { MangaListItem } from '@/components/manga/MangaListItem';
import { useShelf, useShelfCounts, type ShelfKey, type ShelfSort } from './hooks/useShelf';
import { ShelfItemActions } from './components/ShelfItemActions';
import { CustomLists } from './components/CustomLists';

export function Library() {
  const { t, lang } = useLang();
  const [shelf, setShelf] = useState<ShelfKey>('bookmarked');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<ShelfSort>('recent');
  const counts = useShelfCounts();
  const items = useShelf(shelf === 'lists' ? 'bookmarked' : shelf, query, sort, lang);
  useDocumentMeta(`${t('lib.title')} · ${t('brand.name')}`, t('lib.subtitle'));

  const tabs: Array<{ value: ShelfKey; label: string; icon: React.ReactNode; count?: number }> = [
    { value: 'bookmarked', label: t('lib.tab.bookmarked'), icon: <Bookmark className="size-4" aria-hidden />, count: counts.bookmarked },
    { value: 'favorites', label: t('lib.tab.favorites'), icon: <Heart className="size-4" aria-hidden />, count: counts.favorites },
    { value: 'reading', label: t('lib.status.reading'), icon: <BookOpen className="size-4" aria-hidden />, count: counts.reading },
    { value: 'completed', label: t('lib.status.completed'), icon: <CheckCheck className="size-4" aria-hidden />, count: counts.completed },
    { value: 'planToRead', label: t('lib.status.planToRead'), icon: <Clock className="size-4" aria-hidden />, count: counts.planToRead },
    { value: 'dropped', label: t('lib.status.dropped'), icon: <PauseCircle className="size-4" aria-hidden />, count: counts.dropped },
    { value: 'lists', label: t('lib.tab.lists'), icon: <ListMusic className="size-4" aria-hidden /> },
  ];

  const sortOptions = [
    { value: 'recent', label: t('lib.sortRecent') },
    { value: 'title', label: t('lib.sortTitle') },
    { value: 'rating', label: t('lib.sortRating') },
    { value: 'progress', label: t('lib.sortProgress') },
  ];
  const isList = shelf === 'lists';
  const empty = items.length === 0;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <PageHeader title={t('lib.title')} subtitle={t('lib.subtitle')} />
      <Segmented label={t('lib.title')} value={shelf} onChange={setShelf} className="w-full sm:w-auto" options={tabs.map((tab) => ({ value: tab.value, label: tab.count !== undefined ? `${tab.label} (${tab.count})` : tab.label, icon: tab.icon }))} />

      {!isList && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="relative flex-1">
            <TextField label={t('lib.search')} type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="ps-10" wrapperClassName="w-full" />
            <Search className="pointer-events-none absolute start-3.5 top-[2.35rem] size-4 text-muted" aria-hidden />
          </div>
          <SelectField label={t('common.sort')} value={sort} onChange={(e) => setSort(e.target.value as ShelfSort)} options={sortOptions} wrapperClassName="sm:w-56" />
        </div>
      )}

      {isList ? (
        <CustomLists />
      ) : empty ? (
        <EmptyState
          icon={<Bookmark className="size-7" aria-hidden />}
          title={query ? t('lib.emptyFiltered') : t('lib.emptyTitle')}
          text={query ? undefined : t('lib.emptyText')}
          action={!query ? <Link to="/explore"><Button variant="primary">{t('lib.browse')}</Button></Link> : undefined}
        />
      ) : (
        <ul className="space-y-3">
          {items.map(({ manga }) => (
            <li key={manga.id}>
              <MangaListItem manga={manga} action={<ShelfItemActions mangaId={manga.id} />} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
