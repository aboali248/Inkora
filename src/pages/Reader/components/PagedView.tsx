import { PageImage } from './PageImage';
import { displayOrder, spreadPages } from '../utils/pageMath';
import type { ReaderDirection, ReaderFit, ReaderMode } from '@/types/reader';

interface PagedViewProps {
  pages: string[];
  index: number;
  mode: Exclude<ReaderMode, 'vertical'>;
  fit: ReaderFit;
  direction: ReaderDirection;
  label: (n: number) => string;
}

export function PagedView({ pages, index, mode, fit, direction, label }: PagedViewProps) {
  const shown = displayOrder(spreadPages(index, pages.length, mode), direction);
  const isDouble = mode === 'double' && shown.length > 1;
  const maxHeight = 'max-h-[calc(100dvh-7rem)]';
  return (
    <div className="flex min-h-dvh w-full items-center justify-center py-20" dir="ltr">
      <div className={isDouble ? 'flex items-center justify-center gap-1' : 'flex items-center justify-center'}>
        {shown.map((p) => (
          <PageImage
            key={`${p}-${pages[p]}`}
            src={pages[p]!}
            label={label(p + 1)}
            fit={fit}
            eager
            maxHeightClass={maxHeight}
            className={isDouble ? (fit === 'width' ? 'w-[49vw] max-w-[700px]' : 'max-w-[49vw]') : fit === 'width' ? 'w-full max-w-4xl' : 'max-w-full'}
          />
        ))}
      </div>
    </div>
  );
}
