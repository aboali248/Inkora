import { Link } from 'react-router-dom';
import { Play, X } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import type { HistoryItem } from '@/types/user';
import { useLang } from '@/contexts/LanguageContext';
import { CoverImage } from '@/components/manga/CoverImage';
import { TypeBadge } from '@/components/manga/MangaBadges';
import { timeAgo } from '@/utils/format';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';

interface HistoryRowProps {
  item: HistoryItem;
  manga: Manga;
  chapter: Chapter;
  onRemove: () => void;
}

export function HistoryRow({ item, manga, chapter, onRemove }: HistoryRowProps) {
  const { t, lang } = useLang();
  const pct = item.total ? Math.round(((item.page + 1) / item.total) * 100) : 0;
  const title = pick(manga.title, lang);
  return (
    <li className="panel flex items-center gap-4 rounded-2xl p-3 transition hover:border-primary/40 sm:p-4">
      <Link to={`/manga/${manga.slug}`} className="block w-16 shrink-0 sm:w-20" tabIndex={-1} aria-hidden>
        <CoverImage src={manga.cover} alt="" className="aspect-[2/3] rounded-xl" />
      </Link>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <TypeBadge type={manga.type} />
          <time dateTime={item.updatedAt} className="text-xs text-muted">{t('hist.lastRead')} · {timeAgo(item.updatedAt, lang)}</time>
        </div>
        <Link to={`/manga/${manga.slug}`} className="line-clamp-1 font-bold hover:text-primary">{title}</Link>
        <p className="text-sm text-muted">{t('common.chapter')} {formatNumber(chapter.number, lang)} · {t('common.page')} {formatNumber(item.page + 1, lang)} / {formatNumber(item.total, lang)}</p>
        <div className="flex items-center gap-3">
          <div className="h-1.5 max-w-xs flex-1 overflow-hidden rounded-full bg-fg/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={t('a11y.progress', { n: pct })}>
            <div className="h-full rounded-full btn-brand" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs font-semibold text-muted">{t('common.percent', { n: formatNumber(pct, lang) })}</span>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <Link to={`/read/${chapter.id}`} className="inline-flex items-center gap-1.5 rounded-xl btn-brand px-3 py-2 text-sm font-semibold sm:px-4">
          <Play className="size-4 fill-current rtl:-scale-x-100" aria-hidden />
          <span className="hidden sm:inline">{t('hist.continue')}</span>
        </Link>
        <button type="button" onClick={onRemove} aria-label={`${t('hist.remove')}: ${title}`} className="grid size-9 place-items-center rounded-xl text-muted hover:bg-danger/10 hover:text-danger">
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </li>
  );
}
