import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/Button';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';

interface EndOfChapterProps {
  manga: Manga;
  chapter: Chapter;
  next: Chapter | null;
  onNext: () => void;
  onBack: () => void;
}

export function EndOfChapter({ manga, chapter, next, onNext, onBack }: EndOfChapterProps) {
  const { t, lang, dir } = useLang();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  return (
    <div className="mx-auto my-10 w-full max-w-md rounded-3xl bg-white/5 p-8 text-center ring-1 ring-white/10 backdrop-blur animate-pop-in" role="region" aria-label={t('reader.endOfChapter')}>
      <CheckCircle2 className="mx-auto size-12 text-success" aria-hidden />
      <h2 className="mt-4 text-xl font-bold">{t('reader.endOfChapter')}</h2>
      <p className="mt-1 text-sm opacity-70">
        {pick(manga.title, lang)} · {t('common.chapter')} {formatNumber(chapter.number, lang)}
        {chapter.title ? ` — ${pick(chapter.title, lang)}` : ''}
      </p>
      <p className="mt-3 text-sm opacity-80">{next ? t('reader.endText') : t('reader.noNext')}</p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        {next ? (
          <Button variant="primary" onClick={onNext} icon={<Arrow className="size-4" aria-hidden />}>{t('reader.nextChapter')}</Button>
        ) : null}
        <Link to={`/manga/${manga.slug}`} onClick={onBack}>
          <Button variant="secondary" className="w-full" icon={<BookOpen className="size-4" aria-hidden />}>{t('reader.back')}</Button>
        </Link>
      </div>
    </div>
  );
}
