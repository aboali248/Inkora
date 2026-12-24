import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { useLang } from '@/contexts/LanguageContext';
import { formatNumber } from '@/utils/format';
import { pick } from '@/utils/localized';
import type { Genre } from '@/types/manga';

const TINTS = [
  'from-primary/35 to-primary/5',
  'from-accent/35 to-accent/5',
  'from-fg/15 to-fg/[0.03]',
];

export function CategoriesSection({ items }: { items: Array<Genre & { count: number }> }) {
  const { t, lang } = useLang();
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="categories-title" className="animate-fade-up">
      <div id="categories-title">
        <SectionHeader title={t('home.sections.categories')} description={t('home.sections.categoriesDesc')} href="/explore" />
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((g, i) => (
          <li key={g.id}>
            <Link to={`/explore?genre=${encodeURIComponent(g.id)}`} className={`group flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-gradient-to-br ${TINTS[i % TINTS.length]} p-4 transition hover:-translate-y-0.5 hover:border-primary/50`}>
              <span className="text-base font-bold group-hover:text-primary">{pick(g.name, lang)}</span>
              <span className="text-xs text-muted">{t('admin.genreTitles', { n: formatNumber(g.count, lang) })}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
