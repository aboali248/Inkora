import type { Manga } from '@/types/manga';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/manga/Carousel';
import { MangaCard } from '@/components/manga/MangaCard';
import { useLatestChapterMap } from '@/hooks/useLatestChapterMap';
import { useLang } from '@/contexts/LanguageContext';

interface MangaRailSectionProps {
  title: string;
  description?: string;
  href?: string;
  items: Manga[];
  showLatest?: boolean;
}

export function MangaRailSection({ title, description, href, items, showLatest }: MangaRailSectionProps) {
  const latest = useLatestChapterMap();
  const { t } = useLang();
  if (items.length === 0) return null;
  return (
    <section aria-labelledby={`rail-${title}`} className="animate-fade-up">
      <div id={`rail-${title}`}>
        <SectionHeader title={title} description={description} href={href ?? '/explore'} />
      </div>
      <Carousel label={t('a11y.carousel')}>
        {items.map((m, i) => (
          <MangaCard key={m.id} manga={m} priority={i < 3} latest={showLatest ? latest[m.id] : undefined} />
        ))}
      </Carousel>
    </section>
  );
}
