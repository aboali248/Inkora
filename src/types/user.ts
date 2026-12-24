export type UserRole = 'admin' | 'member';
export type AccountStatus = 'active' | 'banned';

export interface Account {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  salt: string;
  role: UserRole;
  status: AccountStatus;
  bio: string;
  avatar: string | null;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  bio: string;
  avatar: string | null;
  createdAt: string;
}

export type LibraryStatus = 'reading' | 'completed' | 'planToRead' | 'dropped';

export interface LibraryEntry {
  bookmarked: boolean;
  favorite: boolean;
  status: LibraryStatus | null;
  addedAt: string;
}

export interface CustomList {
  id: string;
  name: string;
  mangaIds: string[];
  createdAt: string;
}

export interface LibraryState {
  entries: Record<string, LibraryEntry>;
  lists: CustomList[];
}

export interface HistoryItem {
  mangaId: string;
  chapterId: string;
  page: number;
  total: number;
  updatedAt: string;
}

export interface HistoryState {
  items: HistoryItem[];
  activity: string[];
}
