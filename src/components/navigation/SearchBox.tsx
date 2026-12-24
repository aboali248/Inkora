import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Clock, Search, TrendingUp, X } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useRecentSearches } from '@/hooks/useRecentSearches';
import { filterManga } from '@/services/catalogService';
import { pick } from '@/utils/localized';
import { cn } from '@/utils/cn';
import { CoverImage } from '@/components/manga/CoverImage';
import { TypeBadge } from '@/components/manga/MangaBadges';

interface SearchBoxProps {
  className?: string;
  onDone?: () => void;
  autoFocus?: boolean;
  inputId?: string;
}

export function SearchBox({ className, onDone, autoFocus, inputId = 'site-search' }: SearchBoxProps) {
  const { manga } = useCatalog();
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const recent = useRecentSearches();
  const [q, setQ] = useState('');
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);

  const trimmed = q.trim();
  const suggestions = useMemo(
    () => (trimmed ? filterManga(manga, { query: trimmed, sort: 'popular' }, lang).slice(0, 6) : []),
    [manga, trimmed, lang],
  );
  const popular = useMemo(() => [...manga].sort((a, b) => b.popularity - a.popularity).slice(0, 5), [manga]);
  const open = focused;

  const go = (term: string) => {
    if (term.trim()) recent.add(term);
    setFocused(false);
    setActive(-1);
    onDone?.();
    navigate(`/search?q=${encodeURIComponent(term.trim())}`);
  };

  const openManga = (slug: string, title: string) => {
    recent.add(title);
    setFocused(false);
    setQ('');
    onDone?.();
    navigate(`/manga/${slug}`);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const count = trimmed ? suggestions.length : 0;
    if (e.key === 'ArrowDown' && count) {
      e.preventDefault();
      setActive((i) => (i + 1) % count);
    } else if (e.key === 'ArrowUp' && count) {
      e.preventDefault();
      setActive((i) => (i <= 0 ? count - 1 : i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = active >= 0 ? suggestions[active] : undefined;
      if (picked) openManga(picked.slug, pick(picked.title, lang));
      else if (trimmed) go(trimmed);
    } else if (e.key === 'Escape') {
      setFocused(false);
      (e.target as HTMLInputElement).blur();
    }
  };

  return (
    <div ref={wrapRef} className={cn('relative w-full', className)} onBlur={(e) => {
      if (!wrapRef.current?.contains(e.relatedTarget as Node)) setFocused(false);
    }}>
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (trimmed) go(trimmed); }} className="relative">
        <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4.5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          id={inputId}
          type="search"
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => { setQ(e.target.value); setActive(-1); }}
          onFocus={() => setFocused(true)}
          onKeyDown={onKeyDown}
          placeholder={t('search.placeholder')}
          aria-label={t('common.search')}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={`${inputId}-list`}
          autoComplete="off"
          className="h-11 w-full rounded-2xl border border-line bg-surface ps-11 pe-10 text-sm outline-none transition placeholder:text-muted/80 focus:border-primary focus:ring-2 focus:ring-primary/25 [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button type="button" onClick={() => { setQ(''); setActive(-1); }} aria-label={t('search.clear')} className="absolute end-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg">
            <X className="size-4" aria-hidden />
          </button>
        )}
      </form>

      {open && (
        <div id={`${inputId}-list`} className="absolute inset-x-0 top-full z-[70] mt-2 overflow-hidden rounded-2xl glass shadow-2xl animate-pop-in">
          {!trimmed ? (
            <div className="max-h-[70dvh] space-y-5 overflow-y-auto p-4">
              {recent.items.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">{t('search.recent')}</p>
                    <button type="button" onClick={recent.clear} className="text-xs font-semibold text-primary hover:underline">{t('search.clear')}</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recent.items.map((term) => (
                      <button key={term} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => go(term)} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-fg/5 px-3 py-1.5 text-xs font-medium hover:border-primary/50">
                        <Clock className="size-3.5 text-muted" aria-hidden />{term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">{t('search.popular')}</p>
                <div className="flex flex-wrap gap-2">
                  {popular.map((m) => (
                    <button key={m.id} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => openManga(m.slug, pick(m.title, lang))} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-fg/5 px-3 py-1.5 text-xs font-medium hover:border-primary/50">
                      <TrendingUp className="size-3.5 text-accent" aria-hidden />{pick(m.title, lang)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : suggestions.length === 0 ? (
            <div className="p-5 text-center">
              <p className="text-sm font-semibold">{t('search.noResults', { q: trimmed })}</p>
              <p className="mt-1 text-xs text-muted">{t('search.noResultsHint')}</p>
            </div>
          ) : (
            <div className="p-2">
              <ul role="listbox" aria-label={t('search.suggestions')}>
                {suggestions.map((m, i) => (
                  <li key={m.id} role="option" aria-selected={i === active}>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => openManga(m.slug, pick(m.title, lang))}
                      className={cn('flex w-full items-center gap-3 rounded-xl p-2 text-start transition', i === active ? 'bg-primary/12' : 'hover:bg-fg/5')}
                    >
                      <CoverImage src={m.cover} alt="" className="aspect-[2/3] w-10 shrink-0 rounded-lg" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{pick(m.title, lang)}</span>
                        <span className="mt-0.5 flex items-center gap-2 text-xs text-muted"><TypeBadge type={m.type} />{m.year}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <Link to={`/search?q=${encodeURIComponent(trimmed)}`} onMouseDown={(e) => e.preventDefault()} onClick={() => { setFocused(false); onDone?.(); }} className="mt-1 block rounded-xl p-3 text-center text-sm font-semibold text-primary hover:bg-primary/10">
                {t('search.viewAll')}
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
