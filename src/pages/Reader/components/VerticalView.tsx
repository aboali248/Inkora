import { useEffect, useRef } from 'react';
import { PageImage } from './PageImage';
import type { BubbleSize, ReaderFit } from '@/types/reader';

interface VerticalViewProps {
  pages: string[];
  fit: ReaderFit;
  initialIndex: number;
  currentIndex: number;
  jump: { index: number; nonce: number };
  onIndexChange: (index: number) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  label: (n: number) => string;
  showBubbles: boolean;
  bubbleSize: BubbleSize;
  focusMode: boolean;
  focusStep: number;
  onSelectBubble: (pageIdx: number, bubbleIdx: number) => void;
  zoom: number;
  children?: React.ReactNode;
}

export function VerticalView({
  pages,
  fit,
  initialIndex,
  currentIndex,
  jump,
  onIndexChange,
  scrollRef,
  label,
  showBubbles,
  bubbleSize,
  focusMode,
  focusStep,
  onSelectBubble,
  zoom,
  children,
}: VerticalViewProps) {
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const visible = useRef(new Set<number>());
  const onChangeRef = useRef(onIndexChange);
  onChangeRef.current = onIndexChange;

  useEffect(() => {
    if (initialIndex > 0) itemRefs.current[initialIndex]?.scrollIntoView({ block: 'start' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (jump.nonce === 0) return;
    itemRefs.current[jump.index]?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [jump]);

  useEffect(() => {
    const root = scrollRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const idx = Number((e.target as HTMLElement).dataset.index);
          if (e.isIntersecting) visible.current.add(idx);
          else visible.current.delete(idx);
        }
        if (visible.current.size > 0) onChangeRef.current(Math.min(...visible.current));
      },
      { root, rootMargin: '-35% 0px -55% 0px' },
    );
    itemRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [pages, scrollRef]);

  const zoomed = zoom > 100;
  const maxWidthPx = Math.round(768 * (zoom / 100));

  return (
    <div className="flex flex-col items-center gap-1 pb-24 pt-16">
      {pages.map((src, i) => (
        <div
          key={`${i}-${src}`}
          data-index={i}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          style={fit === 'width' || zoomed ? { width: zoomed ? `${zoom}%` : '100%', maxWidth: `${maxWidthPx}px` } : undefined}
          className="mx-auto transition-[width,max-width] duration-200"
        >
          <PageImage
            src={src}
            label={label(i + 1)}
            fit={zoomed ? 'width' : fit}
            eager={i <= initialIndex + 1}
            className="w-full"
            maxHeightClass="max-h-[100dvh]"
            showBubbles={showBubbles}
            bubbleSize={bubbleSize}
            focusActiveIndex={focusMode && i === currentIndex ? focusStep : null}
            onSelectBubble={(bIdx) => onSelectBubble(i, bIdx)}
          />
        </div>
      ))}
      {children}
    </div>
  );
}
