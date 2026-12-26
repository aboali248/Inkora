import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, History, LayoutDashboard, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { Avatar } from '@/components/ui/Avatar';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { cn } from '@/utils/cn';

export function UserMenu() {
  const { user, isAdmin } = useAuth();
  const { t } = useLang();
  const [open, setOpen] = useState(false);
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
        <div
          role="menu"
          className="glass absolute end-0 top-full z-[60] mt-2 w-48 origin-top-end overflow-hidden rounded-xl p-1.5 shadow-2xl animate-pop-in"
        >
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
            <Avatar name={user.username} src={user.avatar} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold leading-tight">{user.username}</p>
              <p className="mt-0.5 truncate text-[10.5px] text-muted">
                {user.role === 'admin' ? t('profile.role.admin') : t('profile.role.member')}
              </p>
            </div>
          </div>
          <div className="my-1 h-px bg-line" />
          <div className="space-y-0.5">
            {items.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-fg transition hover:bg-fg/6 hover:text-primary',
                )}
              >
                <Icon className="size-3.5 shrink-0 opacity-80" aria-hidden />
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
