import { CircleAlert } from 'lucide-react';
import { Button } from './Button';
import { useLang } from '@/contexts/LanguageContext';

export function ErrorState({ onRetry, message }: { onRetry?: () => void; message?: string }) {
  const { t } = useLang();
  return (
    <div role="alert" className="flex flex-col items-center gap-3 rounded-3xl border border-danger/30 bg-danger/5 px-6 py-12 text-center">
      <CircleAlert className="size-10 text-danger" aria-hidden />
      <h3 className="text-lg font-bold">{t('common.error')}</h3>
      <p className="max-w-md text-sm text-muted">{message ?? t('toast.error.generic')}</p>
      {onRetry && <Button variant="secondary" size="sm" onClick={onRetry}>{t('common.retry')}</Button>}
    </div>
  );
}
