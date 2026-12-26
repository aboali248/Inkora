import { RotateCcw } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { TextField } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { GenreFilter } from './GenreFilter';
import type { ExploreState } from '../hooks/useExploreFilters';

interface FilterPanelProps {
  state: ExploreState;
  update: (patch: Partial<Record<string, string | null>>) => void;
  toggleGenre: (id: string) => void;
  reset: () => void;
}

export function FilterPanel({ state, update, toggleGenre, reset }: FilterPanelProps) {
  const { t, lang } = useLang();
  const { genres } = useCatalog();
  const active = state.genres.length + (state.query ? 1 : 0);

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
      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
        <span className="text-xs text-muted" aria-live="polite">
          {lang === 'ar' ? `${active} فلتر نشط` : `${active} active filter${active === 1 ? '' : 's'}`}
        </span>
        <Button variant="ghost" size="sm" onClick={reset} disabled={active === 0} icon={<RotateCcw className="size-4" aria-hidden />}>
          {t('explore.clear')}
        </Button>
      </div>
    </div>
  );
}
