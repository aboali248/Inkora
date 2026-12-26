import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Bookmark, Compass, House, Search, Sparkles, X } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { Logo } from './Logo';
import { SearchBox } from './SearchBox';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeSwitch } from './ThemeSwitch';
import { UserMenu } from './UserMenu';
import { cn } from '@/utils/cn';
import { useEscapeKey } from '@/hooks/useEscapeKey';

export const PRIMARY_LINKS = [
  { to: '/', key: 'nav.home', icon: House, end: true },
  { to: '/explore', key: 'nav.explore', icon: Compass, end: false },
  { to: '/latest', key: 'nav.latest', icon: Sparkles, end: false },
  { to: '/library', key: 'nav.library', icon: Bookmark, end: false },
] as const;

export function Navbar() {
  const { t } = useLang();
  const [mobileSearch, setMobileSearch] = useState(false);
  useEscapeKey(mobileSearch, () => setMobileSearch(false));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Logo responsive />
        <nav aria-label={t('a11y.mainNav')} className="hidden items-center gap-1 lg:flex">
          {PRIMARY_LINKS.map(({ to, key, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn('relative rounded-xl px-3.5 py-2 text-sm font-semibold transition', isActive ? 'text-fg bg-fg/6' : 'text-muted hover:text-fg')
              }
            >
              {({ isActive }) => (
                <>
                  {t(key)}
                  {isActive && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" aria-hidden />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ms-auto hidden min-w-0 flex-1 justify-end md:flex md:max-w-md lg:max-w-sm xl:max-w-md">
          <SearchBox className="max-w-md" />
        </div>

        <div className="ms-auto flex items-center gap-2 md:ms-0">
          <button
            type="button"
            onClick={() => setMobileSearch(true)}
            aria-label={t('nav.openSearch')}
            className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-muted md:hidden"
          >
            <Search className="size-[18px]" aria-hidden />
          </button>
          <LanguageSwitch className="hidden sm:inline-flex" />
          <ThemeSwitch />
          <div className="hidden md:block">
            <UserMenu />
          </div>
        </div>
      </div>

      {mobileSearch && (
        <div className="fixed inset-0 z-[75] flex flex-col bg-bg/95 p-4 backdrop-blur-xl animate-fade-up md:hidden" role="dialog" aria-modal="true" aria-label={t('nav.search')}>
          <div className="mb-4 flex items-center gap-2">
            <SearchBox autoFocus className="flex-1" onDone={() => setMobileSearch(false)} inputId="mobile-search" />
            <button type="button" onClick={() => setMobileSearch(false)} aria-label={t('a11y.close')} className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface">
              <X className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
