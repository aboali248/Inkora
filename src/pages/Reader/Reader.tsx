import { Link, useParams } from 'react-router-dom';
import { BookX } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { pick } from '@/utils/localized';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { ReaderView } from './ReaderView';

export function Reader() {
  const { chapterId = '' } = useParams();
  const { chapters, getMangaById } = useCatalog();
  const { t, lang } = useLang();
  const chapter = chapters.find((c) => c.id === chapterId);
  const manga = chapter ? getMangaById(chapter.mangaId) : undefined;
  useDocumentMeta(`${manga ? pick(manga.title, lang) : t('reader.chapterNotFound')} · ${t('brand.name')}`);

  if (!chapter || !manga) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg p-6">
        <div className="w-full max-w-lg">
          <EmptyState
            icon={<BookX className="size-7" aria-hidden />}
            title={t('reader.chapterNotFound')}
            text={t('reader.chapterNotFoundText')}
            action={<Link to="/explore"><Button variant="secondary">{t('explore.title')}</Button></Link>}
          />
        </div>
      </div>
    );
  }

  if (chapter.pages.length === 0) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg p-6">
        <div className="w-full max-w-lg">
          <EmptyState
            icon={<BookX className="size-7" aria-hidden />}
            title={t('reader.noPages')}
            text={t('reader.noPagesText')}
            action={<Link to={`/manga/${manga.slug}`}><Button variant="secondary">{t('reader.back')}</Button></Link>}
          />
        </div>
      </div>
    );
  }

  return <ReaderView key={chapter.id} manga={manga} chapter={chapter} />;
}
