import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Logo } from '@/components/navigation/Logo';
import { LanguageSwitch } from '@/components/navigation/LanguageSwitch';
import { ThemeSwitch } from '@/components/navigation/ThemeSwitch';
import { PageSkeleton } from '@/components/ui/Skeleton';

export function AuthLayout() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <img src="/hero/hero-banner.jpg" alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/40 via-bg/85 to-bg" aria-hidden />
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <ThemeSwitch />
        </div>
      </header>
      <main id="main" className="flex flex-1 items-center justify-center px-4 pb-12 pt-4 sm:px-6">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
