import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { History as HistoryIcon, Trash2 } from 'lucide-react';
import { useHistory } from '@/contexts/HistoryContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { dayKey } from '@/utils/format';
import { HistoryRow } from './components/HistoryRow';
import type { HistoryItem } from '@/types/user';

type Group = { key: 'today' | 'yesterday' | 'earlier'; items: HistoryItem[] };

export function History() {
  const { items, removeItem, clearAll } = useHistory();
  const { getMangaById, chapters } = useCatalog();
  const { t } = useLang();
  const { show } = useToast();
  const [pending, setPending] = useState<{ kind: 'one' | 'all'; mangaId?: string } | null>(null);
  useDocumentMeta(`${t('hist.title')} · ${t('brand.name')}`, t('hist.subtitle'));

  const groups = useMemo<Group[]>(() => {
    const today = dayKey(new Date().toISOString());
    const yesterday = dayKey(new Date(Date.now() - 86_400_000).toISOString());
    const buckets: Record<Group['key'], HistoryItem[]> = { today: [], yesterday: [], earlier: [] };
    for (const item of items) {
      const k = dayKey(item.updatedAt);
      buckets[k === today ? 'today' : k === yesterday ? 'yesterday' : 'earlier'].push(item);
    }
    return (['today', 'yesterday', 'earlier'] as const).map((key) => ({ key, items: buckets[key] })).filter((g) => g.items.length);
  }, [items]);

  const rowFor = (item: HistoryItem) => {
    const manga = getMangaById(item.mangaId);
    const chapter = chapters.find((c) => c.id === item.chapterId);
    return manga && chapter ? { manga, chapter } : null;
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <PageHeader
        title={t('hist.title')}
        subtitle={t('hist.subtitle')}
        actions={items.length > 0 ? (
          <Button variant="danger" size="sm" onClick={() => setPending({ kind: 'all' })} icon={<Trash2 className="size-4" aria-hidden />}>{t('hist.clearAll')}</Button>
        ) : undefined}
      />

      {groups.length === 0 ? (
        <EmptyState
          icon={<HistoryIcon className="size-7" aria-hidden />}
          title={t('hist.empty')}
          text={t('hist.emptyText')}
          action={<Link to="/explore"><Button variant="primary">{t('lib.browse')}</Button></Link>}
        />
      ) : (
        groups.map((group) => (
          <section key={group.key} aria-labelledby={`hist-${group.key}`} className="space-y-3">
            <h2 id={`hist-${group.key}`} className="text-xs font-bold uppercase tracking-[0.18em] text-muted">{t(`hist.${group.key}`)}</h2>
            <ul className="space-y-3">
              {group.items.map((item) => {
                const row = rowFor(item);
                if (!row) return null;
                return (
                  <HistoryRow
                    key={item.mangaId}
                    item={item}
                    manga={row.manga}
                    chapter={row.chapter}
                    onRemove={() => setPending({ kind: 'one', mangaId: item.mangaId })}
                  />
                );
              })}
            </ul>
          </section>
        ))
      )}

      <ConfirmDialog
        open={!!pending}
        title={pending?.kind === 'all' ? t('hist.clearAll') : t('hist.remove')}
        description={pending?.kind === 'all' ? t('hist.clearConfirm') : t('hist.removeConfirm')}
        onCancel={() => setPending(null)}
        onConfirm={() => {
          if (pending?.kind === 'all') {
            clearAll();
            show({ tone: 'success', title: t('hist.cleared') });
          } else if (pending?.mangaId) {
            removeItem(pending.mangaId);
            show({ tone: 'success', title: t('hist.removed') });
          }
          setPending(null);
        }}
      />
    </div>
  );
}
