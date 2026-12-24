import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { formatNumber } from '@/utils/format';

export function ListsSummary() {
  const { lists } = useLibrary();
  const { t, lang } = useLang();
  return (
    <section aria-labelledby="lists-title" className="panel space-y-4 rounded-3xl p-5 sm:p-6">
      <div id="lists-title"><SectionHeader title={t('profile.lists')} /></div>
      {lists.length === 0 ? (
        <p className="text-sm text-muted">{t('profile.noLists')}</p>
      ) : (
        <ul className="space-y-2">
          {lists.map((l) => (
            <li key={l.id} className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm">
              <span className="font-semibold">{l.name}</span>
              <span className="text-muted">{t('lib.count', { n: formatNumber(l.mangaIds.length, lang) })}</span>
            </li>
          ))}
        </ul>
      )}
      <Link to="/library" className="inline-flex text-sm font-semibold text-primary hover:underline">{t('profile.viewLibrary')}</Link>
    </section>
  );
}

export function AccountPanel() {
  const { logout } = useAuth();
  const { t } = useLang();
  const { show } = useToast();
  const [confirm, setConfirm] = useState(false);
  return (
    <section aria-labelledby="account-title" className="panel space-y-4 rounded-3xl p-5 sm:p-6">
      <h2 id="account-title" className="text-lg font-bold">{t('profile.changePassword')}</h2>
      <p className="text-sm text-muted">{t('profile.changePasswordText')}</p>
      <div className="flex flex-wrap gap-2">
        <Link to="/forgot-password"><Button variant="secondary" size="sm" icon={<KeyRound className="size-4" aria-hidden />}>{t('auth.login.forgot')}</Button></Link>
        <Button variant="danger" size="sm" onClick={() => setConfirm(true)} icon={<LogOut className="size-4" aria-hidden />}>{t('nav.logout')}</Button>
      </div>
      <ConfirmDialog
        open={confirm}
        title={t('profile.logoutTitle')}
        description={t('profile.logoutText')}
        confirmLabel={t('nav.logout')}
        tone="primary"
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false);
          logout();
          show({ tone: 'info', title: t('auth.logoutDone') });
        }}
      />
    </section>
  );
}
