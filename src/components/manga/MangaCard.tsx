import { Link } from 'react-router-dom';
import { GitBranch } from 'lucide-react';
import type { Manga } from '@/types/manga';
import { CoverImage } from './CoverImage';
import { useLang } from '@/contexts/LanguageContext';
import { useHistory } from '@/contexts/HistoryContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { chaptersOf } from '@/services/catalogService';
import { isInteractiveStory } from '@/services/seed/interactiveStories';
import { formatNumber } from '@/utils/format';
import { pick } from '@/utils/localized';
import { cn } from '@/utils/cn';

interface MangaCardProps {
  manga: Manga;
  latest?: number;
  className?: string;
  priority?: boolean;
}

export function MangaCard({ manga, className, priority }: MangaCardProps) {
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
    <Link
      to={`/manga/${manga.slug}`}
      className={cn('group relative block focus-visible:outline-none', className)}
      aria-label={title}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl shadow-lg shadow-black/20 ring-1 ring-line transition duration-500 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-primary/20 group-focus-visible:ring-2 group-focus-visible:ring-primary">
        <CoverImage src={manga.cover} alt="" eager={priority} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
        {isInteractiveStory(manga.id) && (
          <span className="absolute start-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#120e1e]/88 px-2.5 py-1 text-[10px] font-extrabold text-amber-300 shadow-lg ring-1 ring-amber-400/45 backdrop-blur-md">
            <GitBranch className="size-3 shrink-0" aria-hidden />
            {t('reader.interactiveBadge')}
          </span>
        )}
        {hist && pct > 0 && (
          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-black/55" aria-hidden>
            <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>
      <div className="mt-3 space-y-0.5">
        <h3 className="line-clamp-1 text-sm font-bold transition group-hover:text-primary sm:text-base">{title}</h3>
        {hist && currentChNumber !== undefined && totalChapters > 0 && (
          <p className="text-xs font-medium text-muted">
            {t('card.progress', { c: formatNumber(currentChNumber, lang), total: formatNumber(totalChapters, lang) })}
          </p>
        )}
      </div>
    </Link>
  );
}
