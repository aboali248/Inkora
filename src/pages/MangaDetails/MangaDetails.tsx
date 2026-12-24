import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useHistory } from '@/contexts/HistoryContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { chaptersOf, relatedManga } from '@/services/catalogService';
import { pick } from '@/utils/localized';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { DetailsHero } from './sections/DetailsHero';
import { ChapterList } from './sections/ChapterList';
import { RelatedSection } from './sections/RelatedSection';

export function MangaDetails() {
  const { slug = '' } = useParams();
  const { manga, chapters, getMangaBySlug } = useCatalog();
  const { lang, t } = useLang();
  const { getItem } = useHistory();
  const item = getMangaBySlug(slug);

  const mangaChapters = useMemo(() => (item ? chaptersOf(chapters, item.id) : []), [chapters, item]);
  const related = useMemo(() => (item ? relatedManga(manga, item) : []), [manga, item]);
  const last = item ? getItem(item.id) : undefined;
  const lastChapter = last ? mangaChapters.find((c) => c.id === last.chapterId) : undefined;

  useDocumentMeta(
    item ? `${pick(item.title, lang)} · ${t('brand.name')}` : `${t('common.notFound')} · ${t('brand.name')}`,
    item ? pick(item.description, lang).slice(0, 155) : undefined,
  );

  if (!item) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <EmptyState
          icon={<SearchX className="size-7" aria-hidden />}
          title={t('detail.notFound')}
          text={t('detail.notFoundText')}
          action={<Link to="/explore"><Button variant="secondary">{t('explore.title')}</Button></Link>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:py-12">
      <DetailsHero
        manga={item}
        chapterCount={mangaChapters.length}
        firstChapter={mangaChapters[0]}
        lastReadChapter={lastChapter}
      />
      <ChapterList chapters={mangaChapters} />
      <RelatedSection items={related} />
    </div>
  );
}
