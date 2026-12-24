import { Languages } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="radiogroup" aria-label={t('nav.language')} className={cn('inline-flex items-center gap-0.5 rounded-xl border border-line bg-surface p-0.5', className)}>
      <Languages className="ms-2 me-1 size-4 text-muted" aria-hidden />
      {(['en', 'ar'] as const).map((code) => (
        <button
          key={code}
          type="button"
          role="radio"
          aria-checked={lang === code}
          lang={code}
          onClick={() => setLang(code)}
          className={cn(
            'h-8 rounded-lg px-2.5 text-xs font-bold transition',
            lang === code ? 'btn-brand' : 'text-muted hover:text-fg',
          )}
        >
          {code === 'en' ? 'EN' : 'عربي'}
        </button>
      ))}
    </div>
  );
}
