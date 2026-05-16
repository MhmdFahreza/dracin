// =============================================================================
// src/types/category.ts
// TypeScript interfaces for the Category page.
// =============================================================================

export interface CategoryTag {
  /** Unique slug used as URL query param — e.g. "romance" */
  id: string;
  /** Human-readable label shown in the filter chip */
  label: string;
}

export interface CategoryDrama {
  id: string;
  title: string;
  /** Path to thumbnail image — empty string falls back to gradient placeholder */
  thumbnail: string;
  episodes: number;
  /** Primary genre tags (max 2 displayed) */
  genre: string[];
  rating: string;
  isExclusive?: boolean;
  /** Optional badge text — e.g. "🔥 Hot", "#1", "💎 Hidden Gem" */
  badge?: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}