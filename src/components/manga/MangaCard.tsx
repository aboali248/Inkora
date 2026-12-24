import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import type { Manga } from '@/types/manga';
import { CoverImage } from './CoverImage';
import { TypeBadge } from './MangaBadges';
import { Rating } from '@/components/ui/Rating';
import { useLang } from '@/contexts/LanguageContext';
import { formatCompact } from '@/utils/format';
import { pick } from '@/utils/localized';
import { cn } from '@/utils/cn';

interface MangaCardProps {
  manga: Manga;
  latest?: number;
  className?: string;
  priority?: boolean;
}

export function MangaCard({ manga, latest, className, priority }: MangaCardProps) {
  const { lang, t } = useLang();
  const title = pick(manga.title, lang);
  return (
    <Link
      to={`/manga/${manga.slug}`}
      className={cn('group relative block focus-visible:outline-none', className)}
      aria-label={`${title}`}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl shadow-lg shadow-black/20 ring-1 ring-line transition duration-500 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-primary/20 group-focus-visible:ring-2 group-focus-visible:ring-primary">
        <CoverImage src={manga.cover} alt="" eager={priority} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" aria-hidden />
        <div className="absolute start-2 top-2"><TypeBadge type={manga.type} /></div>
        {latest !== undefined && (
          <span className="absolute bottom-2 start-2 rounded-lg bg-black/60 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur">
            {t('common.chapter')} {latest}
          </span>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="line-clamp-1 text-sm font-bold transition group-hover:text-primary sm:text-base">{title}</h3>
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <Rating value={manga.rating} />
          <span className="inline-flex items-center gap-1"><Eye className="size-3.5" aria-hidden />{formatCompact(manga.views, lang)}</span>
        </div>
      </div>
    </Link>
  );
}
