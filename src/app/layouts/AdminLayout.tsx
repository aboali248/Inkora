import { Suspense } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft, BarChart3, BookCopy, FileStack, Flag, LayoutGrid, Library, Star, Users } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { Logo } from '@/components/navigation/Logo';
import { LanguageSwitch } from '@/components/navigation/LanguageSwitch';
import { ThemeSwitch } from '@/components/navigation/ThemeSwitch';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { cn } from '@/utils/cn';
import type { TKey } from '@/i18n';
import type { LucideIcon } from 'lucide-react';

export const ADMIN_LINKS: Array<{ to: string; key: TKey; icon: LucideIcon; end?: boolean }> = [
  { to: '/admin', key: 'admin.nav.dashboard', icon: BarChart3, end: true },
  { to: '/admin/manga', key: 'admin.nav.manga', icon: Library },
  { to: '/admin/chapters', key: 'admin.nav.chapters', icon: FileStack },
  { to: '/admin/genres', key: 'admin.nav.genres', icon: BookCopy },
  { to: '/admin/users', key: 'admin.nav.users', icon: Users },
  { to: '/admin/moderation', key: 'admin.nav.moderation', icon: Flag },
  { to: '/admin/featured', key: 'admin.nav.featured', icon: Star },
  { to: '/admin/sections', key: 'admin.nav.sections', icon: LayoutGrid },
];

export function AdminLayout() {
  const { t } = useLang();
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="hidden w-64 shrink-0 flex-col gap-6 border-e border-line bg-surface/70 p-5 lg:sticky lg:top-0 lg:flex lg:h-dvh">
        <Logo />
        <nav aria-label={t('a11y.adminNav')} className="flex flex-col gap-1">
          {ADMIN_LINKS.map(({ to, key, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition', isActive ? 'btn-brand' : 'text-muted hover:bg-fg/5 hover:text-fg')}>
              <Icon className="size-[18px]" aria-hidden />
              {t(key)}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/" className="mt-auto flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted hover:text-fg">
          <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden />
          {t('admin.nav.back')}
        </NavLink>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <Logo compact />
            <div className="flex items-center gap-2">
              <LanguageSwitch />
              <ThemeSwitch />
            </div>
          </div>
          <nav aria-label={t('a11y.adminNav')} className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3">
            {ADMIN_LINKS.map(({ to, key, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => cn('inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold', isActive ? 'border-primary bg-primary/15 text-primary' : 'border-line text-muted')}>
                <Icon className="size-3.5" aria-hidden />
                {t(key)}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10" key={pathname}>
          <div className="page-enter">
            <Suspense fallback={<PageSkeleton />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
