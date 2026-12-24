import type { Genre } from '@/types/manga';

export const SEED_GENRES: Genre[] = [
  { id: 'action', name: { en: 'Action', ar: 'أكشن' } },
  { id: 'fantasy', name: { en: 'Fantasy', ar: 'فانتازيا' } },
  { id: 'romance', name: { en: 'Romance', ar: 'رومانسي' } },
  { id: 'scifi', name: { en: 'Sci-Fi', ar: 'خيال علمي' } },
  { id: 'mystery', name: { en: 'Mystery', ar: 'غموض' } },
  { id: 'slice-of-life', name: { en: 'Slice of Life', ar: 'حياة يومية' } },
  { id: 'thriller', name: { en: 'Thriller', ar: 'إثارة' } },
  { id: 'drama', name: { en: 'Drama', ar: 'دراما' } },
  { id: 'historical', name: { en: 'Historical', ar: 'تاريخي' } },
  { id: 'comedy', name: { en: 'Comedy', ar: 'كوميديا' } },
];
