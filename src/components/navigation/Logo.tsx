import { Link } from 'react-router-dom';
import { useLang } from '@/contexts/LanguageContext';

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <Link to="/" className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none" aria-label={t('brand.name')}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0 transition group-hover:rotate-6" aria-hidden>
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B58AFF" />
            <stop offset="1" stopColor="#FF6B9D" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="#191824" />
        <path d="M14 46V18l12 16 8-10 16 22H14z" fill="url(#logo-g)" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-tight">{t('brand.name')}</span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">{t('brand.tagline')}</span>
        </span>
      )}
    </Link>
  );
}
