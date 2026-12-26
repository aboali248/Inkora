import { useState } from 'react';
import { ImagePlus } from 'lucide-react';
import type { Genre, Manga, MangaStatus, MangaType } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { SelectField, TextAreaField, TextField } from '@/components/ui/Field';
import { Switch } from '@/components/ui/Switch';
import { pick, splitList, toSlug, uid } from '@/utils/localized';
import { compressImage } from '@/utils/compressImage';
import { cn } from '@/utils/cn';
import type { TKey } from '@/i18n';

export interface MangaDraft {
  titleEn: string;
  titleAr: string;
  slug: string;
  alt: string;
  authors: string;
  artists: string;
  genres: string[];
  tags: string;
  descEn: string;
  descAr: string;
  type: MangaType;
  status: MangaStatus;
  year: number;
  rating: number;
  cover: string;
  banner: string;
  featured: boolean;
}

export function draftFrom(m: Manga | null): MangaDraft {
  return {
    titleEn: m?.title.en ?? '',
    titleAr: m?.title.ar ?? '',
    slug: m?.slug ?? '',
    alt: m?.altTitles.join(', ') ?? '',
    authors: m?.authors.join(', ') ?? '',
    artists: m?.artists.join(', ') ?? '',
    genres: m?.genres ?? [],
    tags: m?.tags.join(', ') ?? '',
    descEn: m?.description.en ?? '',
    descAr: m?.description.ar ?? '',
    type: m?.type ?? 'manga',
    status: m?.status ?? 'ongoing',
    year: m?.year ?? new Date().getFullYear(),
    rating: m?.rating ?? 4,
    cover: m?.cover ?? '',
    banner: m?.banner ?? '',
    featured: m?.featured ?? false,
  };
}

/** Converts the form draft into a Manga record, keeping stats for existing titles. */
export function buildManga(draft: MangaDraft, existing: Manga | null): Manga {
  const now = new Date().toISOString();
  const cover = draft.cover || '/covers/moonlit-blade.webp';
  return {
    id: existing?.id ?? uid('manga'),
    slug: draft.slug || toSlug(draft.titleEn),
    title: { en: draft.titleEn.trim(), ar: draft.titleAr.trim() || draft.titleEn.trim() },
    altTitles: splitList(draft.alt),
    cover,
    banner: draft.banner || cover,
    type: draft.type,
    status: draft.status,
    year: draft.year,
    rating: draft.rating,
    views: existing?.views ?? 0,
    popularity: existing?.popularity ?? 50,
    authors: splitList(draft.authors),
    artists: splitList(draft.artists),
    genres: draft.genres,
    tags: splitList(draft.tags),
    description: { en: draft.descEn.trim(), ar: draft.descAr.trim() || draft.descEn.trim() },
    updatedAt: existing?.updatedAt ?? now,
    addedAt: existing?.addedAt ?? now,
    featured: draft.featured,
  };
}

export function validateDraft(d: MangaDraft, existingSlugs: string[], selfSlug?: string): TKey | null {
  if (!d.titleEn.trim() || !d.descEn.trim()) return 'admin.form.required';
  const slug = d.slug || toSlug(d.titleEn);
  if (existingSlugs.some((s) => s === slug && s !== selfSlug)) return 'admin.form.slugTaken';
  if (d.genres.length === 0) return 'admin.form.genreRequired';
  return null;
}

interface MangaFormModalProps {
  open: boolean;
  title: string;
  initial: MangaDraft;
  genres: Genre[];
  onClose: () => void;
  onSubmit: (draft: MangaDraft) => TKey | null;
}

export function MangaFormModal({ open, title, initial, genres, onClose, onSubmit }: MangaFormModalProps) {
  const { t, lang } = useLang();
  const [d, setD] = useState<MangaDraft>(initial);
  const [error, setError] = useState<TKey | null>(null);
  const set = <K extends keyof MangaDraft>(k: K, v: MangaDraft[K]) => setD((prev) => ({ ...prev, [k]: v }));

  const upload = async (file: File | undefined) => {
    if (!file) return;
    try {
      set('cover', await compressImage(file, 800, 0.85));
    } catch {
      setError('admin.uploadFailed');
    }
  };

  const types = [
    { value: 'manga', label: t('type.manga') },
    { value: 'manhwa', label: t('type.manhwa') },
    { value: 'manhua', label: t('type.manhua') },
  ];
  const statuses = [
    { value: 'ongoing', label: t('status.ongoing') },
    { value: 'completed', label: t('status.completed') },
    { value: 'hiatus', label: t('status.hiatus') },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => { const err = onSubmit(d); if (err) setError(err); }}>{t('common.save')}</Button>
        </>
      }
    >
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} noValidate>
        {error && <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger sm:col-span-2">{t(error)}</p>}
        <TextField label={t('admin.form.titleEn')} value={d.titleEn} onChange={(e) => set('titleEn', e.target.value)} required />
        <TextField label={t('admin.form.titleAr')} value={d.titleAr} onChange={(e) => set('titleAr', e.target.value)} dir="rtl" />
        <TextField label={t('admin.form.slug')} value={d.slug} onChange={(e) => set('slug', toSlug(e.target.value))} hint={d.slug ? undefined : toSlug(d.titleEn) || undefined} />
        <TextField label={t('admin.form.alt')} value={d.alt} onChange={(e) => set('alt', e.target.value)} />
        <TextField label={t('admin.form.authors')} value={d.authors} onChange={(e) => set('authors', e.target.value)} />
        <TextField label={t('admin.form.artists')} value={d.artists} onChange={(e) => set('artists', e.target.value)} />
        <div className="grid grid-cols-3 gap-3 sm:col-span-2">
          <SelectField label={t('admin.table.type')} value={d.type} options={types} onChange={(e) => set('type', e.target.value as MangaType)} />
          <SelectField label={t('admin.table.status')} value={d.status} options={statuses} onChange={(e) => set('status', e.target.value as MangaStatus)} />
          <TextField label={t('common.year')} type="number" min={1950} max={2100} value={d.year} onChange={(e) => set('year', Number(e.target.value))} />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium">{t('admin.form.genres')}</legend>
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => {
              const on = d.genres.includes(g.id);
              return (
                <button key={g.id} type="button" role="checkbox" aria-checked={on} onClick={() => set('genres', on ? d.genres.filter((x) => x !== g.id) : [...d.genres, g.id])} className={cn('rounded-full border px-3 py-1.5 text-xs font-semibold transition', on ? 'border-primary bg-primary/15 text-primary' : 'border-line bg-fg/5 text-muted')}>
                  {pick(g.name, lang)}
                </button>
              );
            })}
          </div>
        </fieldset>
        <TextField label={t('admin.form.tags')} value={d.tags} onChange={(e) => set('tags', e.target.value)} className="sm:col-span-2" />
        <TextAreaField label={t('admin.form.descEn')} value={d.descEn} onChange={(e) => set('descEn', e.target.value)} required />
        <TextAreaField label={t('admin.form.descAr')} value={d.descAr} onChange={(e) => set('descAr', e.target.value)} dir="rtl" />
        <TextField label={t('admin.form.cover')} value={d.cover.startsWith('data:') ? '(uploaded)' : d.cover} onChange={(e) => set('cover', e.target.value)} />
        <div className="space-y-1.5">
          <span className="text-sm font-medium">{t('admin.form.uploadCover')}</span>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-line bg-surface px-4 py-2.5 text-sm text-muted hover:border-primary/50">
            <ImagePlus className="size-4" aria-hidden />
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
            {t('admin.form.uploadCover')}
          </label>
        </div>
        <TextField label={t('admin.form.banner')} value={d.banner} onChange={(e) => set('banner', e.target.value)} className="sm:col-span-2" />
        <div className="flex items-center justify-between gap-4 sm:col-span-2">
          <span className="text-sm font-medium">{t('admin.form.featured')}</span>
          <Switch checked={d.featured} onChange={(v) => set('featured', v)} label={t('admin.form.featured')} />
        </div>
      </form>
    </Modal>
  );
}
