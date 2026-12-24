import { useMemo, useState } from 'react';
import { Pencil, Plus, Trash2, ListMusic, X } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { useToast } from '@/contexts/ToastContext';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { MangaGrid } from '@/components/manga/MangaGrid';
import { formatNumber } from '@/utils/format';
import { ListNameModal } from './ListNameModal';
import type { CustomList } from '@/types/user';

export function CustomLists() {
  const { t, lang } = useLang();
  const { show } = useToast();
  const { lists, createList, renameList, deleteList, toggleInList } = useLibrary();
  const { getMangaById } = useCatalog();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [renaming, setRenaming] = useState<CustomList | null>(null);
  const [deleting, setDeleting] = useState<CustomList | null>(null);
  const active = lists.find((l) => l.id === activeId) ?? null;
  const activeManga = useMemo(
    () => (active ? active.mangaIds.map((id) => getMangaById(id)).filter((m): m is NonNullable<typeof m> => !!m) : []),
    [active, getMangaById],
  );

  if (lists.length === 0) {
    return (
      <>
        <EmptyState
          icon={<ListMusic className="size-7" aria-hidden />}
          title={t('lib.noLists')}
          text={t('lib.listEmpty')}
          action={<Button variant="primary" onClick={() => setCreating(true)} icon={<Plus className="size-4" aria-hidden />}>{t('lib.newList')}</Button>}
        />
        <ListNameModal open={creating} title={t('lib.newList')} onClose={() => setCreating(false)} onSubmit={(name) => {
          const res = createList(name);
          if (!res.ok) return t(res.error);
          show({ tone: 'success', title: t('lib.createdList') });
          return null;
        }} />
      </>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">{t('lib.listsCount', { n: formatNumber(lists.length, lang) })}</p>
        <Button variant="primary" size="sm" onClick={() => setCreating(true)} icon={<Plus className="size-4" aria-hidden />}>{t('lib.newList')}</Button>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {lists.map((list) => (
          <li key={list.id}>
            <button
              type="button"
              onClick={() => setActiveId(list.id === activeId ? null : list.id)}
              aria-pressed={list.id === activeId}
              className={`panel flex w-full items-center justify-between gap-3 rounded-2xl p-4 text-start transition hover:border-primary/40 ${list.id === activeId ? 'border-primary/60 bg-primary/5' : ''}`}
            >
              <span className="min-w-0">
                <span className="block truncate font-bold">{list.name}</span>
                <span className="text-xs text-muted">{t('lib.count', { n: formatNumber(list.mangaIds.length, lang) })}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1">
                <span role="button" tabIndex={0} aria-label={t('lib.renameList')} onClick={(e) => { e.stopPropagation(); setRenaming(list); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); setRenaming(list); } }} className="grid size-9 place-items-center rounded-lg hover:bg-fg/10">
                  <Pencil className="size-4" aria-hidden />
                </span>
                <span role="button" tabIndex={0} aria-label={t('lib.deleteList')} onClick={(e) => { e.stopPropagation(); setDeleting(list); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); setDeleting(list); } }} className="grid size-9 place-items-center rounded-lg text-danger hover:bg-danger/10">
                  <Trash2 className="size-4" aria-hidden />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <section aria-label={active.name} className="space-y-4 animate-fade-up">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold">{active.name}</h3>
            <Button variant="ghost" size="sm" onClick={() => setActiveId(null)} icon={<X className="size-4" aria-hidden />}>{t('common.close')}</Button>
          </div>
          {activeManga.length === 0 ? (
            <EmptyState icon={<ListMusic className="size-6" aria-hidden />} title={t('lib.listEmpty')} className="py-10" />
          ) : (
            <>
              <MangaGrid items={activeManga} />
              <div className="flex flex-wrap gap-2">
                {activeManga.map((m) => (
                  <Button key={m.id} variant="ghost" size="sm" onClick={() => { toggleInList(active.id, m.id); show({ tone: 'info', title: t('lib.removedFromList', { name: active.name }) }); }}>
                    {t('common.remove')}: {m.title.en}
                  </Button>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      <ListNameModal open={creating} title={t('lib.newList')} onClose={() => setCreating(false)} onSubmit={(name) => {
        const res = createList(name);
        if (!res.ok) return t(res.error);
        show({ tone: 'success', title: t('lib.createdList') });
        return null;
      }} />
      <ListNameModal open={!!renaming} initial={renaming?.name} title={t('lib.renameList')} onClose={() => setRenaming(null)} onSubmit={(name) => {
        if (!renaming) return null;
        const res = renameList(renaming.id, name);
        if (!res.ok) return t(res.error);
        show({ tone: 'success', title: t('lib.renamedList') });
        return null;
      }} />
      <ConfirmDialog
        open={!!deleting}
        title={t('lib.deleteList')}
        description={t('lib.deleteListText')}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteList(deleting.id);
            if (activeId === deleting.id) setActiveId(null);
            show({ tone: 'success', title: t('lib.deletedList') });
          }
          setDeleting(null);
        }}
      />
    </div>
  );
}
