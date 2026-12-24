import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import type { Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { chaptersOf } from '@/services/catalogService';
import { Button } from '@/components/ui/Button';
import { Rating } from '@/components/ui/Rating';
import { StatusBadge, TypeBadge } from '@/components/manga/MangaBadges';
import { GenreChip } from '@/components/manga/GenreChips';
import { CoverImage } from '@/components/manga/CoverImage';
import { pick } from '@/utils/localized';
import { cn } from '@/utils/cn';

const INTERVAL = 7000;

export function HeroSection({ items }: { items: Manga[] }) {
  const { t, lang, dir } = useLang();
  const { chapters } = useCatalog();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => window.clearInterval(id);
  }, [count, paused]);

  if (count === 0) return null;
  const safeIndex = Math.min(index, count - 1);
  const current = items[safeIndex]!;
  const firstChapter = chaptersOf(chapters, current.id)[0];
  const title = pick(current.title, lang);
  const step = (dir_: 1 | -1) => setIndex((i) => (i + dir_ + count) % count);
  const prevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const nextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const PrevIcon = prevIcon;
  const NextIcon = nextIcon;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t('a11y.featured')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div key={current.id} className="absolute inset-0 -z-10 animate-fade-up">
        <img src={current.banner} alt="" aria-hidden className="h-full w-full object-cover opacity-40 blur-[1px] scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/20 rtl:bg-gradient-to-l" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" aria-hidden />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:min-h-[540px] md:grid-cols-[1fr_auto] md:py-16 lg:gap-12">
        <div key={`text-${current.id}`} className="animate-fade-up space-y-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            {t('home.hero.eyebrow')}
          </p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <div className="flex flex-wrap items-center gap-2">
            <TypeBadge type={current.type} />
            <StatusBadge status={current.status} />
            <Rating value={current.rating} size="md" />
            <span className="text-sm text-muted">{current.year}</span>
          </div>
          <p className="line-clamp-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{pick(current.description, lang)}</p>
          <div className="flex flex-wrap gap-2">
            {current.genres.slice(0, 4).map((g) => <GenreChip key={g} id={g} asLink={false} />)}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {firstChapter && (
              <Link to={`/read/${firstChapter.id}`}>
                <Button variant="primary" size="lg" icon={<BookOpen className="size-5" aria-hidden />}>{t('home.hero.read')}</Button>
              </Link>
            )}
            <Link to={`/manga/${current.slug}`}>
              <Button variant="secondary" size="lg" icon={<Info className="size-5" aria-hidden />}>{t('home.hero.details')}</Button>
            </Link>
          </div>
        </div>

        <div key={`cover-${current.id}`} className="relative mx-auto hidden w-56 animate-pop-in md:block lg:w-64">
          <div className="absolute -inset-6 rounded-[2rem] bg-primary/25 blur-3xl" aria-hidden />
          <CoverImage src={current.cover} alt={title} eager className="relative aspect-[2/3] rounded-3xl shadow-2xl ring-1 ring-white/10" sizes="256px" />
        </div>
      </div>

      {count > 1 && (
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-6 sm:px-6">
          <div className="flex items-center gap-2" role="group" aria-label="Slides">
            {items.map((m, i) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t('home.hero.slide', { n: i + 1 })}
                aria-current={i === safeIndex}
                className={cn('h-1.5 rounded-full transition-all duration-500', i === safeIndex ? 'w-10 btn-brand' : 'w-4 bg-fg/25 hover:bg-fg/50')}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => step(-1)} aria-label={t('home.hero.prev')} className="grid size-10 place-items-center rounded-full glass hover:scale-105">
              <PrevIcon className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t('home.hero.next')} className="grid size-10 place-items-center rounded-full glass hover:scale-105">
              <NextIcon className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
