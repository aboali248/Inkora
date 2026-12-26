import { Link } from 'react-router-dom';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';

interface LogoProps {
  compact?: boolean;
  /** Keep icon-only on small screens and show brand wordmark from `sm:` up. */
  responsive?: boolean;
}

export function Logo({ compact = false, responsive = false }: LogoProps) {
  const { t } = useLang();
  const showWordmark = !compact;
  return (
    <Link
      to="/"
      className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none"
      aria-label={t('brand.name')}
    >
      <img
        src="/logo.webp"
        alt=""
        aria-hidden
        decoding="async"
        className={cn(
          'shrink-0 object-contain drop-shadow-[0_2px_10px_rgba(124,58,237,0.35)] transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(167,139,250,0.7)]',
          compact ? 'size-10' : 'size-11',
        )}
      />
      {showWordmark && (
        <span className={cn('flex-col leading-none', responsive ? 'hidden sm:flex' : 'flex')}>
          <span className="bg-gradient-to-r from-fg via-fg to-primary bg-clip-text text-lg font-extrabold tracking-tight text-transparent">
            {t('brand.name')}
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">{t('brand.tagline')}</span>
        </span>
      )}
    </Link>
  );
}
