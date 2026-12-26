import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Crosshair,
  Eye,
  EyeOff,
  List,
  Maximize,
  MessageSquare,
  MessageSquareOff,
  Minimize,
  Pause,
  Play,
  Settings2,
} from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import type { ReaderSettings } from '@/types/reader';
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
  settings: ReaderSettings;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
  onPanel: (p: 'chapters' | 'settings') => void;
  onFullscreen: () => void;
  onHide: () => void;
}

export function ReaderTopBar({
  manga,
  chapter,
  visible,
  dark,
  fullscreen,
  panel,
  settings,
  onUpdate,
  onPanel,
  onFullscreen,
  onHide,
}: ReaderTopBarProps) {
  const { t, lang, dir, toggleLang } = useLang();
  const Back = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const btn = cn(
    'grid size-9 sm:size-10 shrink-0 place-items-center rounded-xl transition',
    dark ? 'text-white/85 hover:bg-white/10' : 'text-black/80 hover:bg-black/10',
  );
  const activeBtn = 'bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/30';
  const isVertical = settings.mode === 'vertical';
  const autoScrolling = isVertical && settings.autoScroll !== 'off';

  return (
    <header className={cn('absolute inset-x-0 top-0 z-[65] transition-transform duration-300', visible ? 'translate-y-0' : '-translate-y-full')}>
      <div className={cn('flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3 py-2.5 backdrop-blur-xl', dark ? 'bg-black/75 text-white' : 'bg-white/85 text-black')}>
        <Link to={`/manga/${manga.slug}`} aria-label={t('reader.back')} className={btn}>
          <Back className="size-5" aria-hidden />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{pick(manga.title, lang)}</p>
          <p className={cn('truncate text-xs', dark ? 'text-white/60' : 'text-black/60')}>
            {t('common.chapter')} {formatNumber(chapter.number, lang)}
            {chapter.title ? ` · ${pick(chapter.title, lang)}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onUpdate({ showBubbles: !settings.showBubbles })}
          aria-pressed={!settings.showBubbles}
          aria-label={settings.showBubbles ? t('reader.hideBubbles') : t('reader.showBubbles')}
          title={settings.showBubbles ? t('reader.hideBubbles') : t('reader.showBubbles')}
          className={cn(btn, !settings.showBubbles && activeBtn)}
        >
          {settings.showBubbles ? <MessageSquare className="size-4.5" aria-hidden /> : <MessageSquareOff className="size-4.5" aria-hidden />}
        </button>

        {settings.showBubbles && (
          <button
            type="button"
            onClick={() => onUpdate({ focusMode: !settings.focusMode })}
            aria-pressed={settings.focusMode}
            aria-label={t('reader.focusMode')}
            title={t('reader.focusMode')}
            className={cn(btn, settings.focusMode && activeBtn)}
          >
            <Crosshair className="size-4.5" aria-hidden />
          </button>
        )}

        {isVertical && (
          <button
            type="button"
            onClick={() => onUpdate({ autoScroll: autoScrolling ? 'off' : 'slow' })}
            aria-pressed={autoScrolling}
            aria-label={autoScrolling ? t('reader.scrollPaused') : t('reader.autoScroll')}
            title={autoScrolling ? t('reader.scrollPaused') : t('reader.autoScroll')}
            className={cn(btn, autoScrolling && activeBtn)}
          >
            {autoScrolling ? <Pause className="size-4.5" aria-hidden /> : <Play className="size-4.5" aria-hidden />}
          </button>
        )}

        <button type="button" onClick={toggleLang} aria-label={t('nav.language')} className={cn(btn, 'w-auto px-2.5 text-xs font-extrabold tracking-wide')}>
          {lang === 'ar' ? 'EN' : 'عربي'}
        </button>
        <button type="button" onClick={() => onPanel('chapters')} aria-expanded={panel === 'chapters'} aria-label={t('reader.chapters')} className={cn(btn, 'w-auto px-2.5 sm:px-3 gap-1.5 text-sm font-semibold')}>
          <List className="size-4" aria-hidden />
          <span className="hidden md:inline">{t('reader.chapters')}</span>
          <ChevronDown className="size-3.5 opacity-70" aria-hidden />
        </button>
        <button type="button" onClick={() => onPanel('settings')} aria-expanded={panel === 'settings'} aria-label={t('reader.settings')} className={cn(btn, panel === 'settings' && activeBtn)}>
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
