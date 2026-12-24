import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const WIDTHS = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' };

export function Modal({ open, onClose, title, children, footer, size = 'md' }: ModalProps) {
  const { t } = useLang();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  useEscapeKey(open, onClose);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('input,button,select,textarea')?.focus();
    return () => {
      document.body.style.overflow = '';
      previous?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4" role="presentation">
      <button type="button" aria-label={t('a11y.close')} className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-up" onClick={onClose} tabIndex={-1} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn('relative w-full max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass shadow-2xl animate-pop-in', WIDTHS[size])}
      >
        <div className="flex items-start justify-between gap-4 p-5 pb-3 sm:p-6 sm:pb-3">
          <h2 id={titleId} className="text-lg font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label={t('a11y.close')} className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-fg/10 hover:text-fg">
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <div className="px-5 pb-5 sm:px-6 sm:pb-6">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line p-4 sm:px-6">{footer}</div>}
      </div>
    </div>
  );
}
