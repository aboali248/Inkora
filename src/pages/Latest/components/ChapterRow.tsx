import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import { CoverImage } from '@/components/manga/CoverImage';
import { TypeBadge } from '@/components/manga/MangaBadges';
import { useLang } from '@/contexts/LanguageContext';
import { formatDate, timeAgo } from '@/utils/format';
import { pick } from '@/utils/localized';

export function ChapterRow({ chapter, manga }: { chapter: Chapter; manga: Manga }) {
  const { t, lang } = useLang();
  const title = pick(manga.title, lang);
  return (
    <li className="panel group flex items-center gap-4 rounded-2xl p-3 transition hover:border-primary/40 sm:p-4">
      <Link to={`/manga/${manga.slug}`} className="block w-14 shrink-0 sm:w-16" tabIndex={-1} aria-hidden>
        <CoverImage src={manga.cover} alt="" className="aspect-[2/3] rounded-xl" />
      </Link>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <TypeBadge type={manga.type} />
          <time dateTime={chapter.publishedAt} className="text-xs text-muted">{timeAgo(chapter.publishedAt, lang)}</time>
        </div>
        <Link to={`/manga/${manga.slug}`} className="line-clamp-1 font-bold hover:text-primary">{title}</Link>
        <p className="text-sm text-muted">
          {t('common.chapter')} {chapter.number} · {chapter.pages.length} {t('common.pages')} · {formatDate(chapter.publishedAt, lang)}
        </p>
      </div>
      <Link
        to={`/read/${chapter.id}`}
        className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-semibold transition hover:border-primary/50 hover:text-primary sm:px-4"
        aria-label={`${t('latest.read')}: ${title} ${t('common.chapter')} ${chapter.number}`}
      >
        <BookOpen className="size-4" aria-hidden />
        <span className="hidden sm:inline">{t('latest.read')}</span>
      </Link>
    </li>
  );
}
