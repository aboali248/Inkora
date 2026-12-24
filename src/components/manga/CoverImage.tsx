import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/utils/cn';

interface CoverImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  sizes?: string;
}

/** Lazy-loaded cover with a shimmer placeholder and an error fallback. */
export function CoverImage({ src, alt, className, imgClassName, eager, sizes = '(min-width: 768px) 220px, 45vw' }: CoverImageProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');
  return (
    <div className={cn('relative overflow-hidden bg-card', className)}>
      {state === 'loading' && <div className="skeleton absolute inset-0" aria-hidden />}
      {state === 'error' ? (
        <div className="grid h-full w-full place-items-center text-muted" role="img" aria-label={alt}>
          <ImageOff className="size-8" aria-hidden />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          sizes={sizes}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={cn(
            'h-full w-full object-cover transition-all duration-500',
            state === 'loaded' ? 'opacity-100 scale-100' : 'opacity-0 scale-105',
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
