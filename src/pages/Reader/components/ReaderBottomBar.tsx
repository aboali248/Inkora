import { useCallback, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Headphones, Pause, Play, Timer, Volume2, VolumeX, X } from 'lucide-react';
import type { Chapter } from '@/types/manga';
import type { FocusInterval } from '@/types/reader';
import type { SpeakerProfile } from '@/services/seed/storyVoices';
import { useLang } from '@/contexts/LanguageContext';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

const FOCUS_INTERVALS: readonly FocusInterval[] = [0, 5, 8, 10];

export interface BottomFocusBarState {
  currentNumber: number;
  totalBubbles: number;
  hasVoice: boolean;
  voiceEnabled: boolean;
  storyPlaying: boolean;
  storyPaused: boolean;
  activeSpeaker: SpeakerProfile | null;
  activeHasClip: boolean;
  activeIsSpeaking: boolean;
  focusInterval: FocusInterval;
  focusPaused: boolean;
  progressPct: number;
  showProgress: boolean;
  onPrevBubble: () => void;
  onNextBubble: () => void;
  onToggleStoryPlay: () => void;
  onReplaySpeaker: () => void;
  onSelectInterval: (sec: FocusInterval) => void;
  onToggleFocusPause: () => void;
  onClose: () => void;
}

interface ReaderBottomBarProps {
  index: number;
  total: number;
  visible: boolean;
  dark: boolean;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  onSeek: (index: number) => void;
  focusBar?: BottomFocusBarState | null;
}

export function ReaderBottomBar({
  index,
  total,
  visible,
  dark,
  prevChapter,
  nextChapter,
  onSeek,
  focusBar = null,
}: ReaderBottomBarProps) {
  const { t, lang, dir } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  const safeTotal = Math.max(1, total);
  const safeIndex = Math.min(Math.max(index, 0), safeTotal - 1);
  // Exact 0%..100% slider alignment so thumb center and filled track ALWAYS match in both LTR and RTL.
  const sliderPct = safeTotal > 1 ? (safeIndex / (safeTotal - 1)) * 100 : 100;
  const readPct = Math.round(((safeIndex + 1) / safeTotal) * 100);
  const showTicks = safeTotal > 1 && safeTotal <= 25;

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el || safeTotal <= 1) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const raw = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const ratio = dir === 'rtl' ? 1 - raw : raw;
      const target = Math.round(ratio * (safeTotal - 1));
      if (target !== safeIndex) onSeek(target);
    },
    [dir, onSeek, safeIndex, safeTotal],
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (safeTotal <= 1) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    seekFromClientX(e.clientX);
  };

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (safeTotal <= 1) return;
    const stepForward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const stepBack = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === stepForward || e.key === 'ArrowUp') {
      e.preventDefault();
      onSeek(Math.min(safeTotal - 1, safeIndex + 1));
    } else if (e.key === stepBack || e.key === 'ArrowDown') {
      e.preventDefault();
      onSeek(Math.max(0, safeIndex - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSeek(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      onSeek(safeTotal - 1);
    }
  };

  const compactNav = Boolean(focusBar);
  const navBtn = (enabled: boolean) =>
    cn(
      'inline-flex h-8 sm:h-9 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl text-xs font-semibold transition',
      compactNav ? 'px-2 lg:px-2.5' : 'px-2.5 sm:px-3 sm:text-sm',
      enabled
        ? dark
          ? 'bg-white/8 text-white/90 hover:bg-white/15 hover:text-white'
          : 'bg-black/6 text-black/85 hover:bg-black/12 hover:text-black'
        : 'pointer-events-none opacity-30',
    );

  const cycleTimer = () => {
    if (!focusBar) return;
    const curIdx = FOCUS_INTERVALS.indexOf(focusBar.focusInterval);
    const nextSec = FOCUS_INTERVALS[(curIdx + 1) % FOCUS_INTERVALS.length] ?? 0;
    focusBar.onSelectInterval(nextSec);
  };

  return (
    <footer
      className={cn(
        'absolute inset-x-0 bottom-0 z-[65] transition-transform duration-300',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      {/* Ultra-slim 2px integrated audio/timer progress hairline on top edge — zero extra height */}
      {focusBar?.showProgress && (
        <div className={cn('h-[2px] w-full overflow-hidden', dark ? 'bg-white/10' : 'bg-black/10')}>
          <div
            style={{
              width: `${focusBar.progressPct}%`,
              ...(focusBar.storyPlaying && focusBar.activeSpeaker
                ? { backgroundColor: focusBar.activeSpeaker.color }
                : undefined),
            }}
            className={cn(
              'h-full transition-[width] duration-150 ease-linear',
              !(focusBar.storyPlaying && focusBar.activeSpeaker) &&
                (dir === 'rtl'
                  ? 'bg-gradient-to-l from-primary to-accent'
                  : 'bg-gradient-to-r from-primary to-accent'),
            )}
          />
        </div>
      )}

      <div
        className={cn(
          'border-t px-2 sm:px-3.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl',
          dark ? 'border-white/10 bg-[#0d0c14]/88 text-white' : 'border-black/10 bg-white/92 text-black',
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-1.5 sm:gap-2.5">
          {/* Prev Chapter */}
          {prevChapter ? (
            <Link to={`/read/${prevChapter.id}`} aria-label={t('reader.prevChapter')} title={t('reader.prevChapter')} className={navBtn(true)}>
              <PrevIcon className="size-4 shrink-0" aria-hidden />
              <span className={compactNav ? 'hidden lg:inline' : 'hidden sm:inline'}>{t('reader.prevChapter')}</span>
            </Link>
          ) : (
            <span className={navBtn(false)} aria-disabled="true">
              <PrevIcon className="size-4 shrink-0" aria-hidden />
              <span className={compactNav ? 'hidden lg:inline' : 'hidden sm:inline'}>{t('reader.prevChapter')}</span>
            </span>
          )}

          {/* Cross-browser precision RTL + LTR page progress slider */}
          <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2.5">
            <div
              dir={dir}
              role="slider"
              tabIndex={safeTotal > 1 ? 0 : -1}
              aria-label={t('reader.progress')}
              aria-valuemin={1}
              aria-valuemax={safeTotal}
              aria-valuenow={safeIndex + 1}
              aria-valuetext={`${t('common.page')} ${formatNumber(safeIndex + 1, lang)} / ${formatNumber(safeTotal, lang)} (${t('a11y.progress', { n: readPct })})`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
              onKeyDown={onSliderKeyDown}
              className={cn(
                'group/slider relative flex h-8 sm:h-9 min-w-[48px] flex-1 touch-none select-none items-center rounded-xl px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                safeTotal > 1 ? 'cursor-pointer' : 'cursor-default',
              )}
            >
              <div ref={trackRef} className={cn('relative h-1.5 sm:h-2 w-full rounded-full', dark ? 'bg-white/15' : 'bg-black/15')}>
                <div
                  style={{ width: `${sliderPct}%` }}
                  className={cn(
                    'absolute inset-y-0 start-0 rounded-full transition-[width] duration-150 ease-out',
                    dir === 'rtl'
                      ? 'bg-gradient-to-l from-primary to-accent'
                      : 'bg-gradient-to-r from-primary to-accent',
                  )}
                />

                {showTicks &&
                  Array.from({ length: safeTotal }, (_, i) => {
                    const tickPct = (i / (safeTotal - 1)) * 100;
                    const passed = i <= safeIndex;
                    return (
                      <span
                        key={i}
                        aria-hidden
                        style={{ insetInlineStart: `${tickPct}%` }}
                        className={cn(
                          'pointer-events-none absolute top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full rtl:translate-x-1/2',
                          passed ? 'bg-white/80' : dark ? 'bg-white/30' : 'bg-black/25',
                        )}
                      />
                    );
                  })}

                <span
                  aria-hidden
                  style={{ insetInlineStart: `${sliderPct}%` }}
                  className={cn(
                    'pointer-events-none absolute top-1/2 size-3.5 sm:size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_3px_rgba(181,138,255,0.68),0_2px_8px_rgba(0,0,0,0.45)] transition-[inset-inline-start,scale] duration-150 ease-out group-hover/slider:scale-115 group-active/slider:scale-125 rtl:translate-x-1/2',
                    !dark && 'shadow-[0_0_0_3px_rgba(122,69,217,0.55),0_2px_6px_rgba(0,0,0,0.25)]',
                  )}
                />
              </div>
            </div>

            {/* Compact localized page counter */}
            <span
              className={cn(
                'inline-flex h-7 shrink-0 items-center justify-center rounded-lg px-2 text-[11px] sm:text-xs font-bold tabular-nums',
                compactNav ? 'hidden sm:inline-flex min-w-[3.25rem]' : 'min-w-[3.75rem]',
                dark ? 'bg-white/10 text-white/90' : 'bg-black/8 text-black/85',
              )}
            >
              {formatNumber(safeIndex + 1, lang)} / {formatNumber(safeTotal, lang)}
            </span>
          </div>

          {/* Sleek inline Focus / Story Playback dock — right beside the progress bar, zero floating overlay, zero extra height */}
          {focusBar && (
            <div
              data-focus-bar="true"
              className={cn(
                'flex h-8 sm:h-9 shrink-0 flex-nowrap items-center gap-1 rounded-xl border px-1.5',
                dark
                  ? 'border-primary/35 bg-[#191625]/95 text-white'
                  : 'border-primary/30 bg-primary/[0.06] text-black',
              )}
            >
              <button
                type="button"
                onClick={focusBar.onPrevBubble}
                aria-label={t('reader.focusPrev')}
                className="grid size-6 sm:size-7 shrink-0 place-items-center rounded-lg transition hover:bg-primary/20"
              >
                <PrevIcon className="size-3.5" aria-hidden />
              </button>

              {focusBar.hasVoice && (
                <button
                  type="button"
                  onClick={focusBar.onToggleStoryPlay}
                  aria-label={
                    focusBar.storyPlaying && !focusBar.storyPaused
                      ? t('reader.pauseStory')
                      : focusBar.storyPlaying
                        ? t('reader.resumeStory')
                        : t('reader.playStory')
                  }
                  title={
                    focusBar.storyPlaying && !focusBar.storyPaused
                      ? t('reader.pauseStory')
                      : focusBar.storyPlaying
                        ? t('reader.resumeStory')
                        : t('reader.playStory')
                  }
                  className={cn(
                    'grid size-6 sm:size-7 shrink-0 place-items-center rounded-lg transition',
                    focusBar.storyPlaying && !focusBar.storyPaused
                      ? 'btn-brand text-white'
                      : focusBar.storyPlaying
                        ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                        : 'bg-primary/20 text-primary hover:bg-primary/30',
                  )}
                >
                  {focusBar.storyPlaying && !focusBar.storyPaused ? (
                    <Pause className="size-3.5" aria-hidden />
                  ) : focusBar.storyPlaying ? (
                    <Play className="size-3.5" aria-hidden />
                  ) : (
                    <Headphones className="size-3.5" aria-hidden />
                  )}
                </button>
              )}

              <span className="px-0.5 text-[11px] sm:text-xs font-extrabold tabular-nums whitespace-nowrap">
                {formatNumber(focusBar.currentNumber, lang)}/{formatNumber(focusBar.totalBubbles, lang)}
              </span>

              <button
                type="button"
                onClick={focusBar.onNextBubble}
                aria-label={t('reader.focusNext')}
                className="grid size-6 sm:size-7 shrink-0 place-items-center rounded-lg bg-primary text-white transition hover:bg-primary/90"
              >
                <NextIcon className="size-3.5" aria-hidden />
              </button>

              {/* Compact character pill + live equalizer */}
              {focusBar.activeSpeaker && focusBar.activeHasClip && (
                <>
                  <span className={cn('mx-0.5 h-4 w-px shrink-0', dark ? 'bg-white/15' : 'bg-black/15')} aria-hidden />
                  <button
                    type="button"
                    onClick={focusBar.onReplaySpeaker}
                    aria-label={focusBar.activeIsSpeaking ? t('reader.voiceStop') : t('reader.voicePlay')}
                    title={focusBar.activeSpeaker.name[lang]}
                    className={cn(
                      'inline-flex h-6 sm:h-7 shrink-0 items-center gap-1.5 rounded-lg px-1.5 sm:px-2 text-[11px] font-bold transition',
                      dark ? 'bg-white/8 hover:bg-white/15' : 'bg-black/6 hover:bg-black/12',
                    )}
                  >
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: focusBar.activeSpeaker.color }}
                      aria-hidden
                    />
                    <span className="hidden md:inline max-w-20 truncate">{focusBar.activeSpeaker.name[lang]}</span>
                    {focusBar.activeIsSpeaking ? (
                      <span className="inline-flex h-2.5 items-end gap-[1.5px] text-primary" aria-hidden>
                        <span className="voice-bar" style={{ animationDelay: '0ms' }} />
                        <span className="voice-bar" style={{ animationDelay: '180ms' }} />
                        <span className="voice-bar" style={{ animationDelay: '360ms' }} />
                      </span>
                    ) : focusBar.voiceEnabled ? (
                      <Volume2 className="size-3.5 opacity-75" aria-hidden />
                    ) : (
                      <VolumeX className="size-3.5 opacity-55" aria-hidden />
                    )}
                  </button>
                </>
              )}

              {/* Compact step-by-step timer selector when NOT in continuous Story Audio Mode */}
              {!focusBar.storyPlaying && (
                <>
                  <span className={cn('mx-0.5 h-4 w-px shrink-0', dark ? 'bg-white/15' : 'bg-black/15')} aria-hidden />

                  {/* Single-pill cycler on small/medium viewports so the bar never overflows or wraps */}
                  <button
                    type="button"
                    onClick={cycleTimer}
                    aria-label={t('reader.focusTimer')}
                    title={t('reader.focusTimer')}
                    className={cn(
                      'inline-flex xl:hidden h-6 shrink-0 items-center gap-1 rounded-md px-1.5 text-[10.5px] font-bold tabular-nums transition',
                      focusBar.focusInterval > 0
                        ? 'bg-primary text-white shadow-sm shadow-primary/35'
                        : dark
                          ? 'bg-white/8 text-white/80 hover:bg-white/15'
                          : 'bg-black/6 text-black/75 hover:bg-black/12',
                    )}
                  >
                    <Timer className="size-3 shrink-0" aria-hidden />
                    <span>
                      {focusBar.focusInterval === 0
                        ? t('reader.timerManual')
                        : t('reader.timerSec', { n: formatNumber(focusBar.focusInterval, lang) })}
                    </span>
                  </button>

                  {/* Full inline Manual / 5s / 8s / 10s chips on wide screens */}
                  <div className="hidden xl:flex items-center gap-1" role="group" aria-label={t('reader.focusTimer')}>
                    {FOCUS_INTERVALS.map((sec) => {
                      const active = focusBar.focusInterval === sec;
                      return (
                        <button
                          key={sec}
                          type="button"
                          aria-pressed={active}
                          onClick={() => focusBar.onSelectInterval(sec)}
                          className={cn(
                            'h-6 rounded-md px-1.5 text-[10.5px] font-bold tabular-nums transition',
                            active
                              ? 'bg-primary text-white shadow-sm shadow-primary/40'
                              : dark
                                ? 'bg-white/8 text-white/75 hover:bg-white/15 hover:text-white'
                                : 'bg-black/6 text-black/70 hover:bg-black/12 hover:text-black',
                          )}
                        >
                          {sec === 0 ? t('reader.timerManual') : t('reader.timerSec', { n: formatNumber(sec, lang) })}
                        </button>
                      );
                    })}
                  </div>

                  {focusBar.focusInterval > 0 && (
                    <button
                      type="button"
                      onClick={focusBar.onToggleFocusPause}
                      aria-label={focusBar.focusPaused ? t('reader.timerPlay') : t('reader.timerPause')}
                      title={focusBar.focusPaused ? t('reader.timerPlay') : t('reader.timerPause')}
                      className={cn(
                        'grid size-6 shrink-0 place-items-center rounded-md transition',
                        focusBar.focusPaused
                          ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                          : dark
                            ? 'bg-white/10 text-white hover:bg-white/20'
                            : 'bg-black/8 text-black hover:bg-black/15',
                      )}
                    >
                      {focusBar.focusPaused ? <Play className="size-3" aria-hidden /> : <Pause className="size-3" aria-hidden />}
                    </button>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={focusBar.onClose}
                aria-label={focusBar.storyPlaying ? t('reader.stopStory') : t('a11y.close')}
                title={focusBar.storyPlaying ? t('reader.stopStory') : t('a11y.close')}
                className="grid size-6 shrink-0 place-items-center rounded-lg opacity-65 transition hover:bg-current/10 hover:opacity-100"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            </div>
          )}

          {/* Next Chapter */}
          {nextChapter ? (
            <Link to={`/read/${nextChapter.id}`} aria-label={t('reader.nextChapter')} title={t('reader.nextChapter')} className={navBtn(true)}>
              <span className={compactNav ? 'hidden lg:inline' : 'hidden sm:inline'}>{t('reader.nextChapter')}</span>
              <NextIcon className="size-4 shrink-0" aria-hidden />
            </Link>
          ) : (
            <span className={navBtn(false)} aria-disabled="true">
              <span className={compactNav ? 'hidden lg:inline' : 'hidden sm:inline'}>{t('reader.nextChapter')}</span>
              <NextIcon className="size-4 shrink-0" aria-hidden />
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
