import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { useLang } from '@/contexts/LanguageContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { MangaGrid } from '@/components/manga/MangaGrid';

export function FavoritesSection() {
  const { manga } = useCatalog();
  const { entries } = useLibrary();
  const { t } = useLang();
  const favorites = manga.filter((m) => entries[m.id]?.favorite);
  return (
    <section aria-labelledby="fav-title" className="space-y-4">
      <div id="fav-title"><SectionHeader title={t('profile.favorites')} href="/library" /></div>
      {favorites.length === 0 ? (
        <EmptyState icon={<Heart className="size-6" aria-hidden />} title={t('profile.noFavorites')} className="py-10" action={<Link to="/explore"><Button variant="secondary" size="sm">{t('lib.browse')}</Button></Link>} />
      ) : (
        <MangaGrid items={favorites.slice(0, 6)} />
      )}
    </section>
  );
}
