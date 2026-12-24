export type HomeSectionKey =
  | 'continueReading'
  | 'trending'
  | 'latest'
  | 'recentlyAdded'
  | 'popularManhwa'
  | 'mostViewed'
  | 'topRated'
  | 'categories'
  | 'recentChapters';

export interface HomeSection {
  key: HomeSectionKey;
  enabled: boolean;
}

export type ReportType = 'manga' | 'chapter' | 'comment';
export type ReportStatus = 'open' | 'resolved' | 'dismissed';

export interface Report {
  id: string;
  type: ReportType;
  targetLabel: string;
  reason: string;
  reporter: string;
  status: ReportStatus;
  createdAt: string;
}

export interface CatalogState {
  version: number;
  manga: import('./manga').Manga[];
  chapters: import('./manga').Chapter[];
  genres: import('./manga').Genre[];
  reports: Report[];
  sections: HomeSection[];
}
