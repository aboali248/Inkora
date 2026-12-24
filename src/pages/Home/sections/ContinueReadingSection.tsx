import { Link } from 'react-router-dom';
import { BookOpen, Play } from 'lucide-react';
import { useHistory } from '@/contexts/HistoryContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { CoverImage } from '@/components/manga/CoverImage';
import { Carousel } from '@/components/manga/Carousel';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { pick } from '@/utils/localized';
import { timeAgo } from '@/utils/format';

export function ContinueReadingSection() {
  const { items } = useHistory();
  const { getMangaById, chapters } = useCatalog();
  const { t, lang, dir } = useLang();

  const rows = items
    .map((h) => {
      const manga = getMangaById(h.mangaId);
      const chapter = chapters.find((c) => c.id === h.chapterId);
      return manga && chapter ? { h, manga, chapter } : null;
    })
    .filter((r): r is NonNullable<typeof r> => r !== null)
    .slice(0, 10);

  return (
    <section aria-labelledby="continue-reading-title" className="animate-fade-up">
      <div id="continue-reading-title">
        <SectionHeader title={t('home.sections.continueReading')} description={t('home.sections.continueReadingDesc')} href="/history" />
      </div>
      {rows.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="size-7" aria-hidden />}
          title={t('hist.empty')}
          text={t('home.emptyContinue')}
          action={<Link to="/explore"><Button variant="secondary">{t('lib.browse')}</Button></Link>}
        />
      ) : (
        <Carousel label={t('home.sections.continueReading')}>
          {rows.map(({ h, manga, chapter }) => {
            const pct = h.total ? Math.round(((h.page + 1) / h.total) * 100) : 0;
            return (
              <Link key={h.mangaId} to={`/read/${chapter.id}`} className="group relative flex flex-col overflow-hidden rounded-2xl panel transition hover:-translate-y-1 hover:border-primary/40">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <CoverImage src={manga.banner} alt="" className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" aria-hidden />
                  <span className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                    <span className="grid size-12 place-items-center rounded-full btn-brand"><Play className="size-5 fill-current rtl:-scale-x-100" aria-hidden /></span>
                  </span>
                  <div className="absolute bottom-3 start-3 end-3 text-white">
                    <p className="line-clamp-1 text-sm font-bold">{pick(manga.title, lang)}</p>
                    <p className="text-xs text-white/75">{t('common.chapter')} {chapter.number} · {timeAgo(h.updatedAt, lang)}</p>
                  </div>
                </div>
                <div className="space-y-1.5 p-3">
                  <div className="h-1.5 overflow-hidden rounded-full bg-fg/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={t('a11y.progress', { n: pct })}>
                    <div className="h-full rounded-full btn-brand transition-all" style={{ width: `${pct}%`, ...(dir === 'rtl' ? { marginInlineStart: 'auto' } : {}) }} />
                  </div>
                  <p className="text-xs text-muted">{t('hist.progress')}: {pct}%</p>
                </div>
              </Link>
            );
          })}
        </Carousel>
      )}
    </section>
  );
}
