import { useMemo } from 'react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { HomeLoader } from './components/HomeLoader';
import { HeroSection } from './sections/HeroSection';
import { SectionRenderer } from './sections/SectionRenderer';
import { useHomeData } from './hooks/useHomeData';

export function Home() {
  const { sections, manga, chapters } = useCatalog();
  const { lang, t } = useLang();
  const data = useHomeData(lang);
  useDocumentMeta(`${t('brand.name')} · ${t('brand.tagline')}`, t('brand.tagline'));

  const preloadSrcs = useMemo(() => {
    const first = data.featured[0];
    return first ? [first.cover, first.banner] : [];
  }, [data.featured]);

  return (
    <>
      <HomeLoader preloadSrcs={preloadSrcs} storyCount={manga.length} chapterCount={chapters.length} />
      <div className="space-y-16 pb-12">
        <HeroSection items={data.featured} />
        <div className="mx-auto w-full max-w-7xl space-y-16 px-4 sm:px-6">
          <SectionRenderer sections={sections} data={data} />
        </div>
      </div>
    </>
  );
}
