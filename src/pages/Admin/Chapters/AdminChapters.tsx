import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ImagePlus, Plus, Trash2, Eraser } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { SelectField, TextField } from '@/components/ui/Field';
import { formatDate, formatNumber } from '@/utils/format';
import { chaptersOf } from '@/services/catalogService';
import { compressImage } from '@/utils/compressImage';
import { pick } from '@/utils/localized';
import { AdminTable } from '../components/AdminTable';
import type { Chapter } from '@/types/manga';

export function AdminChapters() {
  const { manga, chapters, upsertChapter, deleteChapter, setChapterPages } = useCatalog();
  const { lang, t } = useLang();
  const { show } = useToast();
  const [mangaId, setMangaId] = useState(manga[0]?.id ?? '');
  const [number, setNumber] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [removing, setRemoving] = useState<Chapter | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const fileRefs = useRef(new Map<string, HTMLInputElement>());
  useDocumentMeta(`${t('admin.chapterTitle')} · ${t('brand.name')}`);

  const current = manga.find((m) => m.id === mangaId);
  const list = useMemo(() => (current ? chaptersOf(chapters, current.id).reverse() : []), [chapters, current]);

  const addChapter = () => {
    const n = Number(number);
    if (!current || !Number.isInteger(n) || n < 1) return setError(t('admin.chapterNumber'));
    if (list.some((c) => c.number === n)) return setError(t('admin.chapterExists'));
    const chapter: Chapter = {
      id: `${current.id}-c${n}`,
      mangaId: current.id,
      number: n,
      title: name.trim() ? { en: name.trim(), ar: name.trim() } : null,
      pages: [],
      publishedAt: new Date().toISOString(),
      views: 0,
    };
    if (!upsertChapter(chapter)) return setError(t('toast.error.generic'));
    setNumber('');
    setName('');
    setError(null);
    show({ tone: 'success', title: t('admin.chapterAdded') });
    return undefined;
  };

  const uploadPages = async (chapter: Chapter, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusyId(chapter.id);
    try {
      const sorted = Array.from(files).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      const pages: string[] = [];
      for (const f of sorted) pages.push(await compressImage(f));
      if (setChapterPages(chapter.id, pages)) show({ tone: 'success', title: t('admin.pagesUploaded', { n: formatNumber(pages.length, lang) }) });
      else show({ tone: 'error', title: t('admin.uploadFailed') });
    } catch {
      show({ tone: 'error', title: t('admin.uploadFailed') });
    } finally {
      setBusyId(null);
    }
  };

  const rows = list.map((c) => ({
    id: c.id,
    cells: [
      <span key="n" className="font-bold tabular-nums">{formatNumber(c.number, lang)}</span>,
      <span key="t" className="text-muted">{c.title ? c.title[lang] || c.title.en : '—'}</span>,
      <span key="p" className="tabular-nums">{formatNumber(c.pages.length, lang)}</span>,
      <time key="d" dateTime={c.publishedAt} className="text-muted">{formatDate(c.publishedAt, lang)}</time>,
      <div key="a" className="flex items-center justify-end gap-1">
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          ref={(el) => { if (el) fileRefs.current.set(c.id, el); }}
          onChange={(e) => { uploadPages(c, e.target.files); e.target.value = ''; }}
        />
        <Button size="sm" variant="secondary" loading={busyId === c.id} onClick={() => fileRefs.current.get(c.id)?.click()} icon={<ImagePlus className="size-4" aria-hidden />}>
          <span className="hidden md:inline">{t('admin.uploadPages')}</span>
        </Button>
        <Link to={`/read/${c.id}`} aria-label={`${t('admin.nav.chapters')} ${c.number}`} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-fg/10 hover:text-primary">
          <ExternalLink className="size-4" aria-hidden />
        </Link>
        <button type="button" aria-label={t('admin.clearPages')} disabled={c.pages.length === 0} onClick={() => { setChapterPages(c.id, []); show({ tone: 'info', title: t('admin.pagesCleared') }); }} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-fg/10 disabled:opacity-30">
          <Eraser className="size-4" aria-hidden />
        </button>
        <button type="button" aria-label={t('admin.deleteChapter')} onClick={() => setRemoving(c)} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-danger/10 hover:text-danger">
          <Trash2 className="size-4" aria-hidden />
        </button>
      </div>,
    ],
  }));

  return (
    <div className="space-y-6">
      <PageHeader title={t('admin.chapterTitle')} subtitle={t('admin.chapterSubtitle')} />

      <section className="panel grid gap-4 rounded-2xl p-5 md:grid-cols-[1.3fr_0.7fr_1fr_auto] md:items-end" aria-label={t('admin.addChapter')}>
        <SelectField label={t('admin.selectManga')} value={mangaId} onChange={(e) => setMangaId(e.target.value)} options={manga.map((m) => ({ value: m.id, label: pick(m.title, lang) }))} />
        <TextField label={t('admin.chapterNumber')} type="number" min={1} value={number} onChange={(e) => { setNumber(e.target.value); setError(null); }} error={error ?? undefined} />
        <TextField label={t('admin.chapterName')} value={name} onChange={(e) => setName(e.target.value)} />
        <Button variant="primary" onClick={addChapter} icon={<Plus className="size-4" aria-hidden />}>{t('admin.addChapter')}</Button>
        <p className="text-xs text-muted md:col-span-4">{t('admin.uploadHint')}</p>
      </section>

      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">{t('admin.noChapters')}</p>
      ) : (
        <AdminTable
          caption={t('admin.chapterTitle')}
          empty={t('admin.noChapters')}
          columns={[
            { key: 'n', header: t('admin.chapterNumber') },
            { key: 't', header: t('admin.chapterName') },
            { key: 'p', header: t('common.pages') },
            { key: 'd', header: t('latest.published') },
            { key: 'a', header: t('admin.table.actions'), className: 'text-end' },
          ]}
          rows={rows}
        />
      )}

      <ConfirmDialog
        open={!!removing}
        title={t('admin.deleteChapter')}
        description={t('admin.deleteChapterText')}
        onCancel={() => setRemoving(null)}
        onConfirm={() => {
          if (removing) {
            deleteChapter(removing.id);
            show({ tone: 'success', title: t('admin.chapterDeleted') });
          }
          setRemoving(null);
        }}
      />
    </div>
  );
}
