import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { ReaderFit } from '@/types/reader';

interface PageImageProps {
  src: string;
  label: string;
  fit: ReaderFit;
  eager?: boolean;
  className?: string;
  maxHeightClass?: string;
}

export function PageImage({ src, label, fit, eager, className, maxHeightClass = 'max-h-[calc(100dvh-1rem)]' }: PageImageProps) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const sizing = fit === 'width' ? 'w-full h-auto' : `h-auto w-auto ${maxHeightClass} max-w-full`;
  return (
    <div className={cn('relative flex items-center justify-center', state === 'loading' && 'min-h-[70vh] min-w-[60vw]', className)}>
      {state === 'loading' && <div className="skeleton absolute inset-0 rounded-md opacity-60" aria-hidden />}
      {state === 'error' ? (
        <div role="img" aria-label={label} className="grid min-h-[50vh] w-full place-items-center text-white/50">
          <ImageOff className="size-10" aria-hidden />
        </div>
      ) : (
        <img
          src={src}
          alt={label}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
          className={cn('select-none transition-opacity duration-300', sizing, state === 'ready' ? 'opacity-100' : 'opacity-0')}
        />
      )}
    </div>
  );
}
