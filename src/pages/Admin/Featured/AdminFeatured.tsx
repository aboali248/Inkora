import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Switch } from '@/components/ui/Switch';
import { Badge } from '@/components/ui/Badge';
import { CoverImage } from '@/components/manga/CoverImage';
import { StatusBadge, TypeBadge } from '@/components/manga/MangaBadges';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';
import { EmptyState } from '@/components/ui/EmptyState';
import { Star } from 'lucide-react';

const MAX_FEATURED = 5;

export function AdminFeatured() {
  const { manga, setFeatured } = useCatalog();
  const { lang, t } = useLang();
  const { show } = useToast();
  useDocumentMeta(`${t('admin.feat.title')} · ${t('brand.name')}`);

  const featured = manga.filter((m) => m.featured);
  const toggle = (id: string, next: boolean) => {
    if (next && featured.length >= MAX_FEATURED) return show({ tone: 'error', title: t('admin.feat.tooMany') });
    if (!setFeatured(id, next)) return show({ tone: 'error', title: t('toast.error.generic') });
    return show({ tone: 'success', title: t('admin.feat.updated') });
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t('admin.feat.title')} subtitle={t('admin.feat.subtitle')} actions={<Badge tone="primary">{t('admin.feat.count', { n: formatNumber(featured.length, lang) })}</Badge>} />
      {featured.length === 0 && <EmptyState icon={<Star className="size-7" aria-hidden />} title={t('admin.feat.empty')} />}
      <ul className="grid gap-3 md:grid-cols-2">
        {manga.map((m) => (
          <li key={m.id} className="panel flex items-center gap-4 rounded-2xl p-3">
            <CoverImage src={m.cover} alt="" className="aspect-[2/3] w-12 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="truncate font-semibold">{pick(m.title, lang)}</p>
              <div className="flex flex-wrap gap-1.5"><TypeBadge type={m.type} /><StatusBadge status={m.status} /></div>
            </div>
            <div className="flex flex-col items-center gap-1 text-xs text-muted">
              <Switch checked={m.featured} onChange={(v) => toggle(m.id, v)} label={`${t('admin.form.featured')}: ${pick(m.title, lang)}`} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
