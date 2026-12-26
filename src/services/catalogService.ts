import type { Chapter, Lang, Manga, ListSort, MangaStatus, MangaType } from '@/types';
import { pick } from '@/utils/localized';

export interface MangaFilters {
  query?: string;
  genres?: string[];
  status?: MangaStatus | 'all';
  type?: MangaType | 'all';
  year?: number | 'all';
  minRating?: number;
  sort?: ListSort;
}

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[\u0623\u0625\u0622]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .trim();
}

export function matchesQuery(manga: Manga, query: string): boolean {
  const q = normalize(query);
  if (!q) return true;
  return [manga.title.en, manga.title.ar, ...manga.altTitles].some((t) => normalize(t).includes(q));
}

export function sortManga(list: Manga[], sort: ListSort = 'popular', lang: Lang = 'en'): Manga[] {
  const copy = [...list];
  const cmp: Record<ListSort, (a: Manga, b: Manga) => number> = {
    popular: (a, b) => b.popularity - a.popularity,
    rating: (a, b) => b.rating - a.rating,
    latest: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
    newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
    title: (a, b) => pick(a.title, lang).localeCompare(pick(b.title, lang), lang),
    year: (a, b) => b.year - a.year,
  };
  return copy.sort(cmp[sort]);
}

export function filterManga(list: Manga[], f: MangaFilters, lang: Lang = 'en'): Manga[] {
  const filtered = list.filter((m) => {
    if (f.query && !matchesQuery(m, f.query)) return false;
    if (f.genres?.length && !f.genres.every((g) => m.genres.includes(g))) return false;
    if (f.status && f.status !== 'all' && m.status !== f.status) return false;
    if (f.type && f.type !== 'all' && m.type !== f.type) return false;
    if (f.year && f.year !== 'all' && m.year !== f.year) return false;
    if (f.minRating && m.rating < f.minRating) return false;
    return true;
  });
  return sortManga(filtered, f.sort, lang);
}

export function chaptersOf(chapters: Chapter[], mangaId: string): Chapter[] {
  return chapters.filter((c) => c.mangaId === mangaId).sort((a, b) => a.number - b.number);
}

export function adjacentChapters(list: Chapter[], chapterId: string): { prev: Chapter | null; next: Chapter | null } {
  const target = list.find((c) => c.id === chapterId);
  if (!target) return { prev: null, next: null };
  const sorted = chaptersOf(list, target.mangaId);
  const i = sorted.findIndex((c) => c.id === chapterId);
  if (i < 0) return { prev: null, next: null };
  return { prev: sorted[i - 1] ?? null, next: sorted[i + 1] ?? null };
}

export function relatedManga(all: Manga[], target: Manga, limit = 6): Manga[] {
  return all
    .filter((m) => m.id !== target.id)
    .map((m) => ({ m, score: m.genres.filter((g) => target.genres.includes(g)).length * 10 + m.popularity / 10 }))
    .filter((x) => x.score >= 10)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.m);
}

export function latestChapters(chapters: Chapter[], limit = 12): Chapter[] {
  return [...chapters].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit);
}

export function genreCounts(manga: Manga[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const m of manga) for (const g of m.genres) counts[g] = (counts[g] ?? 0) + 1;
  return counts;
}
