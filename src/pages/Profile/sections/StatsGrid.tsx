import { BookMarked, BookOpen, Flame, Heart, Layers } from 'lucide-react';
import { useHistory } from '@/contexts/HistoryContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { useLang } from '@/contexts/LanguageContext';
import { formatNumber, dayKey } from '@/utils/format';
import type { TKey } from '@/i18n';

/** Consecutive days with at least one opened chapter, ending today or yesterday. */
export function readingStreak(activity: string[], now = Date.now()): number {
  const days = new Set(activity.map((iso) => dayKey(iso)));
  let streak = 0;
  let cursor = new Date(now);
  if (!days.has(dayKey(cursor.toISOString()))) cursor = new Date(now - 86_400_000);
  while (days.has(dayKey(cursor.toISOString()))) {
    streak++;
    cursor = new Date(cursor.getTime() - 86_400_000);
  }
  return streak;
}

export function StatsGrid() {
  const { items, activity } = useHistory();
  const { entries } = useLibrary();
  const { lang, t } = useLang();
  const bookmarks = Object.values(entries).filter((e) => e.bookmarked).length;
  const favorites = Object.values(entries).filter((e) => e.favorite).length;
  const stats: Array<{ key: TKey; value: number; icon: React.ReactNode }> = [
    { key: 'profile.stats.titles', value: items.length, icon: <BookOpen className="size-5" aria-hidden /> },
    { key: 'profile.stats.chapters', value: activity.length, icon: <Layers className="size-5" aria-hidden /> },
    { key: 'profile.stats.bookmarks', value: bookmarks, icon: <BookMarked className="size-5" aria-hidden /> },
    { key: 'profile.stats.favorites', value: favorites, icon: <Heart className="size-5" aria-hidden /> },
    { key: 'profile.stats.streak', value: readingStreak(activity), icon: <Flame className="size-5" aria-hidden /> },
  ];
  return (
    <section aria-label={t('profile.statsTitle')} className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      {stats.map((s) => (
        <div key={s.key} className="panel rounded-2xl p-4">
          <div className="mb-3 grid size-9 place-items-center rounded-xl bg-primary/12 text-primary">{s.icon}</div>
          <p className="text-2xl font-extrabold tabular-nums">{formatNumber(s.value, lang)}</p>
          <p className="text-xs text-muted">{t(s.key)}</p>
        </div>
      ))}
    </section>
  );
}
