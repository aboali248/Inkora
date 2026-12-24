import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { CoverImage } from '@/components/manga/CoverImage';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import type { Chapter } from '@/types/manga';
import { pick } from '@/utils/localized';
import { timeAgo } from '@/utils/format';

export function RecentChaptersSection({ chapters }: { chapters: Chapter[] }) {
  const { getMangaById } = useCatalog();
  const { t, lang } = useLang();
  if (chapters.length === 0) return null;
  return (
    <section aria-labelledby="recent-chapters-title" className="animate-fade-up">
      <div id="recent-chapters-title">
        <SectionHeader title={t('home.sections.recentChapters')} description={t('home.sections.recentChaptersDesc')} href="/latest" />
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {chapters.map((c) => {
          const manga = getMangaById(c.mangaId);
          if (!manga) return null;
          return (
            <li key={c.id}>
              <Link to={`/read/${c.id}`} className="panel group flex items-center gap-4 rounded-2xl p-3 transition hover:border-primary/40">
                <CoverImage src={manga.cover} alt="" className="aspect-[2/3] w-14 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-bold group-hover:text-primary">{pick(manga.title, lang)}</p>
                  <p className="text-sm text-muted">{t('common.chapter')} {c.number}</p>
                </div>
                <time dateTime={c.publishedAt} className="shrink-0 text-xs text-muted">{timeAgo(c.publishedAt, lang)}</time>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
