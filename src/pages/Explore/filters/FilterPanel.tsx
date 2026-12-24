import { RotateCcw } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { SelectField, TextField } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { GenreFilter } from './GenreFilter';
import type { ExploreState } from '../hooks/useExploreFilters';

interface FilterPanelProps {
  state: ExploreState;
  update: (patch: Partial<Record<string, string | null>>) => void;
  toggleGenre: (id: string) => void;
  reset: () => void;
  years: number[];
}

export function FilterPanel({ state, update, toggleGenre, reset, years }: FilterPanelProps) {
  const { t, lang } = useLang();
  const { genres } = useCatalog();
  const statusOptions = [
    { value: 'all', label: t('common.all') },
    { value: 'ongoing', label: t('status.ongoing') },
    { value: 'completed', label: t('status.completed') },
    { value: 'hiatus', label: t('status.hiatus') },
  ];
  const typeOptions = [
    { value: 'all', label: t('common.all') },
    { value: 'manga', label: t('type.manga') },
    { value: 'manhwa', label: t('type.manhwa') },
    { value: 'manhua', label: t('type.manhua') },
  ];
  const yearOptions = [{ value: 'all', label: t('explore.anyYear') }, ...years.map((y) => ({ value: String(y), label: String(y) }))];
  const ratingOptions = [
    { value: '0', label: t('explore.anyRating') },
    ...[4.5, 4, 3.5, 3].map((r) => ({ value: String(r), label: `${r}+` })),
  ];
  const active = state.genres.length + (state.status !== 'all' ? 1 : 0) + (state.type !== 'all' ? 1 : 0) + (state.year !== 'all' ? 1 : 0) + (state.minRating ? 1 : 0) + (state.query ? 1 : 0);

  return (
    <div className="space-y-6">
      <TextField
        label={t('explore.search')}
        type="search"
        value={state.query}
        onChange={(e) => update({ q: e.target.value })}
        placeholder={t('search.placeholder')}
        className="rounded-xl"
      />
      <GenreFilter genres={genres} selected={state.genres} onToggle={toggleGenre} label={t('explore.genre')} />
      <div className="grid grid-cols-2 gap-3">
        <SelectField label={t('explore.status')} value={state.status} onChange={(e) => update({ status: e.target.value })} options={statusOptions} />
        <SelectField label={t('explore.type')} value={state.type} onChange={(e) => update({ type: e.target.value })} options={typeOptions} />
        <SelectField label={t('explore.year')} value={state.year === 'all' ? 'all' : String(state.year)} onChange={(e) => update({ year: e.target.value })} options={yearOptions} />
        <SelectField label={t('explore.minRating')} value={String(state.minRating || 0)} onChange={(e) => update({ rating: e.target.value })} options={ratingOptions} />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
        <span className="text-xs text-muted" aria-live="polite">{lang === 'ar' ? `${active} فلتر نشط` : `${active} active filter${active === 1 ? '' : 's'}`}</span>
        <Button variant="ghost" size="sm" onClick={reset} disabled={active === 0} icon={<RotateCcw className="size-4" aria-hidden />}>
          {t('explore.clear')}
        </Button>
      </div>
    </div>
  );
}
