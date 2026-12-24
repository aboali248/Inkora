import { NavLink } from 'react-router-dom';
import { User } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { PRIMARY_LINKS } from './Navbar';
import { cn } from '@/utils/cn';

export function MobileNav() {
  const { t } = useLang();
  const { user } = useAuth();
  const items = [
    ...PRIMARY_LINKS.map((l) => ({ to: l.to, label: t(l.key), icon: l.icon, end: l.end })),
  ];
  return (
    <nav aria-label={t('a11y.bottomNav')} className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn('flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition', isActive ? 'text-primary' : 'text-muted')
              }
            >
              {({ isActive }) => (
                <>
                  <span className={cn('grid h-7 w-14 place-items-center rounded-full transition', isActive && 'bg-primary/15')}>
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink
            to={user ? '/profile' : '/login'}
            className={({ isActive }) =>
              cn('flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition', isActive ? 'text-primary' : 'text-muted')
            }
          >
            {({ isActive }) => (
              <>
                <span className={cn('grid h-7 w-14 place-items-center rounded-full transition', isActive && 'bg-primary/15')}>
                  <User className="size-[18px]" aria-hidden />
                </span>
                <span className="truncate">{user ? t('nav.profile') : t('nav.login')}</span>
              </>
            )}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
