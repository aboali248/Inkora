import type { HomeSection, HomeSectionKey } from '@/types/catalog';
import type { TKey } from '@/i18n';
import { useLang } from '@/contexts/LanguageContext';
import { MangaRailSection } from './MangaRailSection';
import { ContinueReadingSection } from './ContinueReadingSection';
import { CategoriesSection } from './CategoriesSection';
import { RecentChaptersSection } from './RecentChaptersSection';
import type { useHomeData } from '../hooks/useHomeData';

type HomeData = ReturnType<typeof useHomeData>;

const RAIL_META: Partial<Record<HomeSectionKey, { title: TKey; desc: TKey; showLatest?: boolean }>> = {
  trending: { title: 'home.sections.trending', desc: 'home.sections.trendingDesc' },
  latest: { title: 'home.sections.latest', desc: 'home.sections.latestDesc', showLatest: true },
  recentlyAdded: { title: 'home.sections.recentlyAdded', desc: 'home.sections.recentlyAddedDesc' },
  popularManhwa: { title: 'home.sections.popularManhwa', desc: 'home.sections.popularManhwaDesc' },
  mostViewed: { title: 'home.sections.mostViewed', desc: 'home.sections.mostViewedDesc' },
  topRated: { title: 'home.sections.topRated', desc: 'home.sections.topRatedDesc' },
};

/** Renders homepage sections in the order and visibility chosen in the admin panel. */
export function SectionRenderer({ sections, data }: { sections: HomeSection[]; data: HomeData }) {
  const { t } = useLang();
  return (
    <>
      {sections.filter((s) => s.enabled).map((section) => {
        const key = section.key;
        if (key === 'continueReading') return <ContinueReadingSection key={key} />;
        if (key === 'categories') return <CategoriesSection key={key} items={data.categories} />;
        if (key === 'recentChapters') return <RecentChaptersSection key={key} chapters={data.recentChapters} />;
        const meta = RAIL_META[key];
        if (!meta) return null;
        const items = data[key as 'trending' | 'latest' | 'recentlyAdded' | 'popularManhwa' | 'mostViewed' | 'topRated'];
        return (
          <MangaRailSection
            key={key}
            title={t(meta.title)}
            description={t(meta.desc)}
            items={items}
            showLatest={meta.showLatest}
          />
        );
      })}
    </>
  );
}
