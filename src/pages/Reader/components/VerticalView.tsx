import { useEffect, useRef } from 'react';
import { PageImage } from './PageImage';
import type { BubbleSize, ReaderFit } from '@/types/reader';
import type { StoryBubble } from '@/services/seed/storyBubbles';
import { cn } from '@/utils/cn';

interface VerticalViewProps {
  pages: string[];
  pageBubbleOffsets: number[];
  fit: ReaderFit;
  initialIndex: number;
  currentIndex: number;
  jump: { index: number; nonce: number };
  onIndexChange: (index: number) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  label: (n: number) => string;
  bubbleSize: BubbleSize;
  focusMode: boolean;
  focusStep: number;
  onSelectBubble: (pageIdx: number, bubbleIdx: number) => void;
  playingVoiceKey: string | null;
  onPlayVoice: (pageSrc: string, bubbleIdx: number, bubble: StoryBubble) => void;
  zoom: number;
  renderAfterPage?: (pageSrc: string, pageIndex: number) => React.ReactNode;
  children?: React.ReactNode;
}

export function VerticalView({
  pages,
  pageBubbleOffsets,
  fit,
  initialIndex,
  currentIndex,
  jump,
  onIndexChange,
  scrollRef,
  label,
  bubbleSize,
  focusMode,
  focusStep,
  onSelectBubble,
  playingVoiceKey,
  onPlayVoice,
  zoom,
  renderAfterPage,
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

  // In step-by-step focus mode, gently center the active bubble in the viewport.
  useEffect(() => {
    if (!focusMode) return;
    const container = itemRefs.current[currentIndex];
    if (!container) return;
    const activeBubble = container.querySelector<HTMLElement>('[data-focus-active="true"]');
    if (activeBubble) {
      activeBubble.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } else {
      container.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }, [focusMode, currentIndex, focusStep]);

  const focusModeRef = useRef(focusMode);
  focusModeRef.current = focusMode;

  useEffect(() => {
    const root = scrollRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const idx = Number((e.target as HTMLElement).dataset.index);
          if (e.isIntersecting) visible.current.add(idx);
          else visible.current.delete(idx);
        }
        if (!focusModeRef.current && visible.current.size > 0) {
          onChangeRef.current(Math.min(...visible.current));
        }
      },
      { root, rootMargin: '-35% 0px -55% 0px' },
    );
    itemRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [pages, scrollRef]);

  const zoomed = zoom > 100;
  const maxWidthPx = Math.round(768 * (zoom / 100));

  return (
    <div className="flex flex-col items-center gap-0 pb-24 pt-14">
      {pages.map((src, i) => (
        <div
          key={`${i}-${src}`}
          data-index={i}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          style={fit === 'width' || zoomed ? { width: zoomed ? `${zoom}%` : '100%', maxWidth: `${maxWidthPx}px` } : undefined}
          className={cn(
            'mx-auto leading-none transition-[width,max-width] duration-200',
            // Gentle 28-32px overlap paired with PageImage's S-curve alpha mask blends adjacent pages into one continuous canvas.
            i > 0 && '-mt-7 sm:-mt-8',
          )}
        >
          <PageImage
            src={src}
            label={label(i + 1)}
            fit={zoomed ? 'width' : fit}
            eager={i <= initialIndex + 1}
            className="w-full"
            maxHeightClass="max-h-[100dvh]"
            bubbleSize={bubbleSize}
            bubbleStartOrder={pageBubbleOffsets[i] ?? 0}
            focusActiveIndex={focusMode && i === currentIndex ? focusStep : null}
            onSelectBubble={(bIdx) => onSelectBubble(i, bIdx)}
            playingVoiceKey={playingVoiceKey}
            onPlayVoice={(bIdx, bubble) => onPlayVoice(src, bIdx, bubble)}
            fadeTop={i > 0}
            fadeBottom={i < pages.length - 1}
          />
          {renderAfterPage && <div className="px-2 sm:px-3">{renderAfterPage(src, i)}</div>}
        </div>
      ))}
      {children}
    </div>
  );
}
