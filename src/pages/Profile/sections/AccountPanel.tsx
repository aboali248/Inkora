import { Link } from 'react-router-dom';
import { useLang } from '@/contexts/LanguageContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { formatNumber } from '@/utils/format';

export function ListsSummary() {
  const { lists } = useLibrary();
  const { t, lang } = useLang();
  return (
    <section aria-labelledby="lists-title" className="panel space-y-4 rounded-3xl p-5 sm:p-6">
      <div id="lists-title"><SectionHeader title={t('profile.lists')} /></div>
      {lists.length === 0 ? (
        <p className="text-sm text-muted">{t('profile.noLists')}</p>
      ) : (
        <ul className="space-y-2">
          {lists.map((l) => (
            <li key={l.id} className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm">
              <span className="font-semibold">{l.name}</span>
              <span className="text-muted">{t('lib.count', { n: formatNumber(l.mangaIds.length, lang) })}</span>
            </li>
          ))}
        </ul>
      )}
      <Link to="/library" className="inline-flex text-sm font-semibold text-primary hover:underline">{t('profile.viewLibrary')}</Link>
    </section>
  );
}
