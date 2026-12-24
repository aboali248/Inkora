import { Link } from 'react-router-dom';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { cn } from '@/utils/cn';

export function GenreChip({ id, className, asLink = true }: { id: string; className?: string; asLink?: boolean }) {
  const { genres } = useCatalog();
  const { lang } = useLang();
  const genre = genres.find((g) => g.id === id);
  const label = genre ? pick(genre.name, lang) : id;
  const cls = cn(
    'inline-flex items-center rounded-full border border-line bg-fg/5 px-3 py-1 text-xs font-semibold text-fg transition hover:border-primary/50 hover:text-primary',
    className,
  );
  return asLink ? (
    <Link to={`/explore?genre=${encodeURIComponent(id)}`} className={cls}>{label}</Link>
  ) : (
    <span className={cls}>{label}</span>
  );
}

export function TagChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
      #{label}
    </span>
  );
}
