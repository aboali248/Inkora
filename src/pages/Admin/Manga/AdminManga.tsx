import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Star, Trash2 } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useDebounce } from '@/hooks/useDebounce';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { TextField } from '@/components/ui/Field';
import { CoverImage } from '@/components/manga/CoverImage';
import { StatusBadge, TypeBadge } from '@/components/manga/MangaBadges';
import { formatCompact, formatNumber } from '@/utils/format';
import { filterManga } from '@/services/catalogService';
import { pick } from '@/utils/localized';
import { chaptersOf } from '@/services/catalogService';
import { AdminTable } from '../components/AdminTable';
import { MangaFormModal, buildManga, draftFrom, validateDraft, type MangaDraft } from '../components/MangaFormModal';
import type { Manga } from '@/types/manga';
import type { TKey } from '@/i18n';

type Editing = { mode: 'create' } | { mode: 'edit'; manga: Manga } | null;

export function AdminManga() {
  const { manga, chapters, genres, upsertManga, deleteManga, setFeatured } = useCatalog();
  const { lang, t } = useLang();
  const { show } = useToast();
  const [q, setQ] = useState('');
  const query = useDebounce(q, 200);
  const [editing, setEditing] = useState<Editing>(null);
  const [removing, setRemoving] = useState<Manga | null>(null);
  useDocumentMeta(`${t('admin.mangaTitle')} · ${t('brand.name')}`);

  const rows = useMemo(() => filterManga(manga, { query, sort: 'title' }, lang), [manga, query, lang]);

  const save = (draft: MangaDraft): TKey | null => {
    const selfSlug = editing?.mode === 'edit' ? editing.manga.slug : undefined;
    const err = validateDraft(draft, manga.map((m) => m.slug), selfSlug);
    if (err) return err;
    const existing = editing?.mode === 'edit' ? editing.manga : null;
    const next = buildManga(draft, existing);
    if (!upsertManga(next)) return 'toast.error.generic';
    setEditing(null);
    show({ tone: 'success', title: existing ? t('admin.mangaSaved') : t('admin.mangaCreated') });
    return null;
  };

  const tableRows = rows.map((m) => ({
    id: m.id,
    cells: [
      <div key="t" className="flex items-center gap-3">
        <CoverImage src={m.cover} alt="" className="aspect-[2/3] w-9 shrink-0 rounded-md" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{pick(m.title, lang)}</p>
          <p className="truncate text-xs text-muted">{m.slug}</p>
        </div>
      </div>,
      <TypeBadge key="ty" type={m.type} />,
      <StatusBadge key="s" status={m.status} />,
      <span key="c" className="tabular-nums">{formatNumber(chaptersOf(chapters, m.id).length, lang)}</span>,
      <span key="v" className="tabular-nums">{formatCompact(m.views, lang)}</span>,
      <div key="a" className="flex items-center justify-end gap-1">
        <button type="button" aria-label={t('admin.form.featured')} aria-pressed={m.featured} onClick={() => {
          if (!m.featured && manga.filter((x) => x.featured).length >= 5) return show({ tone: 'error', title: t('admin.feat.tooMany') });
          setFeatured(m.id, !m.featured);
          return undefined;
        }} className={`grid size-9 place-items-center rounded-lg transition hover:bg-fg/10 ${m.featured ? 'text-warning' : 'text-muted'}`}>
          <Star className={`size-4 ${m.featured ? 'fill-current' : ''}`} aria-hidden />
        </button>
        <button type="button" aria-label={`${t('common.edit')}: ${pick(m.title, lang)}`} onClick={() => setEditing({ mode: 'edit', manga: m })} className="grid size-9 place-items-center rounded-lg text-muted transition hover:bg-fg/10 hover:text-primary">
          <Pencil className="size-4" aria-hidden />
        </button>
        <button type="button" aria-label={`${t('common.delete')}: ${pick(m.title, lang)}`} onClick={() => setRemoving(m)} className="grid size-9 place-items-center rounded-lg text-muted transition hover:bg-danger/10 hover:text-danger">
          <Trash2 className="size-4" aria-hidden />
        </button>
      </div>,
    ],
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('admin.mangaTitle')}
        subtitle={t('admin.mangaSubtitle')}
        actions={<Button variant="primary" onClick={() => setEditing({ mode: 'create' })} icon={<Plus className="size-4" aria-hidden />}>{t('admin.addManga')}</Button>}
      />
      <div className="relative max-w-md">
        <TextField label={t('common.search')} type="search" value={q} onChange={(e) => setQ(e.target.value)} className="ps-10" wrapperClassName="w-full" />
        <Search className="pointer-events-none absolute start-3.5 top-[2.35rem] size-4 text-muted" aria-hidden />
      </div>
      <AdminTable
        caption={t('admin.mangaTitle')}
        empty={t('admin.table.empty')}
        columns={[
          { key: 't', header: t('admin.table.title') },
          { key: 'ty', header: t('admin.table.type') },
          { key: 's', header: t('admin.table.status') },
          { key: 'c', header: t('admin.table.chapters') },
          { key: 'v', header: t('admin.table.views') },
          { key: 'a', header: t('admin.table.actions'), className: 'text-end' },
        ]}
        rows={tableRows}
      />

      {editing && (
        <MangaFormModal
          key={editing.mode === 'edit' ? editing.manga.id : 'new'}
          open
          title={editing.mode === 'edit' ? t('admin.editManga') : t('admin.addManga')}
          initial={draftFrom(editing.mode === 'edit' ? editing.manga : null)}
          genres={genres}
          onClose={() => setEditing(null)}
          onSubmit={save}
        />
      )}
      <ConfirmDialog
        open={!!removing}
        title={t('admin.deleteManga')}
        description={t('admin.deleteMangaText')}
        onCancel={() => setRemoving(null)}
        onConfirm={() => {
          if (removing) {
            deleteManga(removing.id);
            show({ tone: 'success', title: t('admin.deleted') });
          }
          setRemoving(null);
        }}
      />
    </div>
  );
}
