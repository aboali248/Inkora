import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Button } from '@/components/ui/Button';

export function NotFound() {
  const { t } = useLang();
  useDocumentMeta(`${t('notfound.title')} · ${t('brand.name')}`);
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-md flex-col items-center justify-center gap-5 px-4 py-16 text-center animate-fade-up">
      <p className="text-7xl font-black text-gradient">404</p>
      <h1 className="text-2xl font-extrabold">{t('notfound.title')}</h1>
      <p className="text-sm text-muted">{t('notfound.text')}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/"><Button variant="primary" icon={<Compass className="size-4" aria-hidden />}>{t('common.backHome')}</Button></Link>
        <Link to="/explore"><Button variant="secondary">{t('nav.explore')}</Button></Link>
      </div>
    </div>
  );
}
