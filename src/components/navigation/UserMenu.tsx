import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, History, LayoutDashboard, LogOut, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { Avatar } from '@/components/ui/Avatar';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { cn } from '@/utils/cn';

export function UserMenu() {
  const { user, isAdmin, logout } = useAuth();
  const { t } = useLang();
  const { show } = useToast();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEscapeKey(open, () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link to="/login" className="inline-flex h-10 items-center rounded-xl px-4 text-sm font-semibold text-muted hover:text-fg">
          {t('nav.login')}
        </Link>
        <Link to="/register" className="inline-flex h-10 items-center rounded-xl btn-brand px-4 text-sm font-semibold">
          {t('nav.register')}
        </Link>
      </div>
    );
  }

  const items = [
    { to: '/profile', label: t('nav.profile'), icon: User },
    { to: '/library', label: t('nav.library'), icon: Bookmark },
    { to: '/history', label: t('nav.history'), icon: History },
    ...(isAdmin ? [{ to: '/admin', label: t('nav.admin'), icon: LayoutDashboard }] : []),
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={user.username}
        className="rounded-full ring-offset-2 ring-offset-bg transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Avatar name={user.username} src={user.avatar} size="sm" />
      </button>
      {open && (
        <div role="menu" className="absolute end-0 top-full z-[60] mt-2 w-60 origin-top-end rounded-2xl glass p-2 shadow-2xl animate-pop-in">
          <div className="flex items-center gap-3 rounded-xl p-3">
            <Avatar name={user.username} src={user.avatar} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{user.username}</p>
              <p className="truncate text-xs text-muted">{user.role === 'admin' ? t('profile.role.admin') : t('profile.role.member')}</p>
            </div>
          </div>
          <div className="my-1 h-px bg-line" />
          {items.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={cn('flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-fg hover:bg-fg/5 hover:text-primary')}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </Link>
          ))}
          <div className="my-1 h-px bg-line" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              setConfirm(true);
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-danger hover:bg-danger/10"
          >
            <LogOut className="size-4" aria-hidden />
            {t('nav.logout')}
          </button>
        </div>
      )}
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
          navigate('/');
        }}
      />
    </div>
  );
}
