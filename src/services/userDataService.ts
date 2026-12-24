import type { HistoryState, LibraryState } from '@/types/user';

export const EMPTY_LIBRARY: LibraryState = { entries: {}, lists: [] };
export const EMPTY_HISTORY: HistoryState = { items: [], activity: [] };
export const MAX_ACTIVITY = 500;
