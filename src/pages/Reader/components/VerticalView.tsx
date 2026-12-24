import { useEffect, useRef } from 'react';
import { PageImage } from './PageImage';
import type { ReaderFit } from '@/types/reader';

interface VerticalViewProps {
  pages: string[];
  fit: ReaderFit;
  initialIndex: number;
  jump: { index: number; nonce: number };
  onIndexChange: (index: number) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  label: (n: number) => string;
  children?: React.ReactNode;
}

export function VerticalView({ pages, fit, initialIndex, jump, onIndexChange, scrollRef, label, children }: VerticalViewProps) {
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const visible = useRef(new Set<number>());
  const onChangeRef = useRef(onIndexChange);
  onChangeRef.current = onIndexChange;

  // Restore saved position once on mount.
  useEffect(() => {
    if (initialIndex > 0) itemRefs.current[initialIndex]?.scrollIntoView({ block: 'start' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Explicit jumps from the progress bar, chapter menu or keyboard.
  useEffect(() => {
    if (jump.nonce === 0) return;
    itemRefs.current[jump.index]?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [jump]);

  // Track the page that sits in the reading band of the viewport.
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

  const width = fit === 'width' ? 'w-full max-w-3xl mx-auto' : 'mx-auto';
  return (
    <div className="flex flex-col items-center gap-1 pb-6 pt-16">
      {pages.map((src, i) => (
        <div key={`${i}-${src}`} data-index={i} ref={(el) => { itemRefs.current[i] = el; }} className={width}>
          <PageImage
            src={src}
            label={label(i + 1)}
            fit={fit}
            eager={i <= initialIndex + 1}
            className="w-full"
            maxHeightClass="max-h-[100dvh]"
          />
        </div>
      ))}
      {children}
    </div>
  );
}
