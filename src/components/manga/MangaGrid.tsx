import type { Manga } from '@/types/manga';
import { MangaCard } from './MangaCard';
import { useLatestChapterMap } from '@/hooks/useLatestChapterMap';
import { cn } from '@/utils/cn';

interface MangaGridProps {
  items: Manga[];
  className?: string;
  showLatest?: boolean;
}

export function MangaGrid({ items, className, showLatest }: MangaGridProps) {
  const latest = useLatestChapterMap();
  return (
    <div className={cn('grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6', className)}>
      {items.map((m, i) => (
        <MangaCard key={m.id} manga={m} priority={i < 2} latest={showLatest ? latest[m.id] : undefined} />
      ))}
    </div>
  );
}
