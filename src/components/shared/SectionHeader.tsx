import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';

interface SectionHeaderProps {
  title: string;
  description?: string;
  href?: string;
  actions?: ReactNode;
}

export function SectionHeader({ title, description, href, actions }: SectionHeaderProps) {
  const { t } = useLang();
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {actions}
        {href && (
          <Link to={href} className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-primary hover:underline">
            {t('common.seeAll')}
            <ChevronRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        )}
      </div>
    </div>
  );
}
