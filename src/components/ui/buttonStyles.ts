import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface StyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  className?: string;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'btn-brand hover:brightness-110 active:scale-[0.98]',
  secondary: 'bg-card border border-line text-fg hover:border-primary/50 hover:bg-surface',
  outline: 'border border-primary/50 text-primary hover:bg-primary/10',
  ghost: 'text-muted hover:text-fg hover:bg-fg/5',
  danger: 'bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm gap-2 rounded-xl',
  lg: 'h-13 px-7 text-base gap-2.5 rounded-2xl',
  icon: 'h-10 w-10 rounded-xl justify-center',
};

export function buttonStyles({ variant = 'secondary', size = 'md', block, className }: StyleOptions = {}): string {
  return cn(
    'inline-flex items-center justify-center font-semibold whitespace-nowrap transition-all duration-200',
    'disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none',
    VARIANTS[variant],
    SIZES[size],
    block && 'w-full',
    className,
  );
}
