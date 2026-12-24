import { useCatalog } from '@/contexts/CatalogContext';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { HeroSection } from './sections/HeroSection';
import { SectionRenderer } from './sections/SectionRenderer';
import { useHomeData } from './hooks/useHomeData';

export function Home() {
  const { sections } = useCatalog();
  const { lang, t } = useLang();
  const data = useHomeData(lang);
  useDocumentMeta(`${t('brand.name')} · ${t('brand.tagline')}`, t('brand.tagline'));
  return (
    <div className="space-y-16 pb-12">
      <HeroSection items={data.featured} />
      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 sm:px-6">
        <SectionRenderer sections={sections} data={data} />
      </div>
    </div>
  );
}
