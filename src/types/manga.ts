import type { Localized } from './common';

export type MangaType = 'manga' | 'manhwa' | 'manhua';
export type MangaStatus = 'ongoing' | 'completed' | 'hiatus';

export interface Genre {
  id: string;
  name: Localized;
}

export interface Manga {
  id: string;
  slug: string;
  title: Localized;
  altTitles: string[];
  cover: string;
  banner: string;
  type: MangaType;
  status: MangaStatus;
  year: number;
  rating: number;
  views: number;
  popularity: number;
  authors: string[];
  artists: string[];
  genres: string[];
  tags: string[];
  description: Localized;
  updatedAt: string;
  addedAt: string;
  featured: boolean;
}

export interface Chapter {
  id: string;
  mangaId: string;
  number: number;
  title: Localized | null;
  pages: string[];
  /** Optional story line per page, same length as `pages`. */
  captions?: Localized[];
  publishedAt: string;
  views: number;
}

export type ListSort = 'popular' | 'rating' | 'latest' | 'newest' | 'title' | 'year';
