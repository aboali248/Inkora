import type { ReactNode } from 'react';

import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useLang } from '@/contexts/LanguageContext';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useEffect } from 'react';

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { show } = useToast();
  const { t } = useLang();
  const location = useLocation();
  useEffect(() => {
    if (!user) show({ tone: 'info', title: t('auth.requireLogin') });
  }, [user, show, t]);
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <>{children}</>;
}

export function RequireAdmin({ children }: { children: ReactNode }) {
  const { user, isAdmin } = useAuth();
  const { t } = useLang();
  if (!user) return <Navigate to="/login" replace />;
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
