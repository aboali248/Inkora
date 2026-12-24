import type { Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/manga/Carousel';
import { MangaCard } from '@/components/manga/MangaCard';

export function RelatedSection({ items }: { items: Manga[] }) {
  const { t } = useLang();
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="related-title">
      <div id="related-title">
        <SectionHeader title={t('detail.related')} />
      </div>
      <Carousel label={t('detail.related')}>
        {items.map((m) => <MangaCard key={m.id} manga={m} />)}
      </Carousel>
    </section>
  );
}
