import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '@/contexts/LanguageContext';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

/** Module-level guard so fresh visits & reloads play the splash once, while in-app navigation stays instant. */
let hasShownHomeLoader = false;

interface HomeLoaderProps {
  /** Hero/cover image URLs to warm up while the splash animates. */
  preloadSrcs?: string[];
  storyCount: number;
  chapterCount: number;
}

const MIN_DURATION_MS = 1250;
const MAX_DURATION_MS = 1750;
const FADE_OUT_MS = 420;

export function HomeLoader({ preloadSrcs = [], storyCount, chapterCount }: HomeLoaderProps) {
  const { t, lang } = useLang();
  const [visible, setVisible] = useState(() => !hasShownHomeLoader);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const preloadRef = useRef(preloadSrcs);
  preloadRef.current = preloadSrcs;

  const dismiss = useCallback(() => {
    hasShownHomeLoader = true;
    setProgress(100);
    setLeaving(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let cancelled = false;
    let assetsReady = false;
    let minElapsed = false;

    const tryFinish = () => {
      if (!cancelled && assetsReady && minElapsed) dismiss();
    };

    // Warm up the brand logo and primary hero artwork in parallel.
    const urls = Array.from(new Set(['/logo.webp', ...preloadRef.current.filter(Boolean)]));
    Promise.all(
      urls.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(() => {
      assetsReady = true;
      tryFinish();
    });

    // Smooth ease-out progress animation.
    const start = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      if (cancelled) return;
      const ratio = Math.min(1, (now - start) / MIN_DURATION_MS);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress((prev) => Math.max(prev, Math.min(assetsReady ? 100 : 94, Math.round(eased * 100))));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        minElapsed = true;
        tryFinish();
      }
    };
    rafId = requestAnimationFrame(tick);

    // Hard safety cap so slow networks never stall the Home page.
    const hardCap = window.setTimeout(dismiss, MAX_DURATION_MS);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(hardCap);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, dismiss]);

  useEffect(() => {
    if (!leaving) return;
    const id = window.setTimeout(() => setVisible(false), FADE_OUT_MS);
    return () => window.clearTimeout(id);
  }, [leaving]);

  if (!visible) return null;

  const statusText =
    progress >= 96
      ? t('loader.ready')
      : progress >= 42
        ? t('loader.stories', {
            stories: formatNumber(storyCount, lang),
            chapters: formatNumber(chapterCount, lang),
          })
        : t('loader.preparing');

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t('common.loading')}
      className={cn(
        'fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-bg px-6 text-fg transition-all duration-500 ease-out',
        leaving ? 'pointer-events-none scale-[1.03] opacity-0' : 'scale-100 opacity-100',
      )}
    >
      {/* Ambient radial glow orbs */}
      <div
        aria-hidden
        className="animate-orbit-pulse pointer-events-none absolute -top-28 start-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-[110px] rtl:translate-x-1/2"
      />
      <div
        aria-hidden
        className="animate-orbit-pulse pointer-events-none absolute -bottom-32 start-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/18 blur-[120px] rtl:translate-x-1/2"
        style={{ animationDelay: '1.1s' }}
      />

      {/* Subtle manga halftone dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Centerpiece emblem + orbital rings */}
      <div className="relative flex flex-col items-center text-center">
        <div className="relative mb-7 flex size-36 items-center justify-center sm:size-40">
          {/* Outer celestial ring */}
          <div
            aria-hidden
            className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-primary/40"
          />
          {/* Inner gradient crescent ring */}
          <div
            aria-hidden
            className="animate-spin-reverse absolute inset-2.5 rounded-full border-2 border-transparent border-t-primary border-e-accent/80"
          />
          {/* Soft backlit halo */}
          <div
            aria-hidden
            className="animate-orbit-pulse absolute inset-5 rounded-full bg-gradient-to-tr from-primary/35 via-accent/25 to-transparent blur-xl"
          />
          {/* Crisp transparent MangaVerse logo */}
          <img
            src="/logo.webp"
            alt={t('brand.name')}
            width={112}
            height={112}
            draggable={false}
            className="animate-float-logo relative z-10 size-24 object-contain drop-shadow-[0_10px_28px_rgba(181,138,255,0.55)] sm:size-28"
          />
        </div>

        {/* Brand wordmark & tagline */}
        <h2 className="text-gradient text-3xl font-black tracking-tight sm:text-4xl">
          {t('brand.name')}
        </h2>
        <p className="mt-1.5 text-sm font-medium text-muted sm:text-base">
          {t('brand.tagline')}
        </p>

        {/* Smooth progress bar */}
        <div className="mt-8 w-64 space-y-2.5 sm:w-80">
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-fg/10 ring-1 ring-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="btn-brand h-full rounded-full transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted">
            <span className="truncate">{statusText}</span>
            <span className="shrink-0 font-bold tabular-nums text-primary">
              {t('common.percent', { n: formatNumber(progress, lang) })}
            </span>
          </div>
        </div>

        {/* Subtle catalog stats pills */}
        <div className="mt-7 flex items-center gap-2.5 text-xs font-semibold text-muted">
          <span className="rounded-full border border-line bg-surface/80 px-3 py-1 backdrop-blur-sm">
            {formatNumber(storyCount, lang)} {t('type.manga')}
          </span>
          <span className="rounded-full border border-line bg-surface/80 px-3 py-1 backdrop-blur-sm">
            {formatNumber(chapterCount, lang)} {t('common.chapters')}
          </span>
        </div>
      </div>

      {/* Discrete skip button in corner */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute bottom-6 rounded-full border border-line bg-surface/75 px-4 py-1.5 text-xs font-semibold text-muted backdrop-blur-md transition hover:border-primary/50 hover:text-fg"
      >
        {t('loader.skip')}
      </button>
    </div>
  );
}
