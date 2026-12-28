import { PageImage } from './PageImage';
import { displayOrder, spreadPages } from '../utils/pageMath';
import type { BubbleSize, ReaderDirection, ReaderFit, ReaderMode } from '@/types/reader';
import type { StoryBubble } from '@/services/seed/storyBubbles';

interface PagedViewProps {
  pages: string[];
  pageBubbleOffsets: number[];
  index: number;
  mode: Exclude<ReaderMode, 'vertical'>;
  fit: ReaderFit;
  direction: ReaderDirection;
  label: (n: number) => string;
  bubbleSize: BubbleSize;
  focusMode: boolean;
  focusStep: number;
  onSelectBubble: (bubbleIdx: number) => void;
  playingVoiceKey: string | null;
  onPlayVoice: (pageSrc: string, bubbleIdx: number, bubble: StoryBubble) => void;
  zoom: number;
  renderAfterPage?: (pageSrc: string, pageIndex: number) => React.ReactNode;
}

export function PagedView({
  pages,
  pageBubbleOffsets,
  index,
  mode,
  fit,
  direction,
  label,
  bubbleSize,
  focusMode,
  focusStep,
  onSelectBubble,
  playingVoiceKey,
  onPlayVoice,
  zoom,
  renderAfterPage,
}: PagedViewProps) {
  const shown = displayOrder(spreadPages(index, pages.length, mode), direction);
  const isDouble = mode === 'double' && shown.length > 1;
  const zoomed = zoom > 100;
  const maxHeight = zoomed ? 'max-h-none' : 'max-h-[calc(100dvh-7rem)]';
  const zoomStyle = zoomed ? { width: `${zoom}%`, maxWidth: `${Math.round(896 * (zoom / 100))}px` } : undefined;
  const extraNode = renderAfterPage && pages[index] ? renderAfterPage(pages[index]!, index) : null;

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center py-20">
      <div
        dir="ltr"
        style={zoomStyle}
        className="flex items-center justify-center gap-0 transition-[width,max-width] duration-200"
      >
        {shown.map((p) => {
          const pageSrc = pages[p]!;
          return (
            <PageImage
              key={`${p}-${pageSrc}`}
              src={pageSrc}
              label={label(p + 1)}
              fit={zoomed ? 'width' : fit}
              eager
              maxHeightClass={maxHeight}
              bubbleSize={bubbleSize}
              bubbleStartOrder={pageBubbleOffsets[p] ?? 0}
              focusActiveIndex={focusMode && p === index ? focusStep : null}
              onSelectBubble={onSelectBubble}
              playingVoiceKey={playingVoiceKey}
              onPlayVoice={(bIdx, bubble) => onPlayVoice(pageSrc, bIdx, bubble)}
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
          );
        })}
      </div>
      {extraNode && <div className="w-full px-3">{extraNode}</div>}
    </div>
  );
}
