import { useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/shared/PageHeader';
import { Segmented } from '@/components/ui/Segmented';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';
import { latestChapters } from '@/services/catalogService';
import type { MangaType } from '@/types/manga';
import { ChapterRow } from './components/ChapterRow';

const PAGE = 10;

export function Latest() {
  const { chapters, getMangaById } = useCatalog();
  const { t } = useLang();
  const [type, setType] = useState<MangaType | 'all'>('all');
  const [page, setPage] = useState(1);
  useDocumentMeta(`${t('latest.title')} · ${t('brand.name')}`, t('latest.subtitle'));

  const rows = useMemo(() => {
    const all = latestChapters(chapters, 500);
    return all
      .map((c) => ({ chapter: c, manga: getMangaById(c.mangaId) }))
      .filter((r): r is { chapter: typeof r.chapter; manga: NonNullable<typeof r.manga> } => !!r.manga)
      .filter((r) => type === 'all' || r.manga.type === type);
  }, [chapters, getMangaById, type]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE));
  const current = Math.min(page, pageCount);
  const visible = rows.slice((current - 1) * PAGE, current * PAGE);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <PageHeader
        title={t('latest.title')}
        subtitle={t('latest.subtitle')}
        actions={
          <Segmented
            label={t('common.all')}
            value={type}
            onChange={(v) => { setType(v); setPage(1); }}
            options={[
              { value: 'all', label: t('common.all') },
              { value: 'manga', label: t('type.manga') },
              { value: 'manhwa', label: t('type.manhwa') },
              { value: 'manhua', label: t('type.manhua') },
            ]}
          />
        }
      />
      {rows.length === 0 ? (
        <EmptyState icon={<Clock className="size-7" aria-hidden />} title={t('latest.empty')} text={t('latest.emptyText')} />
      ) : (
        <>
          <ul className="space-y-3">
            {visible.map(({ chapter, manga }) => (
              <ChapterRow key={chapter.id} chapter={chapter} manga={manga} />
            ))}
          </ul>
          <Pagination page={current} pageCount={pageCount} onChange={setPage} />
        </>
      )}
    </div>
  );
}
