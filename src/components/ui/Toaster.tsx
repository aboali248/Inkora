import { CheckCircle2, CircleAlert, Info, X } from 'lucide-react';
import { useToast, type ToastTone } from '@/contexts/ToastContext';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';

const ICONS: Record<ToastTone, typeof Info> = { success: CheckCircle2, error: CircleAlert, info: Info };
const TONE_CLASS: Record<ToastTone, string> = {
  success: 'text-success',
  error: 'text-danger',
  info: 'text-primary',
};

export function Toaster() {
  const { toasts, dismiss } = useToast();
  const { t } = useLang();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[90] flex flex-col items-center gap-2 px-4 md:bottom-6 md:items-end md:px-6" role="status" aria-live="polite">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.tone];
        return (
          <div key={toast.id} className="pointer-events-auto glass flex w-full max-w-sm items-start gap-3 rounded-2xl p-4 shadow-xl animate-pop-in">
            <Icon className={cn('mt-0.5 size-5 shrink-0', TONE_CLASS[toast.tone])} aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.description && <p className="mt-0.5 text-xs text-muted">{toast.description}</p>}
            </div>
            <button type="button" onClick={() => dismiss(toast.id)} aria-label={t('toast.dismiss')} className="text-muted hover:text-fg">
              <X className="size-4" aria-hidden />
            </button>
          </div>
        );
      })}
    </div>
  );
}
