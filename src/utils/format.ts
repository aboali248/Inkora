import type { Lang } from '@/types/common';
import { translate, type TKey } from '@/i18n';

const DAY = 86_400_000;

export function formatCompact(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatNumber(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(value);
}

export function formatRating(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
}

export function timeAgo(iso: string, lang: Lang, now = Date.now()): string {
  const diff = Math.max(0, now - new Date(iso).getTime());
  const minutes = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / DAY);
  const fmt = (key: TKey, n: number) => translate(lang, key, { n: formatNumber(n, lang) });
  if (minutes < 1) return translate(lang, 'common.ago.now');
  if (hours < 1) return fmt('common.ago.minutes', minutes);
  if (days < 1) return fmt('common.ago.hours', hours);
  if (days < 60) return fmt('common.ago.days', days);
  return fmt('common.ago.months', Math.floor(days / 30));
}

export function dayKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function daysAgoIso(days: number, now = Date.now()): string {
  return new Date(now - days * DAY).toISOString();
}
