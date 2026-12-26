import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Crosshair,
  Eye,
  EyeOff,
  Headphones,
  List,
  Maximize,
  Minimize,
  Pause,
  Play,
  Settings2,
  Volume2,
  VolumeX,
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
  hasVoice: boolean;
  storyPlaying: boolean;
  storyPaused: boolean;
  panel: string | null;
  settings: ReaderSettings;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
  onToggleStoryPlay: () => void;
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
  hasVoice,
  storyPlaying,
  storyPaused,
  panel,
  settings,
  onUpdate,
  onToggleStoryPlay,
  onPanel,
  onFullscreen,
  onHide,
}: ReaderTopBarProps) {
  const { t, lang, dir, toggleLang } = useLang();
  const Back = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const baseBtn = cn(
    'inline-flex h-9 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
    dark ? 'text-white/85 hover:bg-white/12 hover:text-white' : 'text-black/80 hover:bg-black/10 hover:text-black',
  );
  const iconBtn = cn(baseBtn, 'w-9');
  const pillBtn = cn(baseBtn, 'gap-1.5 whitespace-nowrap px-2.5 sm:px-3 text-xs font-semibold');
  const activeBtn = 'bg-primary text-white hover:bg-primary/90 hover:text-white shadow-md shadow-primary/30';
  const isVertical = settings.mode === 'vertical';
  const autoScrolling = isVertical && settings.autoScroll !== 'off';
  const storyActiveNow = storyPlaying && !storyPaused;

  return (
    <header className={cn('absolute inset-x-0 top-0 z-[65] transition-transform duration-300', visible ? 'translate-y-0' : '-translate-y-full')}>
      <div
        className={cn(
          'flex h-14 items-center gap-2 border-b px-2.5 sm:px-4 backdrop-blur-xl',
          dark ? 'border-white/10 bg-[#0d0c14]/85 text-white' : 'border-black/10 bg-white/90 text-black',
        )}
      >
        <Link to={`/manga/${manga.slug}`} aria-label={t('reader.back')} className={iconBtn}>
          <Back className="size-4.5" aria-hidden />
        </Link>

        <div className="min-w-0 flex-1 pe-1">
          <p className="truncate text-sm font-bold leading-tight">{pick(manga.title, lang)}</p>
          <p className={cn('mt-0.5 truncate text-[11px] leading-tight', dark ? 'text-white/60' : 'text-black/60')}>
            {t('common.chapter')} {formatNumber(chapter.number, lang)}
            {chapter.title ? ` · ${pick(chapter.title, lang)}` : ''}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {hasVoice && (
            <button
              type="button"
              onClick={onToggleStoryPlay}
              aria-pressed={storyPlaying}
              aria-label={storyActiveNow ? t('reader.pauseStory') : storyPlaying ? t('reader.resumeStory') : t('reader.playStory')}
              title={storyActiveNow ? t('reader.pauseStory') : storyPlaying ? t('reader.resumeStory') : t('reader.playStory')}
              className={cn(
                pillBtn,
                storyActiveNow
                  ? 'btn-brand text-white hover:opacity-95'
                  : storyPlaying
                    ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40 hover:bg-amber-500/30'
                    : dark
                      ? 'bg-primary/20 text-primary ring-1 ring-primary/35 hover:bg-primary/30 hover:text-white'
                      : 'bg-primary/12 text-primary ring-1 ring-primary/30 hover:bg-primary/20',
              )}
            >
              {storyActiveNow ? (
                <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden>
                  <span className="voice-bar" style={{ animationDelay: '0ms' }} />
                  <span className="voice-bar" style={{ animationDelay: '180ms' }} />
                  <span className="voice-bar" style={{ animationDelay: '360ms' }} />
                </span>
              ) : (
                <Headphones className="size-4 shrink-0" aria-hidden />
              )}
              <span className="hidden sm:inline">
                {storyActiveNow ? t('reader.pauseStory') : storyPlaying ? t('reader.resumeStory') : t('reader.playStory')}
              </span>
            </button>
          )}

          {hasVoice && (
            <button
              type="button"
              onClick={() => onUpdate({ voiceEnabled: !settings.voiceEnabled })}
              aria-pressed={settings.voiceEnabled}
              aria-label={settings.voiceEnabled ? t('reader.voiceOn') : t('reader.voiceOff')}
              title={settings.voiceEnabled ? t('reader.voiceOn') : t('reader.voiceOff')}
              className={cn(
                iconBtn,
                'hidden sm:inline-flex',
                !settings.voiceEnabled && 'opacity-50',
              )}
            >
              {settings.voiceEnabled ? <Volume2 className="size-4" aria-hidden /> : <VolumeX className="size-4" aria-hidden />}
            </button>
          )}

          <button
            type="button"
            onClick={() => onUpdate({ focusMode: !settings.focusMode })}
            aria-pressed={settings.focusMode}
            aria-label={t('reader.focusMode')}
            title={t('reader.focusMode')}
            className={cn(
              settings.focusMode && settings.focusInterval > 0 && !storyPlaying ? pillBtn : iconBtn,
              settings.focusMode && activeBtn,
            )}
          >
            <Crosshair className="size-4 shrink-0" aria-hidden />
            {settings.focusMode && settings.focusInterval > 0 && !storyPlaying && (
              <span className="text-[11px] font-bold tabular-nums">
                {t('reader.timerSec', { n: formatNumber(settings.focusInterval, lang) })}
              </span>
            )}
          </button>

          {isVertical && (
            <button
              type="button"
              onClick={() => onUpdate({ autoScroll: autoScrolling ? 'off' : 'slow' })}
              aria-pressed={autoScrolling}
              aria-label={autoScrolling ? t('reader.scrollPaused') : t('reader.autoScroll')}
              title={autoScrolling ? t('reader.scrollPaused') : t('reader.autoScroll')}
              className={cn(iconBtn, 'hidden md:inline-flex', autoScrolling && activeBtn)}
            >
              {autoScrolling ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            </button>
          )}

          <span className={cn('mx-0.5 hidden h-5 w-px sm:block', dark ? 'bg-white/15' : 'bg-black/15')} aria-hidden />

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t('nav.language')}
            title={t('nav.language')}
            className={cn(pillBtn, 'font-extrabold tracking-wide', dark ? 'bg-white/8 hover:bg-white/15' : 'bg-black/6 hover:bg-black/12')}
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>

          <button
            type="button"
            onClick={() => onPanel('chapters')}
            aria-expanded={panel === 'chapters'}
            aria-label={t('reader.chapters')}
            className={cn(
              pillBtn,
              panel === 'chapters'
                ? activeBtn
                : dark
                  ? 'bg-white/8 hover:bg-white/15'
                  : 'bg-black/6 hover:bg-black/12',
            )}
          >
            <List className="size-4 shrink-0" aria-hidden />
            <span className="hidden md:inline">{t('reader.chapters')}</span>
            <ChevronDown className={cn('size-3.5 shrink-0 opacity-75 transition-transform duration-200', panel === 'chapters' && 'rotate-180')} aria-hidden />
          </button>

          <button
            type="button"
            onClick={() => onPanel('settings')}
            aria-expanded={panel === 'settings'}
            aria-label={t('reader.settings')}
            title={t('reader.settings')}
            className={cn(iconBtn, panel === 'settings' && activeBtn)}
          >
            <Settings2 className="size-4.5" aria-hidden />
          </button>

          <button
            type="button"
            onClick={onFullscreen}
            aria-label={fullscreen ? t('reader.exitFullscreen') : t('reader.fullscreen')}
            title={fullscreen ? t('reader.exitFullscreen') : t('reader.fullscreen')}
            className={cn(iconBtn, 'hidden sm:inline-flex')}
          >
            {fullscreen ? <Minimize className="size-4.5" aria-hidden /> : <Maximize className="size-4.5" aria-hidden />}
          </button>

          <button
            type="button"
            onClick={onHide}
            aria-label={t('reader.hideControls')}
            title={t('reader.hideControls')}
            className={iconBtn}
          >
            <EyeOff className="size-4.5" aria-hidden />
          </button>
        </div>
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
      className={cn(
        'absolute bottom-4 start-1/2 z-[65] grid size-11 -translate-x-1/2 place-items-center rounded-full shadow-xl backdrop-blur rtl:translate-x-1/2',
        dark ? 'bg-black/75 text-white ring-1 ring-white/15' : 'bg-white/90 text-black ring-1 ring-black/10',
      )}
    >
      <Eye className="size-5" aria-hidden />
    </button>
  );
}
