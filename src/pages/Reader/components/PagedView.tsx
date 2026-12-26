import { PageImage } from './PageImage';
import { displayOrder, spreadPages } from '../utils/pageMath';
import type { BubbleSize, ReaderDirection, ReaderFit, ReaderMode } from '@/types/reader';

interface PagedViewProps {
  pages: string[];
  index: number;
  mode: Exclude<ReaderMode, 'vertical'>;
  fit: ReaderFit;
  direction: ReaderDirection;
  label: (n: number) => string;
  showBubbles: boolean;
  bubbleSize: BubbleSize;
  focusMode: boolean;
  focusStep: number;
  onSelectBubble: (bubbleIdx: number) => void;
  zoom: number;
}

export function PagedView({
  pages,
  index,
  mode,
  fit,
  direction,
  label,
  showBubbles,
  bubbleSize,
  focusMode,
  focusStep,
  onSelectBubble,
  zoom,
}: PagedViewProps) {
  const shown = displayOrder(spreadPages(index, pages.length, mode), direction);
  const isDouble = mode === 'double' && shown.length > 1;
  const zoomed = zoom > 100;
  const maxHeight = zoomed ? 'max-h-none' : 'max-h-[calc(100dvh-7rem)]';
  const zoomStyle = zoomed ? { width: `${zoom}%`, maxWidth: `${Math.round(896 * (zoom / 100))}px` } : undefined;

  return (
    <div className="flex min-h-dvh w-full items-center justify-center py-20" dir="ltr">
      <div
        style={zoomStyle}
        className={isDouble ? 'flex items-center justify-center gap-1 transition-[width,max-width] duration-200' : 'flex items-center justify-center transition-[width,max-width] duration-200'}
      >
        {shown.map((p) => (
          <PageImage
            key={`${p}-${pages[p]}`}
            src={pages[p]!}
            label={label(p + 1)}
            fit={zoomed ? 'width' : fit}
            eager
            maxHeightClass={maxHeight}
            showBubbles={showBubbles}
            bubbleSize={bubbleSize}
            focusActiveIndex={focusMode && p === index ? focusStep : null}
            onSelectBubble={onSelectBubble}
            className={
              zoomed
                ? 'w-full'
                : isDouble
                  ? fit === 'width'
                    ? 'w-[49vw] max-w-[700px]'
                    : 'max-w-[49vw]'
                  : fit === 'width'
                    ? 'w-full max-w-4xl'
                    : 'max-w-full'
            }
          />
        ))}
      </div>
    </div>
  );
}
