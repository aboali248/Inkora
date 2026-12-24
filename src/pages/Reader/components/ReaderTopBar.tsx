import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Eye, EyeOff, List, Maximize, Minimize, Settings2 } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

interface ReaderTopBarProps {
  manga: Manga;
  chapter: Chapter;
  visible: boolean;
  dark: boolean;
  fullscreen: boolean;
  panel: string | null;
  onPanel: (p: 'chapters' | 'settings') => void;
  onFullscreen: () => void;
  onHide: () => void;
}

export function ReaderTopBar({ manga, chapter, visible, dark, fullscreen, panel, onPanel, onFullscreen, onHide }: ReaderTopBarProps) {
  const { t, lang, dir, toggleLang } = useLang();
  const Back = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const btn = cn('grid size-10 shrink-0 place-items-center rounded-xl transition', dark ? 'text-white/85 hover:bg-white/10' : 'text-black/80 hover:bg-black/10');
  return (
    <header className={cn('absolute inset-x-0 top-0 z-[65] transition-transform duration-300', visible ? 'translate-y-0' : '-translate-y-full')}>
      <div className={cn('flex items-center gap-2 px-3 py-2.5 backdrop-blur-xl', dark ? 'bg-black/70 text-white' : 'bg-white/80 text-black')}>
        <Link to={`/manga/${manga.slug}`} aria-label={t('reader.back')} className={btn}>
          <Back className="size-5" aria-hidden />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{pick(manga.title, lang)}</p>
          <p className={cn('truncate text-xs', dark ? 'text-white/60' : 'text-black/60')}>{t('common.chapter')} {formatNumber(chapter.number, lang)}</p>
        </div>
        <button type="button" onClick={toggleLang} aria-label={t('nav.language')} className={cn(btn, 'w-auto px-3 text-xs font-extrabold tracking-wide')}>
          {lang === 'ar' ? 'EN' : 'عربي'}
        </button>
        <button type="button" onClick={() => onPanel('chapters')} aria-expanded={panel === 'chapters'} aria-label={t('reader.chapters')} className={cn(btn, 'w-auto px-3 gap-1.5 text-sm font-semibold')}>
          <List className="size-4" aria-hidden />
          <span className="hidden sm:inline">{t('reader.chapters')}</span>
          <ChevronDown className="size-3.5 opacity-70" aria-hidden />
        </button>
        <button type="button" onClick={() => onPanel('settings')} aria-expanded={panel === 'settings'} aria-label={t('reader.settings')} className={btn}>
          <Settings2 className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={onFullscreen} aria-label={fullscreen ? t('reader.exitFullscreen') : t('reader.fullscreen')} className={cn(btn, 'hidden sm:grid')}>
          {fullscreen ? <Minimize className="size-5" aria-hidden /> : <Maximize className="size-5" aria-hidden />}
        </button>
        <button type="button" onClick={onHide} aria-label={t('reader.hideControls')} className={btn}>
          <EyeOff className="size-5" aria-hidden />
        </button>
      </div>
    </header>
  );
}

export function ShowControlsButton({ onShow, dark }: { onShow: () => void; dark: boolean }) {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={onShow}
      aria-label={t('reader.showControls')}
      className={cn('absolute bottom-4 start-1/2 z-[65] grid size-11 -translate-x-1/2 place-items-center rounded-full shadow-xl backdrop-blur', dark ? 'bg-black/70 text-white' : 'bg-white/90 text-black')}
    >
      <Eye className="size-5" aria-hidden />
    </button>
  );
}
