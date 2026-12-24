import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Chapter } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

interface ReaderBottomBarProps {
  index: number;
  total: number;
  visible: boolean;
  dark: boolean;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  onSeek: (index: number) => void;
}

export function ReaderBottomBar({ index, total, visible, dark, prevChapter, nextChapter, onSeek }: ReaderBottomBarProps) {
  const { t, lang, dir } = useLang();
  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const pct = total ? Math.round(((index + 1) / total) * 100) : 0;
  const navBtn = (enabled: boolean) =>
    cn('inline-flex h-10 shrink-0 items-center gap-1 rounded-xl px-3 text-sm font-semibold transition', enabled ? dark ? 'hover:bg-white/10' : 'hover:bg-black/10' : 'pointer-events-none opacity-30');
  return (
    <footer className={cn('absolute inset-x-0 bottom-0 z-[65] transition-transform duration-300', visible ? 'translate-y-0' : 'translate-y-full')}>
      <div className={cn('space-y-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl', dark ? 'bg-black/75 text-white' : 'bg-white/85 text-black')}>
        <div className="flex items-center gap-2">
          {prevChapter ? (
            <Link to={`/read/${prevChapter.id}`} aria-label={t('reader.prevChapter')} className={navBtn(true)}>
              <PrevIcon className="size-4" aria-hidden /><span className="hidden sm:inline">{t('reader.prevChapter')}</span>
            </Link>
          ) : (
            <span className={navBtn(false)} aria-disabled="true"><PrevIcon className="size-4" aria-hidden /><span className="hidden sm:inline">{t('reader.prevChapter')}</span></span>
          )}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <input
              type="range"
              min={1}
              max={Math.max(1, total)}
              value={index + 1}
              onChange={(e) => onSeek(Number(e.target.value) - 1)}
              aria-label={t('reader.progress')}
              aria-valuetext={t('a11y.progress', { n: pct })}
              className="reader-range h-1.5 w-full cursor-pointer appearance-none rounded-full"
              style={{ background: `linear-gradient(to ${dir === 'rtl' ? 'left' : 'right'}, #B58AFF ${pct}%, rgba(127,127,127,0.3) ${pct}%)` }}
            />
            <span className="w-24 shrink-0 text-center text-xs font-semibold tabular-nums">
              {formatNumber(index + 1, lang)} / {formatNumber(total, lang)}
            </span>
          </div>
          {nextChapter ? (
            <Link to={`/read/${nextChapter.id}`} aria-label={t('reader.nextChapter')} className={navBtn(true)}>
              <span className="hidden sm:inline">{t('reader.nextChapter')}</span><NextIcon className="size-4" aria-hidden />
            </Link>
          ) : (
            <span className={navBtn(false)} aria-disabled="true"><span className="hidden sm:inline">{t('reader.nextChapter')}</span><NextIcon className="size-4" aria-hidden /></span>
          )}
        </div>
      </div>
    </footer>
  );
}
