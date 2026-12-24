import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookCopy, BookOpen, Eye, Flag, Layers, RotateCcw, Star, Users } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { formatCompact, formatNumber, timeAgo } from '@/utils/format';
import { latestChapters } from '@/services/catalogService';
import { pick } from '@/utils/localized';
import { StatCard } from '../components/StatCard';
import type { MangaStatus, MangaType } from '@/types/manga';

export function AdminDashboard() {
  const { manga, chapters, reports, getMangaById, resetCatalog } = useCatalog();
  const { accounts } = useAuth();
  const { lang, t } = useLang();
  const { show } = useToast();
  const [confirm, setConfirm] = useState(false);
  useDocumentMeta(`${t('admin.title')} · ${t('brand.name')}`);

  const totals = useMemo(() => ({
    views: manga.reduce((sum, m) => sum + m.views, 0),
    featured: manga.filter((m) => m.featured).length,
    openReports: reports.filter((r) => r.status === 'open').length,
  }), [manga, reports]);

  const byType = (['manga', 'manhwa', 'manhua'] as MangaType[]).map((k) => ({ k, n: manga.filter((m) => m.type === k).length }));
  const byStatus = (['ongoing', 'completed', 'hiatus'] as MangaStatus[]).map((k) => ({ k, n: manga.filter((m) => m.status === k).length }));
  const maxType = Math.max(1, ...byType.map((x) => x.n));
  const maxStatus = Math.max(1, ...byStatus.map((x) => x.n));
  const recent = latestChapters(chapters, 6);

  return (
    <div className="space-y-8">
      <PageHeader
        title={t('admin.title')}
        subtitle={t('admin.subtitle')}
        actions={<Button variant="danger" size="sm" onClick={() => setConfirm(true)} icon={<RotateCcw className="size-4" aria-hidden />}>{t('admin.resetCatalog')}</Button>}
      />

      <section aria-label={t('admin.title')} className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label={t('admin.stats.titles')} value={formatNumber(manga.length, lang)} icon={<BookCopy className="size-5" aria-hidden />} />
        <StatCard label={t('admin.stats.chapters')} value={formatNumber(chapters.length, lang)} icon={<Layers className="size-5" aria-hidden />} />
        <StatCard label={t('admin.stats.users')} value={formatNumber(accounts.length, lang)} icon={<Users className="size-5" aria-hidden />} />
        <StatCard label={t('admin.stats.reports')} value={formatNumber(totals.openReports, lang)} icon={<Flag className="size-5" aria-hidden />} />
        <StatCard label={t('admin.stats.views')} value={formatCompact(totals.views, lang)} icon={<Eye className="size-5" aria-hidden />} />
        <StatCard label={t('admin.stats.featured')} value={formatNumber(totals.featured, lang)} icon={<Star className="size-5" aria-hidden />} />
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="recent-activity" className="panel rounded-2xl p-5">
          <h2 id="recent-activity" className="mb-4 text-lg font-bold">{t('admin.recentActivity')}</h2>
          <ul className="divide-y divide-line">
            {recent.map((c) => {
              const m = getMangaById(c.mangaId);
              if (!m) return null;
              return (
                <li key={c.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{pick(m.title, lang)}</p>
                    <p className="text-xs text-muted">{t('common.chapter')} {c.number} · {c.pages.length} {t('common.pages')}</p>
                  </div>
                  <time dateTime={c.publishedAt} className="shrink-0 text-xs text-muted">{timeAgo(c.publishedAt, lang)}</time>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/admin/chapters"><Button variant="secondary" size="sm" icon={<BookOpen className="size-4" aria-hidden />}>{t('admin.nav.chapters')}</Button></Link>
            <Link to="/admin/moderation"><Button variant="secondary" size="sm" icon={<Flag className="size-4" aria-hidden />}>{t('admin.nav.moderation')}</Button></Link>
          </div>
        </section>

        <div className="space-y-6">
          <BarPanel title={t('admin.byType')} rows={byType.map((x) => ({ label: t(`type.${x.k}`), n: x.n }))} max={maxType} />
          <BarPanel title={t('admin.byStatus')} rows={byStatus.map((x) => ({ label: t(`status.${x.k}`), n: x.n }))} max={maxStatus} />
        </div>
      </div>

      <ConfirmDialog
        open={confirm}
        title={t('admin.resetCatalog')}
        description={t('admin.resetCatalogText')}
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false);
          const ok = resetCatalog();
          show(ok ? { tone: 'success', title: t('admin.resetCatalogDone') } : { tone: 'error', title: t('toast.error.generic') });
        }}
      />
    </div>
  );
}

function BarPanel({ title, rows, max }: { title: string; rows: Array<{ label: string; n: number }>; max: number }) {
  const { lang } = useLang();
  return (
    <section className="panel rounded-2xl p-5">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.label} className="space-y-1.5">
            <div className="flex justify-between text-sm"><span>{r.label}</span><span className="font-semibold tabular-nums">{formatNumber(r.n, lang)}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-fg/8">
              <div className="h-full rounded-full btn-brand transition-all duration-700" style={{ width: `${(r.n / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
