import { Star } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { formatRating } from '@/utils/format';

export function Rating({ value, showValue = true, size = 'sm' }: { value: number; showValue?: boolean; size?: 'sm' | 'md' }) {
  const { t, lang } = useLang();
  const px = size === 'md' ? 'size-5' : 'size-3.5';
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-warning" aria-label={t('a11y.rating', { n: formatRating(value, 'en') })}>
      <Star className={`${px} fill-current`} aria-hidden />
      {showValue && <span className="text-fg">{formatRating(value, lang)}</span>}
    </span>
  );
}
