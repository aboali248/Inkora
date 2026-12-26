import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

export function RequireAdmin({ children }: { children: ReactNode }) {
  const { isAdmin } = useAuth();
  const { t } = useLang();
  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <EmptyState
          icon={<ShieldAlert className="size-7" aria-hidden />}
          title={t('admin.forbidden.title')}
          text={t('admin.forbidden.text')}
          action={<Link to="/"><Button variant="secondary">{t('common.backHome')}</Button></Link>}
        />
      </div>
    );
  }
  return <>{children}</>;
}
