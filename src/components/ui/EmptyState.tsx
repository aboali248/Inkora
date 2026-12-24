import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  text?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, text, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line bg-card/50 px-6 py-14 text-center animate-fade-up', className)}>
      <div className="grid size-16 place-items-center rounded-2xl bg-primary/12 text-primary">{icon}</div>
      <h3 className="text-lg font-bold">{title}</h3>
      {text && <p className="max-w-md text-sm leading-relaxed text-muted">{text}</p>}
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
