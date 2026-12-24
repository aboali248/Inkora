import { ArrowDown, ArrowUp, RotateCcw } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';
import { DEFAULT_SECTIONS } from '@/services/seed';
import type { HomeSection, HomeSectionKey } from '@/types/catalog';
import type { TKey } from '@/i18n';

const LABELS: Record<HomeSectionKey, TKey> = {
  continueReading: 'home.sections.continueReading',
  trending: 'home.sections.trending',
  latest: 'home.sections.latest',
  recentlyAdded: 'home.sections.recentlyAdded',
  popularManhwa: 'home.sections.popularManhwa',
  mostViewed: 'home.sections.mostViewed',
  topRated: 'home.sections.topRated',
  categories: 'home.sections.categories',
  recentChapters: 'home.sections.recentChapters',
};

export function AdminSections() {
  const { sections, setSections } = useCatalog();
  const { t } = useLang();
  const { show } = useToast();
  useDocumentMeta(`${t('admin.sec.title')} · ${t('brand.name')}`);

  const save = (next: HomeSection[], msg: TKey = 'admin.sec.updated') => {
    if (setSections(next)) show({ tone: 'success', title: t(msg) });
    else show({ tone: 'error', title: t('toast.error.generic') });
  };
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= sections.length) return;
    const next = [...sections];
    [next[i], next[j]] = [next[j]!, next[i]!];
    save(next);
  };
  const toggle = (i: number, enabled: boolean) => save(sections.map((s, idx) => (idx === i ? { ...s, enabled } : s)));

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('admin.sec.title')}
        subtitle={t('admin.sec.subtitle')}
        actions={
          <Button variant="secondary" size="sm" onClick={() => save(DEFAULT_SECTIONS.map((s) => ({ ...s })), 'admin.sec.resetDone')} icon={<RotateCcw className="size-4" aria-hidden />}>
            {t('admin.sec.resetDefault')}
          </Button>
        }
      />
      <ol className="space-y-2">
        {sections.map((s, i) => (
          <li key={s.key} className="panel flex items-center gap-3 rounded-2xl p-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/12 text-sm font-bold text-primary tabular-nums">{i + 1}</span>
            <span className={`min-w-0 flex-1 font-semibold ${s.enabled ? '' : 'text-muted line-through'}`}>{t(LABELS[s.key])}</span>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" aria-label={t('admin.sec.moveUp')} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="size-4" aria-hidden /></Button>
              <Button variant="ghost" size="icon" aria-label={t('admin.sec.moveDown')} disabled={i === sections.length - 1} onClick={() => move(i, 1)}><ArrowDown className="size-4" aria-hidden /></Button>
            </div>
            <Switch checked={s.enabled} onChange={(v) => toggle(i, v)} label={t(LABELS[s.key])} />
          </li>
        ))}
      </ol>
    </div>
  );
}
