import { useState } from 'react';
import { ShieldCheck, ShieldOff, UserCheck, UserX } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { formatDate } from '@/utils/format';
import { AdminTable } from '../components/AdminTable';
import type { Account } from '@/types/user';
import type { TKey } from '@/i18n';

export function AdminUsers() {
  const { accounts, user, setAccountRole, setAccountStatus } = useAuth();
  const { lang, t } = useLang();
  const { show } = useToast();
  const [suspending, setSuspending] = useState<Account | null>(null);
  useDocumentMeta(`${t('admin.users.title')} · ${t('brand.name')}`);

  const apply = (res: { ok: boolean; error?: TKey }, success: TKey) => {
    show(res.ok ? { tone: 'success', title: t(success) } : { tone: 'error', title: t(res.error ?? 'toast.error.generic') });
  };

  const rows = accounts.map((a) => {
    const self = a.id === user?.id;
    return {
      id: a.id,
      cells: [
        <div key="u" className="flex items-center gap-3">
          <Avatar name={a.username} src={a.avatar} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{a.username} {self && <span className="text-xs text-primary">({t('admin.users.you')})</span>}</p>
            <p className="truncate text-xs text-muted">{a.email}</p>
          </div>
        </div>,
        <Badge key="r" tone={a.role === 'admin' ? 'primary' : 'neutral'}>{a.role === 'admin' ? t('profile.role.admin') : t('profile.role.member')}</Badge>,
        <Badge key="s" tone={a.status === 'active' ? 'success' : 'danger'}>{a.status === 'active' ? t('common.yes') : t('auth.login.banned').slice(0, 0) + 'banned'}</Badge>,
        <time key="j" dateTime={a.createdAt} className="text-muted">{formatDate(a.createdAt, lang)}</time>,
        <div key="a" className="flex items-center justify-end gap-2">
          <Button size="sm" variant="secondary" disabled={self} onClick={() => apply(setAccountRole(a.id, a.role === 'admin' ? 'member' : 'admin'), 'admin.users.updated')} icon={a.role === 'admin' ? <ShieldOff className="size-4" aria-hidden /> : <ShieldCheck className="size-4" aria-hidden />}>
            <span className="hidden lg:inline">{a.role === 'admin' ? t('admin.users.demote') : t('admin.users.promote')}</span>
          </Button>
          {a.status === 'active' ? (
            <Button size="sm" variant="danger" disabled={self} onClick={() => setSuspending(a)} icon={<UserX className="size-4" aria-hidden />}>
              <span className="hidden lg:inline">{t('admin.users.ban')}</span>
            </Button>
          ) : (
            <Button size="sm" variant="secondary" onClick={() => apply(setAccountStatus(a.id, 'active'), 'admin.users.updated')} icon={<UserCheck className="size-4" aria-hidden />}>
              <span className="hidden lg:inline">{t('admin.users.unban')}</span>
            </Button>
          )}
        </div>,
      ],
    };
  });

  return (
    <div className="space-y-6">
      <PageHeader title={t('admin.users.title')} subtitle={t('admin.users.subtitle')} />
      <AdminTable
        caption={t('admin.users.title')}
        empty={t('admin.users.empty')}
        columns={[
          { key: 'u', header: t('auth.field.name') },
          { key: 'r', header: t('profile.role.member') },
          { key: 's', header: t('admin.table.status') },
          { key: 'j', header: t('admin.users.joined') },
          { key: 'a', header: t('admin.table.actions'), className: 'text-end' },
        ]}
        rows={rows}
      />
      <ConfirmDialog
        open={!!suspending}
        title={t('admin.users.ban')}
        description={t('admin.users.banConfirm')}
        onCancel={() => setSuspending(null)}
        onConfirm={() => {
          if (suspending) apply(setAccountStatus(suspending.id, 'banned'), 'admin.users.updated');
          setSuspending(null);
        }}
      />
    </div>
  );
}
