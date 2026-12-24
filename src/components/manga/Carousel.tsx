import { useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';

interface CarouselProps {
  children: ReactNode;
  label: string;
  className?: string;
}

/** Smooth scroll-snap rail with arrow buttons that respect RTL. */
export function Carousel({ children, label, className }: CarouselProps) {
  const { t, dir } = useLang();
  const ref = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * direction * (dir === 'rtl' ? -1 : 1);
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className={cn('relative group/rail', className)}>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-6 sm:px-6 [&>*]:w-[42vw] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-52 lg:[&>*]:w-56"
      >
        {children}
      </div>
      <div className="pointer-events-none absolute inset-y-0 start-0 hidden items-center md:flex">
        <button type="button" onClick={() => scrollBy(-1)} aria-label={t('a11y.prevSlide')} className="pointer-events-auto -ms-2 grid size-10 place-items-center rounded-full glass opacity-0 shadow-xl transition group-hover/rail:opacity-100 hover:scale-105">
          <ChevronLeft className="size-5 rtl:-scale-x-100" aria-hidden />
        </button>
      </div>
      <div className="pointer-events-none absolute inset-y-0 end-0 hidden items-center md:flex">
        <button type="button" onClick={() => scrollBy(1)} aria-label={t('a11y.nextSlide')} className="pointer-events-auto -me-2 grid size-10 place-items-center rounded-full glass opacity-0 shadow-xl transition group-hover/rail:opacity-100 hover:scale-105">
          <ChevronRight className="size-5 rtl:-scale-x-100" aria-hidden />
        </button>
      </div>
    </div>
  );
}
