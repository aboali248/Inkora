import type { CatalogState, HomeSection, Report } from '@/types/catalog';
import { SEED_GENRES } from './genres';
import { SEED_MANGA } from './manga';
import { buildSeedChapters } from './chapters';
import { daysAgoIso } from '@/utils/format';

export const CATALOG_VERSION = 5;

export const DEFAULT_SECTIONS: HomeSection[] = [
  { key: 'continueReading', enabled: true },
  { key: 'trending', enabled: true },
  { key: 'latest', enabled: true },
  { key: 'recentlyAdded', enabled: true },
  { key: 'popularManhwa', enabled: true },
  { key: 'mostViewed', enabled: true },
  { key: 'topRated', enabled: true },
  { key: 'categories', enabled: true },
  { key: 'recentChapters', enabled: true },
];

function seedReports(): Report[] {
  const base = Date.now();
  return [
    { id: 'r-1', type: 'chapter', targetLabel: 'Neon Requiem · Ch. 71', reason: 'Pages are out of order', reporter: 'yuki_reader', status: 'open', createdAt: daysAgoIso(0, base) },
    { id: 'r-2', type: 'manga', targetLabel: 'Iron Petal', reason: 'Synopsis contains incorrect author name', reporter: 'karim.m', status: 'open', createdAt: daysAgoIso(2, base) },
    { id: 'r-3', type: 'comment', targetLabel: 'Starbound Teahouse · comment', reason: 'Spam link in comments', reporter: 'moderator_ai', status: 'open', createdAt: daysAgoIso(3, base) },
    { id: 'r-4', type: 'chapter', targetLabel: 'Echo Protocol · Ch. 12', reason: 'Missing page between 4 and 5', reporter: 'lina_s', status: 'resolved', createdAt: daysAgoIso(9, base) },
    { id: 'r-5', type: 'manga', targetLabel: 'Lantern Alley', reason: 'Wrong genre tags', reporter: 'omar.d', status: 'dismissed', createdAt: daysAgoIso(14, base) },
  ];
}

export function createSeedCatalog(): CatalogState {
  const updatedAt = Object.fromEntries(SEED_MANGA.map((m) => [m.id, m.updatedAt]));
  return {
    version: CATALOG_VERSION,
    manga: SEED_MANGA,
    chapters: buildSeedChapters(updatedAt),
    genres: SEED_GENRES,
    reports: seedReports(),
    sections: DEFAULT_SECTIONS.map((s) => ({ ...s })),
  };
}
