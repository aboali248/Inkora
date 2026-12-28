import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Crosshair,
  Eye,
  Headphones,
  List,
  Settings2,
  SlidersHorizontal,
  Wind,
} from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import type { ReaderSettings } from '@/types/reader';
import type { StoryAmbienceProfile } from '@/services/seed/storyAmbience';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

interface ReaderTopBarProps {
  manga: Manga;
  chapter: Chapter;
  visible: boolean;
  dark: boolean;
  hasVoice: boolean;
  storyPlaying: boolean;
  storyPaused: boolean;
  ambience: StoryAmbienceProfile;
  ambientActive: boolean;
  ambientDucking: boolean;
  panel: string | null;
  settings: ReaderSettings;
  onToggleStoryPlay: () => void;
  onPanel: (p: 'chapters' | 'tools' | 'settings' | 'ambient') => void;
}

export function ReaderTopBar({
  manga,
  chapter,
  visible,
  dark,
  hasVoice,
  storyPlaying,
  storyPaused,
  ambience,
  ambientActive,
  ambientDucking,
  panel,
  settings,
  onToggleStoryPlay,
  onPanel,
}: ReaderTopBarProps) {
  const { t, lang, dir, toggleLang } = useLang();
  const Back = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const baseBtn = cn(
    'inline-flex h-9 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
    dark ? 'text-white/85 hover:bg-white/12 hover:text-white' : 'text-black/80 hover:bg-black/10 hover:text-black',
  );
  const iconBtn = cn(baseBtn, 'w-9');
  const pillBtn = cn(baseBtn, 'gap-1.5 whitespace-nowrap px-2.5 text-xs font-semibold');
  const activeBtn = 'bg-primary text-white hover:bg-primary/90 hover:text-white shadow-md shadow-primary/30';
  const autoScrolling = settings.mode === 'vertical' && settings.autoScroll !== 'off';
  const storyActiveNow = storyPlaying && !storyPaused;
  const toolsActive = panel === 'tools' || settings.focusMode || autoScrolling;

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

        {/* Generous title area — stays wide and legible on every screen */}
        <div className="min-w-0 flex-1 pe-1">
          <p className="truncate text-sm font-bold leading-tight">{pick(manga.title, lang)}</p>
          <p className={cn('mt-0.5 truncate text-[11px] leading-tight', dark ? 'text-white/60' : 'text-black/60')}>
            {t('common.chapter')} {formatNumber(chapter.number, lang)}
            {chapter.title ? ` · ${pick(chapter.title, lang)}` : ''}
          </p>
        </div>

        {/* Clean 5-button action cluster (4 on unvoiced stories) */}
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

          {/* Pure non-musical environmental soundscape picker button */}
          <button
            type="button"
            onClick={() => onPanel('ambient')}
            aria-expanded={panel === 'ambient'}
            aria-label={`${t('reader.ambientChoose')}: ${pick(ambience.label, lang)}`}
            title={`${t('reader.ambientChoose')} · ${pick(ambience.label, lang)}${ambientDucking ? ` (${t('reader.ambientDucking')})` : ''}`}
            className={cn(
              iconBtn,
              'relative',
              panel === 'ambient'
                ? activeBtn
                : settings.ambientEnabled && ambientActive
                  ? ambientDucking
                    ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/45 hover:bg-emerald-500/30'
                    : 'bg-teal-500/18 text-teal-300 ring-1 ring-teal-400/35 hover:bg-teal-500/28'
                  : settings.ambientEnabled
                    ? 'bg-teal-500/10 text-teal-200/80 ring-1 ring-teal-400/25 hover:bg-teal-500/22'
                    : dark
                      ? 'bg-white/8 text-white/55 hover:bg-white/15 hover:text-white'
                      : 'bg-black/6 text-black/50 hover:bg-black/12 hover:text-black',
            )}
          >
            <Wind className={cn('size-4 shrink-0', ambientDucking && 'opacity-70')} aria-hidden />
            {settings.ambientEnabled && (
              <span
                aria-hidden
                className={cn(
                  'absolute end-1.5 top-1.5 size-1.5 rounded-full',
                  !ambientActive
                    ? 'bg-white/60 animate-ping'
                    : ambientDucking
                      ? 'bg-amber-300 animate-pulse'
                      : 'bg-teal-400',
                )}
              />
            )}
          </button>

          {/* Grouped Reading Tools button: Focus Mode, 5s/8s/10s Timer, Voice Mute, Ambience, Auto-Scroll, Fullscreen, Hide */}
          <button
            type="button"
            onClick={() => onPanel('tools')}
            aria-expanded={panel === 'tools'}
            aria-label={t('reader.quickTools')}
            title={t('reader.quickTools')}
            className={cn(
              settings.focusMode && settings.focusInterval > 0 && !storyPlaying ? pillBtn : iconBtn,
              toolsActive
                ? activeBtn
                : dark
                  ? 'bg-white/8 hover:bg-white/15'
                  : 'bg-black/6 hover:bg-black/12',
            )}
          >
            {settings.focusMode ? (
              <Crosshair className="size-4 shrink-0" aria-hidden />
            ) : (
              <SlidersHorizontal className="size-4 shrink-0" aria-hidden />
            )}
            {settings.focusMode && settings.focusInterval > 0 && !storyPlaying && (
              <span className="text-[11px] font-bold tabular-nums">
                {t('reader.timerSec', { n: formatNumber(settings.focusInterval, lang) })}
              </span>
            )}
          </button>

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
