import { cn } from '@/utils/cn';

export function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn('skeleton rounded-xl', className)} aria-hidden />;
}

export function CardSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      <SkeletonBlock className="aspect-[2/3] w-full rounded-2xl" />
      <SkeletonBlock className="h-4 w-3/4" />
      <SkeletonBlock className="h-3 w-1/2" />
    </div>
  );
}

export function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6" role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => <CardSkeleton key={i} />)}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 sm:px-6" role="status" aria-live="polite">
      <SkeletonBlock className="h-10 w-1/3" />
      <SkeletonBlock className="h-5 w-2/3" />
      <GridSkeleton />
    </div>
  );
}
