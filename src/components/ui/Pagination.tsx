import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  const { t, lang } = useLang();
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === pageCount || Math.abs(p - page) <= 1,
  );
  return (
    <nav aria-label={t('explore.page')} className="flex flex-wrap items-center justify-center gap-2 pt-4">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label={t('explore.prevPage')}
        className="grid size-10 place-items-center rounded-xl border border-line bg-card hover:border-primary/50 disabled:opacity-40"
      >
        <ChevronLeft className="size-4 rtl:-scale-x-100" aria-hidden />
      </button>
      {pages.map((p, i) => (
        <span key={p} className="contents">
          {i > 0 && p - pages[i - 1]! > 1 && <span className="px-1 text-muted" aria-hidden>…</span>}
          <button
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={cn(
              'grid h-10 min-w-10 place-items-center rounded-xl px-3 text-sm font-semibold transition',
              p === page ? 'btn-brand' : 'border border-line bg-card hover:border-primary/50',
            )}
          >
            {formatNumber(p, lang)}
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= pageCount}
        aria-label={t('explore.nextPage')}
        className="grid size-10 place-items-center rounded-xl border border-line bg-card hover:border-primary/50 disabled:opacity-40"
      >
        <ChevronRight className="size-4 rtl:-scale-x-100" aria-hidden />
      </button>
    </nav>
  );
}
