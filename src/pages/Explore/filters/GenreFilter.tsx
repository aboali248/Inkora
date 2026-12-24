import { Check } from 'lucide-react';
import type { Genre } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { cn } from '@/utils/cn';

interface GenreFilterProps {
  genres: Genre[];
  selected: string[];
  onToggle: (id: string) => void;
  label: string;
}

export function GenreFilter({ genres, selected, onToggle, label }: GenreFilterProps) {
  const { lang } = useLang();
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {genres.map((g) => {
          const on = selected.includes(g.id);
          return (
            <button
              key={g.id}
              type="button"
              role="checkbox"
              aria-checked={on}
              onClick={() => onToggle(g.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                on ? 'border-primary bg-primary/15 text-primary' : 'border-line bg-fg/5 text-muted hover:text-fg',
              )}
            >
              {on && <Check className="size-3.5" aria-hidden />}
              {pick(g.name, lang)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
