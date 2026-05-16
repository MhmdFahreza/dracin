// =============================================================================
// src/types/mylist.ts
// Type definitions for the My List feature.
// =============================================================================

export interface MyListDrama {
  id: string;
  title: string;
  thumbnail: string;
  episodes: number;
  watchedEpisodes?: number;
  genre: string[];
  rating: string;
  isExclusive: boolean;
  badge?: string;
  addedAt: string; // ISO date string
}

export type SortOption = "recently-added" | "title-asc" | "title-desc" | "episodes";

export interface MyListState {
  items: MyListDrama[];
  sortBy: SortOption;
  currentPage: number;
}

export const MYLIST_PAGE_SIZE = 24; // 6 per row × 4 rows
export const MYLIST_COLS     = 6;
export const MYLIST_ROWS     = 4;