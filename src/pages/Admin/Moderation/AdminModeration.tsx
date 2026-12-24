import { useMemo, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Segmented } from '@/components/ui/Segmented';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { timeAgo } from '@/utils/format';
import type { Report, ReportStatus, ReportType } from '@/types/catalog';

const TYPE_TONE: Record<ReportType, BadgeTone> = { manga: 'primary', chapter: 'accent', comment: 'warning' };

export function AdminModeration() {
  const { reports, setReportStatus } = useCatalog();
  const { lang, t } = useLang();
  const { show } = useToast();
  const [filter, setFilter] = useState<ReportStatus>('open');
  useDocumentMeta(`${t('admin.mod.title')} · ${t('brand.name')}`);

  const counts = useMemo(() => ({
    open: reports.filter((r) => r.status === 'open').length,
    resolved: reports.filter((r) => r.status === 'resolved').length,
    dismissed: reports.filter((r) => r.status === 'dismissed').length,
  }), [reports]);
  const list = reports.filter((r) => r.status === filter);

  const act = (r: Report, status: ReportStatus) => {
    setReportStatus(r.id, status);
    show({ tone: 'success', title: t('admin.mod.updated') });
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t('admin.mod.title')} subtitle={t('admin.mod.subtitle')} />
      <Segmented
        label={t('admin.mod.title')}
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'open', label: `${t('admin.mod.open')} (${counts.open})` },
          { value: 'resolved', label: `${t('admin.mod.resolved')} (${counts.resolved})` },
          { value: 'dismissed', label: `${t('admin.mod.dismissed')} (${counts.dismissed})` },
        ]}
      />
      {list.length === 0 ? (
        <EmptyState icon={<Check className="size-7" aria-hidden />} title={t('admin.mod.empty')} />
      ) : (
        <ul className="grid gap-3 lg:grid-cols-2">
          {list.map((r) => (
            <li key={r.id} className="panel space-y-4 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone={TYPE_TONE[r.type]}>{r.type}</Badge>
                <time dateTime={r.createdAt} className="text-xs text-muted">{timeAgo(r.createdAt, lang)}</time>
              </div>
              <dl className="space-y-2 text-sm">
                <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t('admin.mod.target')}</dt><dd className="font-semibold">{r.targetLabel}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t('admin.mod.reason')}</dt><dd>{r.reason}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t('admin.mod.by')}</dt><dd className="text-muted">@{r.reporter}</dd></div>
              </dl>
              <div className="flex flex-wrap gap-2">
                {r.status === 'open' ? (
                  <>
                    <Button size="sm" variant="primary" onClick={() => act(r, 'resolved')} icon={<Check className="size-4" aria-hidden />}>{t('admin.mod.resolve')}</Button>
                    <Button size="sm" variant="secondary" onClick={() => act(r, 'dismissed')} icon={<X className="size-4" aria-hidden />}>{t('admin.mod.dismiss')}</Button>
                  </>
                ) : (
                  <Button size="sm" variant="secondary" onClick={() => act(r, 'open')} icon={<RotateCcw className="size-4" aria-hidden />}>{t('admin.mod.reopen')}</Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
