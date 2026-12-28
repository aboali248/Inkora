import {
  Crosshair,
  EyeOff,
  Maximize,
  Minimize,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react';
import type { AutoScrollSpeed, FocusInterval, ReaderSettings } from '@/types/reader';
import type { StoryAmbienceProfile } from '@/services/seed/storyAmbience';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

const FOCUS_INTERVALS: readonly FocusInterval[] = [0, 5, 8, 10];
const SCROLL_SPEEDS: readonly AutoScrollSpeed[] = ['off', 'slow', 'medium', 'fast'];
const AMBIENT_LEVELS = [25, 50, 75, 100] as const;

interface QuickToolsMenuProps {
  settings: ReaderSettings;
  hasVoice: boolean;
  ambience: StoryAmbienceProfile;
  ambientDucking: boolean;
  fullscreen: boolean;
  dark: boolean;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
  onFullscreen: () => void;
  onHide: () => void;
  onClose: () => void;
}

/** Compact popover grouping related reading & playback modes (Focus, Timer, Voice, Ambience, Auto-Scroll, View). */
export function QuickToolsMenu({
  settings,
  hasVoice,
  ambience,
  ambientDucking,
  fullscreen,
  dark,
  onUpdate,
  onFullscreen,
  onHide,
  onClose,
}: QuickToolsMenuProps) {
  const { t, lang } = useLang();
  const isVertical = settings.mode === 'vertical';

  const chip = (active: boolean) =>
    cn(
      'rounded-lg px-1.5 py-1 text-[10.5px] font-bold tabular-nums transition text-center',
      active
        ? 'btn-brand text-white'
        : dark
          ? 'bg-white/7 text-white/75 hover:bg-white/14 hover:text-white'
          : 'bg-black/5 text-black/75 hover:bg-black/10 hover:text-black',
    );

  const rowBtn = cn(
    'flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition',
    dark ? 'bg-white/6 text-white/85 hover:bg-white/12' : 'bg-black/5 text-black/80 hover:bg-black/10',
  );

  return (
    <div
      role="dialog"
      aria-label={t('reader.quickTools')}
      className={cn(
        'absolute end-3 top-15 z-[70] w-[226px] sm:w-[238px] max-w-[calc(100vw-1.5rem)] rounded-xl shadow-2xl animate-pop-in backdrop-blur-2xl',
        dark
          ? 'border border-white/12 bg-[#14121c]/95 text-white'
          : 'border border-black/10 bg-white/96 text-black',
      )}
    >
      <div className={cn('flex items-center justify-between border-b px-3 py-2', dark ? 'border-white/8' : 'border-black/8')}>
        <h2 className="inline-flex items-center gap-1.5 text-[11.5px] font-bold">
          <SlidersHorizontal className="size-3.5 text-primary" aria-hidden />
          {t('reader.quickTools')}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('a11y.close')}
          className="grid size-6 place-items-center rounded-lg opacity-70 transition hover:bg-current/10 hover:opacity-100"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>

      <div className="space-y-2.5 p-2.5">
        {/* Step-by-step Focus Mode + Timer */}
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onUpdate({ focusMode: !settings.focusMode })}
            aria-pressed={settings.focusMode}
            className={cn(
              rowBtn,
              settings.focusMode && 'bg-primary/20 text-primary ring-1 ring-primary/40 hover:bg-primary/25',
            )}
          >
            <span className="inline-flex items-center gap-1.5">
              <Crosshair className="size-3.5 shrink-0" aria-hidden />
              {t('reader.focusMode')}
            </span>
            <span className="text-[10px] font-extrabold uppercase">
              {settings.focusMode ? t('reader.focusOn') : t('reader.focusOff')}
            </span>
          </button>

          <div className="grid grid-cols-4 gap-1" role="group" aria-label={t('reader.focusTimer')}>
            {FOCUS_INTERVALS.map((sec) => (
              <button
                key={sec}
                type="button"
                aria-pressed={settings.focusMode && settings.focusInterval === sec}
                onClick={() => onUpdate({ focusMode: true, focusInterval: sec })}
                className={chip(settings.focusMode && settings.focusInterval === sec)}
              >
                {sec === 0 ? t('reader.timerManual') : t('reader.timerSec', { n: formatNumber(sec, lang) })}
              </button>
            ))}
          </div>
        </div>

        {/* Character Voice ON/OFF */}
        {hasVoice && (
          <button
            type="button"
            onClick={() => onUpdate({ voiceEnabled: !settings.voiceEnabled })}
            aria-pressed={settings.voiceEnabled}
            className={cn(
              rowBtn,
              settings.voiceEnabled && 'bg-primary/15 text-primary ring-1 ring-primary/35 hover:bg-primary/22',
            )}
          >
            <span className="inline-flex items-center gap-1.5">
              {settings.voiceEnabled ? <Volume2 className="size-3.5 shrink-0" aria-hidden /> : <VolumeX className="size-3.5 shrink-0" aria-hidden />}
              {t('reader.voice')}
            </span>
            <span className="text-[10px] font-extrabold uppercase">
              {settings.voiceEnabled ? t('reader.voiceOn') : t('reader.voiceOff')}
            </span>
          </button>
        )}

        {/* Pure Environmental Ambient Soundscape (No Music) + Auto-Ducking */}
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onUpdate({ ambientEnabled: !settings.ambientEnabled })}
            aria-pressed={settings.ambientEnabled}
            className={cn(
              rowBtn,
              settings.ambientEnabled && 'bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/35 hover:bg-teal-500/22',
            )}
          >
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <Wind className="size-3.5 shrink-0" aria-hidden />
              <span className="truncate">{t('reader.ambient')}</span>
            </span>
            <span className="shrink-0 text-[10px] font-extrabold uppercase">
              {settings.ambientEnabled ? t('reader.ambientOn') : t('reader.ambientOff')}
            </span>
          </button>

          <p className={cn('px-1 text-[10px] leading-snug', dark ? 'text-white/55' : 'text-black/55')}>
            {pick(ambience.label, lang)}
            {ambientDucking ? ` · ${t('reader.ambientDucking')}` : ''}
          </p>

          {settings.ambientEnabled && (
            <div className="grid grid-cols-4 gap-1" role="group" aria-label={t('reader.ambientVolume')}>
              {AMBIENT_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  aria-pressed={settings.ambientVolume === lvl}
                  onClick={() => onUpdate({ ambientVolume: lvl })}
                  className={chip(settings.ambientVolume === lvl)}
                >
                  {formatNumber(lvl, lang)}%
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Auto-Scroll (Vertical Mode) */}
        {isVertical && (
          <div className="space-y-1">
            <p className={cn('inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider', dark ? 'text-white/45' : 'text-black/45')}>
              <Play className="size-2.5" aria-hidden />
              {t('reader.autoScroll')}
            </p>
            <div className="grid grid-cols-4 gap-1" role="group" aria-label={t('reader.autoScroll')}>
              {SCROLL_SPEEDS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  aria-pressed={settings.autoScroll === spd}
                  onClick={() => onUpdate({ autoScroll: spd })}
                  className={chip(settings.autoScroll === spd)}
                >
                  {spd === 'off'
                    ? t('reader.scrollOff')
                    : spd === 'slow'
                      ? t('reader.scrollSlow')
                      : spd === 'medium'
                        ? t('reader.scrollMedium')
                        : t('reader.scrollFast')}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Display actions: Fullscreen + Hide Controls */}
        <div className={cn('grid grid-cols-2 gap-1.5 border-t pt-2', dark ? 'border-white/8' : 'border-black/8')}>
          <button
            type="button"
            onClick={() => {
              onFullscreen();
              onClose();
            }}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] font-semibold transition',
              dark ? 'bg-white/7 text-white/80 hover:bg-white/14' : 'bg-black/5 text-black/75 hover:bg-black/10',
            )}
          >
            {fullscreen ? <Minimize className="size-3.5 shrink-0" aria-hidden /> : <Maximize className="size-3.5 shrink-0" aria-hidden />}
            <span className="truncate">{fullscreen ? t('reader.exitFullscreen') : t('reader.fullscreen')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onHide();
            }}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] font-semibold transition',
              dark ? 'bg-white/7 text-white/80 hover:bg-white/14' : 'bg-black/5 text-black/75 hover:bg-black/10',
            )}
          >
            <EyeOff className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">{t('reader.hideControls')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
