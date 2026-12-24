import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Modal } from '@/components/ui/Modal';
import { TextField } from '@/components/ui/Field';
import { formatNumber } from '@/utils/format';
import { toSlug } from '@/utils/localized';
import { AdminTable } from '../components/AdminTable';
import type { Genre } from '@/types/manga';

export function AdminGenres() {
  const { genres, manga, addGenre, renameGenre, deleteGenre } = useCatalog();
  const { lang, t } = useLang();
  const { show } = useToast();
  const [en, setEn] = useState('');
  const [ar, setAr] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Genre | null>(null);
  const [removing, setRemoving] = useState<Genre | null>(null);
  useDocumentMeta(`${t('admin.genreTitle')} · ${t('brand.name')}`);

  const countFor = (id: string) => manga.filter((m) => m.genres.includes(id)).length;
  const exists = (name: string, self?: string) =>
    genres.some((g) => g.id !== self && (g.name.en.toLowerCase() === name.toLowerCase() || toSlug(g.name.en) === toSlug(name)));

  const add = () => {
    if (!en.trim()) return setError(t('admin.genreName'));
    if (exists(en)) return setError(t('admin.genreExists'));
    const genre: Genre = { id: toSlug(en), name: { en: en.trim(), ar: ar.trim() || en.trim() } };
    if (!addGenre(genre)) return setError(t('toast.error.generic'));
    setEn('');
    setAr('');
    setError(null);
    show({ tone: 'success', title: t('admin.genreAdded') });
    return undefined;
  };

  const rows = genres.map((g) => ({
    id: g.id,
    cells: [
      <span key="n" className="font-semibold">{g.name[lang] || g.name.en}</span>,
      <span key="e" className="text-muted">{g.name.en}</span>,
      <span key="c" className="tabular-nums">{t('admin.genreTitles', { n: formatNumber(countFor(g.id), lang) })}</span>,
      <div key="a" className="flex items-center justify-end gap-1">
        <button type="button" aria-label={`${t('common.edit')}: ${g.name.en}`} onClick={() => setEditing(g)} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-fg/10 hover:text-primary"><Pencil className="size-4" aria-hidden /></button>
        <button type="button" aria-label={`${t('common.delete')}: ${g.name.en}`} onClick={() => {
          const n = countFor(g.id);
          if (n > 0) return show({ tone: 'error', title: t('admin.genreInUse', { n: formatNumber(n, lang) }) });
          setRemoving(g);
          return undefined;
        }} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-danger/10 hover:text-danger"><Trash2 className="size-4" aria-hidden /></button>
      </div>,
    ],
  }));

  return (
    <div className="space-y-6">
      <PageHeader title={t('admin.genreTitle')} subtitle={t('admin.genreSubtitle')} />
      <section className="panel grid gap-4 rounded-2xl p-5 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <TextField label={t('admin.genreName')} value={en} onChange={(e) => { setEn(e.target.value); setError(null); }} error={error ?? undefined} />
        <TextField label={t('admin.genreNameAr')} value={ar} onChange={(e) => setAr(e.target.value)} dir="rtl" />
        <Button variant="primary" onClick={add} icon={<Plus className="size-4" aria-hidden />}>{t('common.create')}</Button>
      </section>
      <AdminTable
        caption={t('admin.genreTitle')}
        empty={t('common.empty')}
        columns={[
          { key: 'n', header: t('explore.genre') },
          { key: 'e', header: 'English' },
          { key: 'c', header: t('admin.table.chapters') },
          { key: 'a', header: t('admin.table.actions'), className: 'text-end' },
        ]}
        rows={rows}
      />
      <GenreEditModal
        genre={editing}
        onClose={() => setEditing(null)}
        onSave={(name) => {
          if (!editing) return null;
          if (exists(name.en, editing.id)) return t('admin.genreExists');
          if (!renameGenre(editing.id, name)) return t('toast.error.generic');
          setEditing(null);
          show({ tone: 'success', title: t('admin.genreRenamed') });
          return null;
        }}
      />
      <ConfirmDialog
        open={!!removing}
        title={t('common.delete')}
        description={removing ? removing.name.en : ''}
        onCancel={() => setRemoving(null)}
        onConfirm={() => {
          if (removing) {
            deleteGenre(removing.id);
            show({ tone: 'success', title: t('admin.genreDeleted') });
          }
          setRemoving(null);
        }}
      />
    </div>
  );
}

function GenreEditModal({ genre, onClose, onSave }: {
  genre: Genre | null;
  onClose: () => void;
  onSave: (name: Genre['name']) => string | null;
}) {
  const { t } = useLang();
  return (
    <Modal open={!!genre} onClose={onClose} title={t('common.edit')} size="sm">
      {genre && <GenreEditForm key={genre.id} genre={genre} onSave={onSave} onCancel={onClose} />}
    </Modal>
  );
}

function GenreEditForm({ genre, onSave, onCancel }: { genre: Genre; onSave: (n: Genre['name']) => string | null; onCancel: () => void }) {
  const { t } = useLang();
  const [en, setEn] = useState(genre.name.en);
  const [ar, setAr] = useState(genre.name.ar);
  const [error, setError] = useState<string | null>(null);
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); const err = en.trim() ? onSave({ en: en.trim(), ar: ar.trim() || en.trim() }) : t('admin.genreName'); if (err) setError(err); }}>
      <TextField label={t('admin.genreName')} value={en} onChange={(e) => setEn(e.target.value)} error={error ?? undefined} />
      <TextField label={t('admin.genreNameAr')} value={ar} onChange={(e) => setAr(e.target.value)} dir="rtl" />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>{t('common.cancel')}</Button>
        <Button type="submit" variant="primary">{t('common.save')}</Button>
      </div>
    </form>
  );
}
