import { Link } from 'react-router-dom';
import { useLang } from '@/contexts/LanguageContext';
import { Logo } from './Logo';
import { LanguageSwitch } from './LanguageSwitch';

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-20 border-t border-line bg-surface/60 pb-24 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted">{t('footer.about')}</p>
          <p className="text-xs text-muted">{t('footer.legal')}</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">{t('footer.explore')}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-primary" to="/explore">{t('nav.explore')}</Link></li>
            <li><Link className="hover:text-primary" to="/latest">{t('nav.latest')}</Link></li>
            <li><Link className="hover:text-primary" to="/search">{t('nav.search')}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">{t('footer.account')}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-primary" to="/library">{t('nav.library')}</Link></li>
            <li><Link className="hover:text-primary" to="/history">{t('nav.history')}</Link></li>
            <li><Link className="hover:text-primary" to="/profile">{t('nav.profile')}</Link></li>
          </ul>
          <div className="mt-6 space-y-2">
            <p className="text-xs font-semibold text-muted">{t('footer.language')}</p>
            <LanguageSwitch />
          </div>
        </div>
      </div>
      <div className="border-t border-line px-4 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {t('brand.name')}. {t('footer.rights')}
      </div>
    </footer>
  );
}
