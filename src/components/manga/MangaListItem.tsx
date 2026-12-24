import { Link } from 'react-router-dom';
import type { Manga } from '@/types/manga';
import { CoverImage } from './CoverImage';
import { StatusBadge, TypeBadge } from './MangaBadges';
import { Rating } from '@/components/ui/Rating';
import { useLang } from '@/contexts/LanguageContext';
import { formatCompact, formatNumber } from '@/utils/format';
import { pick } from '@/utils/localized';

interface MangaListItemProps {
  manga: Manga;
  chapterCount?: number;
  action?: React.ReactNode;
}

export function MangaListItem({ manga, chapterCount, action }: MangaListItemProps) {
  const { lang, t } = useLang();
  const title = pick(manga.title, lang);
  return (
    <article className="panel group flex gap-4 rounded-2xl p-3 transition hover:border-primary/40 sm:p-4">
      <Link to={`/manga/${manga.slug}`} className="block w-20 shrink-0 sm:w-28" aria-label={title}>
        <CoverImage src={manga.cover} alt="" className="aspect-[2/3] rounded-xl" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <TypeBadge type={manga.type} />
          <StatusBadge status={manga.status} />
        </div>
        <Link to={`/manga/${manga.slug}`} className="line-clamp-1 text-base font-bold hover:text-primary sm:text-lg">{title}</Link>
        <p className="line-clamp-2 text-sm text-muted">{pick(manga.description, lang)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <Rating value={manga.rating} />
          <span>{manga.year}</span>
          <span>{formatCompact(manga.views, lang)} {t('common.views')}</span>
          {chapterCount !== undefined && <span>{formatNumber(chapterCount, lang)} {t('common.chapters')}</span>}
        </div>
      </div>
      {action && <div className="flex shrink-0 flex-col items-end justify-between gap-2">{action}</div>}
    </article>
  );
}
