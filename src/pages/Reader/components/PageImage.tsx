import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { BubbleSize, ReaderFit } from '@/types/reader';
import { STORY_BUBBLES } from '@/services/seed/storyBubbles';
import { StoryBubble } from './StoryBubble';

interface PageImageProps {
  src: string;
  label: string;
  fit: ReaderFit;
  eager?: boolean;
  className?: string;
  maxHeightClass?: string;
  showBubbles?: boolean;
  bubbleSize?: BubbleSize;
  focusActiveIndex?: number | null;
  onSelectBubble?: (idx: number) => void;
}

export function PageImage({
  src,
  label,
  fit,
  eager,
  className,
  maxHeightClass = 'max-h-[calc(100dvh-1rem)]',
  showBubbles = true,
  bubbleSize = 'md',
  focusActiveIndex = null,
  onSelectBubble,
}: PageImageProps) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [pageWidth, setPageWidth] = useState<number>(640);
  const imgRef = useRef<HTMLImageElement>(null);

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
  }, [state, fit]);

  const sizing = fit === 'width' ? 'w-full h-auto' : `h-auto w-auto ${maxHeightClass} max-w-full`;
  const wrapperStyle = { '--page-w': `${pageWidth}px` } as CSSProperties;
  const bubbles = showBubbles ? STORY_BUBBLES[src] : undefined;

  return (
    <div className={cn('relative flex items-center justify-center', state === 'loading' && 'min-h-[70vh] min-w-[60vw]', className)}>
      {state === 'loading' && <div className="skeleton absolute inset-0 rounded-md opacity-60" aria-hidden />}
      {state === 'error' ? (
        <div role="img" aria-label={label} className="grid min-h-[50vh] w-full place-items-center text-white/50">
          <ImageOff className="size-10" aria-hidden />
        </div>
      ) : (
        <div style={wrapperStyle} className={cn('relative', fit === 'width' ? 'w-full' : 'max-w-full')}>
          <img
            ref={imgRef}
            src={src}
            alt={label}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            onLoad={() => {
              const w = imgRef.current?.getBoundingClientRect().width ?? 0;
              if (w > 0) setPageWidth(Math.round(w));
              setState('ready');
            }}
            onError={() => setState('error')}
            className={cn('block select-none transition-opacity duration-300', sizing, state === 'ready' ? 'opacity-100' : 'opacity-0')}
          />
          {state === 'ready' &&
            bubbles?.map((bubble, i) => {
              const focusState =
                focusActiveIndex === null ? 'normal' : i === focusActiveIndex ? 'active' : 'dim';
              return (
                <StoryBubble
                  key={i}
                  order={i + 1}
                  bubbleSize={bubbleSize}
                  focusState={focusState}
                  onSelect={focusActiveIndex !== null && onSelectBubble ? () => onSelectBubble(i) : undefined}
                  {...bubble}
                />
              );
            })}
        </div>
      )}
    </div>
  );
}
