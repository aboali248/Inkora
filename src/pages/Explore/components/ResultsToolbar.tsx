import { LayoutGrid, List } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { Segmented } from '@/components/ui/Segmented';
import { SelectField } from '@/components/ui/Field';
import { formatNumber } from '@/utils/format';
import type { ListSort } from '@/types/manga';
import type { ViewMode } from '../hooks/useExploreFilters';

interface ResultsToolbarProps {
  count: number;
  sort: ListSort;
  view: ViewMode;
  onSort: (sort: ListSort) => void;
  onView: (view: ViewMode) => void;
}

export function ResultsToolbar({ count, sort, view, onSort, onView }: ResultsToolbarProps) {
  const { t, lang } = useLang();
  const sorts: Array<{ value: ListSort; label: string }> = [
    { value: 'popular', label: t('explore.sortPopular') },
    { value: 'rating', label: t('explore.sortRating') },
    { value: 'latest', label: t('explore.sortLatest') },
    { value: 'newest', label: t('explore.sortNewest') },
    { value: 'title', label: t('explore.sortTitle') },
    { value: 'year', label: t('explore.sortYear') },
  ];
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <p className="text-sm text-muted" aria-live="polite">{t('explore.results', { n: formatNumber(count, lang) })}</p>
      <div className="flex flex-wrap items-end gap-2">
        <SelectField
          label={t('common.sort')}
          value={sort}
          onChange={(e) => onSort(e.target.value as ListSort)}
          options={sorts}
          wrapperClassName="min-w-44"
        />
        <Segmented
          label={t('common.view')}
          value={view}
          onChange={onView}
          options={[
            { value: 'grid', label: t('common.grid'), icon: <LayoutGrid className="size-4" aria-hidden /> },
            { value: 'list', label: t('common.list'), icon: <List className="size-4" aria-hidden /> },
          ]}
        />
      </div>
    </div>
  );
}
