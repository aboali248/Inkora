import { cn } from '@/utils/cn';
import { initials } from '@/utils/localized';

interface AvatarProps {
  name: string;
  src?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZES = { sm: 'size-8 text-xs', md: 'size-11 text-sm', lg: 'size-20 text-2xl', xl: 'size-28 text-3xl' };

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  return src ? (
    <img src={src} alt={name} className={cn('rounded-full object-cover ring-2 ring-primary/40', SIZES[size], className)} />
  ) : (
    <span
      aria-hidden
      className={cn('grid place-items-center rounded-full font-bold text-white btn-brand', SIZES[size], className)}
    >
      {initials(name)}
    </span>
  );
}
