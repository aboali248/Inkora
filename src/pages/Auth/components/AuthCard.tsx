import type { ReactNode } from 'react';
import { BookOpen, Layers, RefreshCw } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  showBullets?: boolean;
}

export function AuthCard({ title, subtitle, children, footer, showBullets = true }: AuthCardProps) {
  const { t } = useLang();
  const bullets = [
    { icon: BookOpen, text: t('auth.bullet.read') },
    { icon: Layers, text: t('auth.bullet.track') },
    { icon: RefreshCw, text: t('auth.bullet.sync') },
  ];
  return (
    <div className="grid w-full max-w-4xl overflow-hidden rounded-[2rem] glass shadow-2xl animate-pop-in md:grid-cols-[1fr_1.1fr]">
      {showBullets && (
        <aside className="hidden flex-col justify-between gap-8 bg-gradient-to-br from-primary/25 via-primary/5 to-accent/15 p-10 md:flex">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">MangaVerse</p>
            <p className="text-3xl font-extrabold leading-tight">{t('brand.tagline')}</p>
          </div>
          <ul className="space-y-4">
            {bullets.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-fg/85">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-bg/60 text-primary"><Icon className="size-4" aria-hidden /></span>
                <span className="pt-1.5">{text}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <section className="p-6 sm:p-10">
        <header className="mb-7 space-y-2">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
          <p className="text-sm leading-relaxed text-muted">{subtitle}</p>
        </header>
        {children}
        {footer && <div className="mt-6 border-t border-line pt-6 text-center text-sm text-muted">{footer}</div>}
      </section>
    </div>
  );
}
