import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownUp, Search, BookOpenCheck } from 'lucide-react';
import type { Chapter } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { useHistory } from '@/contexts/HistoryContext';
import { TextField } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

export function ChapterList({ chapters }: { chapters: Chapter[] }) {
  const { t, lang } = useLang();
  const { getItem } = useHistory();
  const [query, setQuery] = useState('');
  const [desc, setDesc] = useState(false);
  const mangaId = chapters[0]?.mangaId;
  const lastRead = mangaId ? getItem(mangaId)?.chapterId : undefined;
  const totalPages = useMemo(() => chapters.reduce((sum, c) => sum + c.pages.length, 0), [chapters]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? chapters.filter((c) => String(c.number).includes(q) || (c.title && (c.title.en + ' ' + c.title.ar).toLowerCase().includes(q)))
      : chapters;
    return [...filtered].sort((a, b) => (desc ? b.number - a.number : a.number - b.number));
  }, [chapters, query, desc]);

  return (
    <section aria-labelledby="chapter-list-title" className="panel space-y-5 rounded-3xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="chapter-list-title" className="text-xl font-bold">
          {t('detail.chapterList')}{' '}
          <span className="text-base font-medium text-muted">
            ({formatNumber(chapters.length, lang)} · {formatNumber(totalPages, lang)} {t('common.pages')})
          </span>
        </h2>
        <div className="flex items-end gap-2">
          <div className="relative w-full sm:w-72">
            <TextField
              label={t('common.search')}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('detail.chapterSearch')}
              className="ps-10"
              wrapperClassName="w-full"
            />
            <Search className="pointer-events-none absolute start-3.5 top-[2.35rem] size-4 text-muted" aria-hidden />
          </div>
          <Button variant="secondary" size="md" onClick={() => setDesc((v) => !v)} aria-label={desc ? t('detail.sortAsc') : t('detail.sortDesc')} icon={<ArrowDownUp className="size-4" aria-hidden />}>
            <span className="hidden sm:inline">{desc ? t('detail.sortDesc') : t('detail.sortAsc')}</span>
          </Button>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState icon={<Search className="size-6" aria-hidden />} title={t('detail.noChapters')} className="py-10" />
      ) : (
        <ul className="grid gap-2 md:grid-cols-2" aria-label={t('detail.chapterList')}>
          {rows.map((c) => {
            const isLast = c.id === lastRead;
            return (
              <li key={c.id}>
                <Link
                  to={`/read/${c.id}`}
                  className={cn(
                    'group flex items-center gap-3 rounded-2xl border px-4 py-3 transition hover:border-primary/50 hover:bg-primary/5',
                    isLast ? 'border-primary/50 bg-primary/10' : 'border-line bg-surface/60',
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card text-sm font-bold text-primary">{formatNumber(c.number, lang)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold group-hover:text-primary">
                      {t('common.chapter')} {formatNumber(c.number, lang)}{c.title ? ` · ${c.title[lang] || c.title.en}` : ''}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">{formatNumber(c.pages.length, lang)} {t('common.pages')}</span>
                  </span>
                  {isLast && <span className="inline-flex items-center gap-1 text-xs font-bold text-primary"><BookOpenCheck className="size-4" aria-hidden />{t('detail.lastRead', { n: formatNumber(c.number, lang) })}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
