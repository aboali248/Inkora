import { useMemo } from 'react';
import { useHistory } from '@/contexts/HistoryContext';
import { useLang } from '@/contexts/LanguageContext';
import { dayKey, formatNumber } from '@/utils/format';

const DAYS = 14;

export function ActivityChart() {
  const { activity } = useHistory();
  const { t, lang } = useLang();
  const series = useMemo(() => {
    const counts = new Map<string, number>();
    for (const iso of activity) counts.set(dayKey(iso), (counts.get(dayKey(iso)) ?? 0) + 1);
    return Array.from({ length: DAYS }, (_, i) => {
      const date = new Date(Date.now() - (DAYS - 1 - i) * 86_400_000);
      const key = dayKey(date.toISOString());
      return { key, count: counts.get(key) ?? 0, label: date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short' }) };
    });
  }, [activity, lang]);
  const max = Math.max(1, ...series.map((s) => s.count));
  const total = series.reduce((sum, s) => sum + s.count, 0);

  return (
    <section aria-labelledby="activity-title" className="panel rounded-3xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 id="activity-title" className="text-lg font-bold">{t('profile.activity')}</h2>
          <p className="text-sm text-muted">{t('profile.activityText')}</p>
        </div>
        <p className="text-sm font-semibold text-primary">{formatNumber(total, lang)} {t('common.chapters')}</p>
      </div>
      <div className="flex h-40 items-end gap-2" role="img" aria-label={t('profile.activityText')}>
        {series.map((s) => (
          <div key={s.key} className="group flex h-full flex-1 flex-col justify-end gap-2">
            <div className="relative flex-1 rounded-lg bg-fg/5">
              <div
                className="absolute inset-x-0 bottom-0 rounded-lg btn-brand transition-all duration-700"
                style={{ height: `${Math.max(s.count ? 8 : 0, (s.count / max) * 100)}%`, opacity: s.count ? 1 : 0 }}
              />
              {s.count > 0 && <span className="absolute -top-6 start-1/2 -translate-x-1/2 text-[11px] font-bold text-primary opacity-0 transition group-hover:opacity-100">{formatNumber(s.count, lang)}</span>}
            </div>
            <span className="truncate text-center text-[10px] text-muted">{s.label.split(' ')[0]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
