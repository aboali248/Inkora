import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ImageOff } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';
import type { BubbleSize, ReaderFit } from '@/types/reader';
import { getStoryBubbles, type StoryBubble as StoryBubbleData } from '@/services/seed/storyBubbles';
import { getBubbleVoice } from '@/services/seed/storyVoices';
import { bubbleVoiceKey } from '../hooks/useBubbleVoice';
import { StoryBubble } from './StoryBubble';

type WatermarkSlotId = 'br' | 'bl' | 'tr' | 'tl' | 'bc' | 'tc' | 'mr' | 'ml' | 'ur' | 'ul';

const WATERMARK_SLOTS: ReadonlyArray<{
  id: WatermarkSlotId;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  className: string;
}> = [
  { id: 'br', x1: 86, y1: 90, x2: 98.5, y2: 98.5, className: 'bottom-[1.6%] right-[1.6%]' },
  { id: 'bl', x1: 1.5, y1: 90, x2: 14, y2: 98.5, className: 'bottom-[1.6%] left-[1.6%]' },
  { id: 'tr', x1: 86, y1: 1.5, x2: 98.5, y2: 10, className: 'top-[1.6%] right-[1.6%]' },
  { id: 'tl', x1: 1.5, y1: 1.5, x2: 14, y2: 10, className: 'top-[1.6%] left-[1.6%]' },
  { id: 'bc', x1: 43.75, y1: 90, x2: 56.25, y2: 98.5, className: 'bottom-[1.6%] left-1/2 -translate-x-1/2' },
  { id: 'tc', x1: 43.75, y1: 1.5, x2: 56.25, y2: 10, className: 'top-[1.6%] left-1/2 -translate-x-1/2' },
  { id: 'mr', x1: 86, y1: 45.75, x2: 98.5, y2: 54.25, className: 'top-1/2 right-[1.6%] -translate-y-1/2' },
  { id: 'ml', x1: 1.5, y1: 45.75, x2: 14, y2: 54.25, className: 'top-1/2 left-[1.6%] -translate-y-1/2' },
  { id: 'ur', x1: 86, y1: 26, x2: 98.5, y2: 34.5, className: 'top-[26%] right-[1.6%]' },
  { id: 'ul', x1: 1.5, y1: 26, x2: 14, y2: 34.5, className: 'top-[26%] left-[1.6%]' },
];

/** Picks the cleanest bubble-free corner/edge on a story page for the brand emblem watermark. */
function pickWatermarkClass(bubbles?: StoryBubbleData[]): string {
  if (!bubbles || bubbles.length === 0) return WATERMARK_SLOTS[0]!.className;
  let best = WATERMARK_SLOTS[0]!;
  let bestOverlap = Infinity;
  for (const s of WATERMARK_SLOTS) {
    let overlap = 0;
    for (const b of bubbles) {
      const w = b.maxW ?? 42;
      const h = 11;
      const bx1 = b.x !== undefined ? b.x : 100 - (b.right ?? 0) - w;
      const bx2 = b.x !== undefined ? b.x + w : 100 - (b.right ?? 0);
      const by1 = b.y !== undefined ? b.y : 100 - (b.bottom ?? 0) - h;
      const by2 = b.y !== undefined ? b.y + h : 100 - (b.bottom ?? 0);
      const ix = Math.max(0, Math.min(s.x2, bx2) - Math.max(s.x1, bx1));
      const iy = Math.max(0, Math.min(s.y2, by2) - Math.max(s.y1, by1));
      overlap += ix * iy;
    }
    if (overlap === 0) return s.className;
    if (overlap < bestOverlap) {
      bestOverlap = overlap;
      best = s;
    }
  }
  return best.className;
}

/** Builds a smooth S-curve alpha mask for seamless vertical cross-fading between adjacent pages. */
function buildSeamMask(fadeTop: boolean, fadeBottom: boolean): CSSProperties | undefined {
  if (!fadeTop && !fadeBottom) return undefined;
  const stops: string[] = [];
  if (fadeTop) {
    stops.push(
      'transparent 0px',
      'rgba(0,0,0,0.12) 6px',
      'rgba(0,0,0,0.42) 14px',
      'rgba(0,0,0,0.78) 22px',
      '#000 32px',
    );
  } else {
    stops.push('#000 0%');
  }
  if (fadeBottom) {
    stops.push(
      '#000 calc(100% - 8px)',
      'rgba(0,0,0,0.55) calc(100% - 2px)',
      'transparent 100%',
    );
  } else {
    stops.push('#000 100%');
  }
  const gradient = `linear-gradient(to bottom, ${stops.join(', ')})`;
  return {
    maskImage: gradient,
    WebkitMaskImage: gradient,
  };
}

interface PageImageProps {
  src: string;
  label: string;
  fit: ReaderFit;
  eager?: boolean;
  className?: string;
  maxHeightClass?: string;
  bubbleSize?: BubbleSize;
  /** 0-based count of all bubbles across earlier chapters & pages in this story. */
  bubbleStartOrder?: number;
  focusActiveIndex?: number | null;
  onSelectBubble?: (idx: number) => void;
  playingVoiceKey?: string | null;
  onPlayVoice?: (bubbleIdx: number, bubble: StoryBubbleData) => void;
  /** Softly feather the top edge so this page cross-fades cleanly into the previous page. */
  fadeTop?: boolean;
  /** Softly feather the bottom hairline edge so the next page blends with zero seam. */
  fadeBottom?: boolean;
}

export function PageImage({
  src,
  label,
  fit,
  eager,
  className,
  maxHeightClass = 'max-h-[calc(100dvh-1rem)]',
  bubbleSize = 'md',
  bubbleStartOrder = 0,
  focusActiveIndex = null,
  onSelectBubble,
  playingVoiceKey = null,
  onPlayVoice,
  fadeTop = false,
  fadeBottom = false,
}: PageImageProps) {
  const { lang } = useLang();
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [pageWidth, setPageWidth] = useState<number>(640);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    if (el.complete && el.naturalWidth > 0) {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setPageWidth(Math.round(w));
      setState('ready');
    } else {
      setState('loading');
    }
  }, [src]);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    const sync = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setPageWidth(Math.round(w));
    };
    sync();
    if (typeof ResizeObserver === 'undefined') return;
    const obs = new ResizeObserver(sync);
    obs.observe(el);
    return () => obs.disconnect();
  }, [state, fit, src]);

  const sizing = fit === 'width' ? 'w-full h-auto' : `h-auto w-auto ${maxHeightClass} max-w-full`;
  const wrapperStyle = { '--page-w': `${pageWidth}px` } as CSSProperties;
  const seamMask = useMemo(() => buildSeamMask(fadeTop, fadeBottom), [fadeTop, fadeBottom]);
  const bubbles = getStoryBubbles(src);
  const watermarkClass = useMemo(() => pickWatermarkClass(bubbles), [bubbles]);
  const watermarkSize: CSSProperties = {
    width: 'clamp(44px, calc(var(--page-w, 640px) * 0.115), 84px)',
    height: 'clamp(44px, calc(var(--page-w, 640px) * 0.115), 84px)',
  };

  return (
    <div className={cn('relative flex items-center justify-center leading-none', state === 'loading' && 'min-h-[70vh] min-w-[60vw]', className)}>
      {state === 'loading' && <div className="skeleton absolute inset-0 opacity-60" aria-hidden />}
      {state === 'error' ? (
        <div role="img" aria-label={label} className="grid min-h-[50vh] w-full place-items-center text-white/50">
          <ImageOff className="size-10" aria-hidden />
        </div>
      ) : (
        <div style={wrapperStyle} className={cn('relative leading-none', fit === 'width' ? 'w-full' : 'max-w-full')}>
          <img
            ref={imgRef}
            src={src}
            alt={label}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            style={seamMask}
            onLoad={() => {
              const w = imgRef.current?.getBoundingClientRect().width ?? 0;
              if (w > 0) setPageWidth(Math.round(w));
              setState('ready');
            }}
            onError={() => setState('error')}
            className={cn('relative z-0 block select-none transition-opacity duration-300', sizing, state === 'ready' ? 'opacity-100' : 'opacity-0')}
          />
          {state === 'ready' && (
            <div
              aria-hidden
              style={watermarkSize}
              className={cn(
                'pointer-events-none absolute z-[5] flex select-none items-center justify-center rounded-2xl bg-[#100F17]/42 p-1.5 opacity-92 shadow-[0_3px_14px_rgba(0,0,0,0.52)] ring-1 ring-white/15 backdrop-blur-[3px]',
                watermarkClass,
              )}
            >
              <img
                src="/logo.webp"
                alt=""
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]"
              />
            </div>
          )}
          {state === 'ready' &&
            bubbles?.map((bubble, i) => {
              const focusState =
                focusActiveIndex === null ? 'normal' : i === focusActiveIndex ? 'active' : 'dim';
              const voiceMeta = getBubbleVoice(src, i);
              const hasClip = Boolean(voiceMeta?.audio[lang]);
              const isSpeaking = playingVoiceKey === bubbleVoiceKey(src, i);
              return (
                <StoryBubble
                  key={i}
                  order={bubbleStartOrder + i + 1}
                  bubbleSize={bubbleSize}
                  focusState={focusState}
                  onSelect={focusActiveIndex !== null && onSelectBubble ? () => onSelectBubble(i) : undefined}
                  speaker={hasClip ? voiceMeta?.speaker ?? null : null}
                  isSpeaking={isSpeaking}
                  onPlayVoice={hasClip && onPlayVoice ? () => onPlayVoice(i, bubble) : undefined}
                  {...bubble}
                />
              );
            })}
        </div>
      )}
    </div>
  );
}
