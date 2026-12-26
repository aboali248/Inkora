import { useState } from 'react';
import type { Chapter, Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { CoverImage } from '@/components/manga/CoverImage';
import { pick } from '@/utils/localized';
import { ActionBar } from './ActionBar';

interface DetailsHeroProps {
  manga: Manga;
  chapterCount: number;
  firstChapter?: Chapter;
  lastReadChapter?: Chapter;
}

export function DetailsHero({ manga, firstChapter, lastReadChapter }: DetailsHeroProps) {
  const { t, lang } = useLang();
  const [expanded, setExpanded] = useState(false);
  const title = pick(manga.title, lang);
  const synopsis = pick(manga.description, lang);
  const long = synopsis.length > 260;

  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] border border-line">
      <img src={manga.banner} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 blur-sm scale-110" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/50 via-bg/85 to-bg" aria-hidden />
      <div className="grid items-center gap-8 p-5 sm:p-8 md:grid-cols-[15rem_1fr] lg:grid-cols-[17rem_1fr] lg:gap-10 lg:p-10">
        <div className="mx-auto w-48 md:w-full">
          <CoverImage src={manga.cover} alt={title} eager className="aspect-[2/3] rounded-3xl shadow-2xl ring-1 ring-white/10" sizes="272px" />
        </div>

        <div className="min-w-0 space-y-6">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>

          <ActionBar manga={manga} firstChapter={firstChapter} lastReadChapter={lastReadChapter} />

          <div className="space-y-2">
            <p className={`max-w-3xl text-sm leading-relaxed text-fg/90 sm:text-base ${!expanded && long ? 'line-clamp-4' : ''}`}>{synopsis}</p>
            {long && (
              <button type="button" onClick={() => setExpanded((v) => !v)} className="text-sm font-semibold text-primary hover:underline" aria-expanded={expanded}>
                {expanded ? t('detail.less') : t('detail.more')}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
