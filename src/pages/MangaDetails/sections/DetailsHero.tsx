import { useState } from 'react';
import { BookOpen, Eye, List, Users, Brush } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { CoverImage } from '@/components/manga/CoverImage';
import { StatusBadge, TypeBadge } from '@/components/manga/MangaBadges';
import { GenreChip, TagChip } from '@/components/manga/GenreChips';
import { Rating } from '@/components/ui/Rating';
import { formatCompact, formatNumber } from '@/utils/format';
import { pick } from '@/utils/localized';
import { ActionBar } from './ActionBar';

interface DetailsHeroProps {
  manga: Manga;
  chapterCount: number;
  firstChapter?: Chapter;
  lastReadChapter?: Chapter;
}

export function DetailsHero({ manga, chapterCount, firstChapter, lastReadChapter }: DetailsHeroProps) {
  const { t, lang } = useLang();
  const [expanded, setExpanded] = useState(false);
  const title = pick(manga.title, lang);
  const synopsis = pick(manga.description, lang);
  const long = synopsis.length > 260;

  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] border border-line">
      <img src={manga.banner} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 blur-sm scale-110" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/50 via-bg/85 to-bg" aria-hidden />
      <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[16rem_1fr] lg:grid-cols-[18rem_1fr] lg:gap-10 lg:p-10">
        <div className="mx-auto w-48 md:w-full">
          <CoverImage src={manga.cover} alt={title} eager className="aspect-[2/3] rounded-3xl shadow-2xl ring-1 ring-white/10" sizes="288px" />
        </div>

        <div className="min-w-0 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <TypeBadge type={manga.type} />
              <StatusBadge status={manga.status} />
              <span className="text-sm text-muted">{manga.year}</span>
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
            {manga.altTitles.length > 0 && (
              <p className="text-sm text-muted">
                <span className="font-semibold text-fg/80">{t('detail.altTitles')}: </span>
                {manga.altTitles.join(' · ')}
              </p>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label={t('detail.ratingLabel')}><Rating value={manga.rating} size="md" /></Stat>
            <Stat label={t('detail.views')}><span className="inline-flex items-center gap-1.5 font-bold"><Eye className="size-4 text-primary" aria-hidden />{formatCompact(manga.views, lang)}</span></Stat>
            <Stat label={t('detail.chapterCount')}><span className="inline-flex items-center gap-1.5 font-bold"><List className="size-4 text-primary" aria-hidden />{formatNumber(chapterCount, lang)}</span></Stat>
            <Stat label={t('detail.status')}><span className="font-bold">{t(`status.${manga.status}`)}</span></Stat>
          </dl>

          <ActionBar manga={manga} firstChapter={firstChapter} lastReadChapter={lastReadChapter} />

          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted">{t('detail.synopsis')}</h2>
            <p className={`max-w-3xl text-sm leading-relaxed text-fg/90 sm:text-base ${!expanded && long ? 'line-clamp-4' : ''}`}>{synopsis}</p>
            {long && (
              <button type="button" onClick={() => setExpanded((v) => !v)} className="text-sm font-semibold text-primary hover:underline" aria-expanded={expanded}>
                {expanded ? t('detail.less') : t('detail.more')}
              </button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Credit icon={<Users className="size-4" aria-hidden />} label={t('detail.authors')} values={manga.authors} />
            <Credit icon={<Brush className="size-4" aria-hidden />} label={t('detail.artists')} values={manga.artists} />
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted">{t('detail.genres')}</h2>
            <div className="flex flex-wrap gap-2">{manga.genres.map((g) => <GenreChip key={g} id={g} />)}</div>
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted">{t('detail.tags')}</h2>
            <div className="flex flex-wrap gap-2">{manga.tags.map((tag) => <TagChip key={tag} label={tag} />)}</div>
          </div>
          <p className="flex items-center gap-2 text-xs text-muted"><BookOpen className="size-3.5" aria-hidden />{t('common.updated')}: {new Date(manga.updatedAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-3.5">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 text-sm">{children}</dd>
    </div>
  );
}

function Credit({ icon, label, values }: { icon: React.ReactNode; label: string; values: string[] }) {
  return (
    <div className="space-y-1">
      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">{icon}{label}</p>
      <p className="text-sm font-semibold">{values.join(', ')}</p>
    </div>
  );
}
