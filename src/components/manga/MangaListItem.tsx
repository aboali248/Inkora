import { Link } from 'react-router-dom';
import type { Manga } from '@/types/manga';
import { CoverImage } from './CoverImage';
import { useLang } from '@/contexts/LanguageContext';
import { useHistory } from '@/contexts/HistoryContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { chaptersOf } from '@/services/catalogService';
import { formatNumber } from '@/utils/format';
import { pick } from '@/utils/localized';

interface MangaListItemProps {
  manga: Manga;
  chapterCount?: number;
  action?: React.ReactNode;
}

export function MangaListItem({ manga, chapterCount, action }: MangaListItemProps) {
  const { lang, t } = useLang();
  const { getItem } = useHistory();
  const { chapters } = useCatalog();
  const title = pick(manga.title, lang);

  const hist = getItem(manga.id);
  const mangaChapters = hist ? chaptersOf(chapters, manga.id) : [];
  const totalChapters = mangaChapters.length;
  const currentChIndex = hist ? mangaChapters.findIndex((c) => c.id === hist.chapterId) : -1;
  const currentChNumber = currentChIndex >= 0 ? mangaChapters[currentChIndex]!.number : undefined;
  const pct =
    hist && totalChapters > 0 && currentChIndex >= 0
      ? Math.min(100, Math.round(((currentChIndex + (hist.page + 1) / Math.max(hist.total, 1)) / totalChapters) * 100))
      : 0;

  return (
    <article className="panel group flex gap-4 rounded-2xl p-3 transition hover:border-primary/40 sm:p-4">
      <Link to={`/manga/${manga.slug}`} className="relative block w-20 shrink-0 overflow-hidden rounded-xl sm:w-28" aria-label={title}>
        <CoverImage src={manga.cover} alt="" className="aspect-[2/3] rounded-xl" />
        {hist && pct > 0 && (
          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-black/55" aria-hidden>
            <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
        <Link to={`/manga/${manga.slug}`} className="line-clamp-1 text-base font-bold hover:text-primary sm:text-lg">{title}</Link>
        <p className="line-clamp-2 text-sm text-muted">{pick(manga.description, lang)}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          {chapterCount !== undefined && (
            <span>{formatNumber(chapterCount, lang)} {t('common.chapters')}</span>
          )}
          {hist && currentChNumber !== undefined && totalChapters > 0 && (
            <span className="font-semibold text-primary">
              {t('card.progress', { c: formatNumber(currentChNumber, lang), total: formatNumber(totalChapters, lang) })}
            </span>
          )}
        </div>
      </div>
      {action && <div className="flex shrink-0 flex-col items-end justify-center gap-2">{action}</div>}
    </article>
  );
}
