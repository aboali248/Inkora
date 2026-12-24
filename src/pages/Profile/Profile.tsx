import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { ProfileHeader } from './sections/ProfileHeader';
import { StatsGrid } from './sections/StatsGrid';
import { ActivityChart } from './sections/ActivityChart';
import { FavoritesSection } from './sections/FavoritesSection';
import { ListsSummary, AccountPanel } from './sections/AccountPanel';

export function Profile() {
  const { t } = useLang();
  useDocumentMeta(`${t('profile.title')} · ${t('brand.name')}`);
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <ProfileHeader />
      <StatsGrid />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <ActivityChart />
        <div className="space-y-6">
          <ListsSummary />
          <AccountPanel />
        </div>
      </div>
      <FavoritesSection />
    </div>
  );
}
