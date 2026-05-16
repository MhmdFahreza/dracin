// =============================================================================
// src/lib/mylist-data.ts
// Mock data and helper utilities for the My List page.
// Replace with real API calls (e.g. GET /api/users/me/list) in production.
// =============================================================================

import type { MyListDrama, SortOption } from "@/types/mylist";

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const MOCK_MY_LIST: MyListDrama[] = [
  {
    id: "ml-001",
    title: "Honey, Guess Who's the REAL BOSS",
    thumbnail: "",
    episodes: 64,
    watchedEpisodes: 32,
    genre: ["Romance", "Drama"],
    rating: "16+",
    isExclusive: true,
    badge: "🔥 Hot",
    addedAt: "2025-05-10T08:00:00Z",
  },
  {
    id: "ml-002",
    title: "Reborn To Love Alpha King",
    thumbnail: "",
    episodes: 61,
    watchedEpisodes: 61,
    genre: ["Fantasy", "Romance"],
    rating: "16+",
    isExclusive: true,
    addedAt: "2025-05-09T10:30:00Z",
  },
  {
    id: "ml-003",
    title: "No Escape From The Mafia King's Embrace",
    thumbnail: "",
    episodes: 54,
    watchedEpisodes: 10,
    genre: ["Thriller", "Romance"],
    rating: "18+",
    isExclusive: true,
    badge: "🆕 New",
    addedAt: "2025-05-08T14:00:00Z",
  },
  {
    id: "ml-004",
    title: "House Husband Supreme",
    thumbnail: "",
    episodes: 57,
    watchedEpisodes: 0,
    genre: ["Comedy", "Romance"],
    rating: "13+",
    isExclusive: true,
    addedAt: "2025-05-07T09:15:00Z",
  },
  {
    id: "ml-005",
    title: "I'll Be Better Without You",
    thumbnail: "",
    episodes: 56,
    watchedEpisodes: 20,
    genre: ["Drama", "Romance"],
    rating: "16+",
    isExclusive: true,
    addedAt: "2025-05-06T11:00:00Z",
  },
  {
    id: "ml-006",
    title: "Kissing the Wrong Brother",
    thumbnail: "",
    episodes: 56,
    watchedEpisodes: 56,
    genre: ["Romance", "Comedy"],
    rating: "16+",
    isExclusive: true,
    badge: "⭐ Top 10",
    addedAt: "2025-05-05T16:45:00Z",
  },
  {
    id: "ml-007",
    title: "The Divorced Billionaire Heiress",
    thumbnail: "",
    episodes: 75,
    watchedEpisodes: 50,
    genre: ["Romance", "Drama"],
    rating: "16+",
    isExclusive: false,
    badge: "#1",
    addedAt: "2025-05-04T08:00:00Z",
  },
  {
    id: "ml-008",
    title: "Pursuit of Jade",
    thumbnail: "",
    episodes: 40,
    watchedEpisodes: 15,
    genre: ["Historical", "Romance"],
    rating: "13+",
    isExclusive: false,
    addedAt: "2025-05-03T09:00:00Z",
  },
  {
    id: "ml-009",
    title: "Alchemy of Souls",
    thumbnail: "",
    episodes: 66,
    watchedEpisodes: 66,
    genre: ["Fantasy", "Action"],
    rating: "18+",
    isExclusive: false,
    addedAt: "2025-05-02T20:00:00Z",
  },
  {
    id: "ml-010",
    title: "Mafia's Good Girl",
    thumbnail: "",
    episodes: 61,
    watchedEpisodes: 5,
    genre: ["Mafia", "Romance"],
    rating: "18+",
    isExclusive: true,
    badge: "💎 Hidden Gem",
    addedAt: "2025-05-01T12:00:00Z",
  },
  {
    id: "ml-011",
    title: "The Immortal's Bride",
    thumbnail: "",
    episodes: 68,
    watchedEpisodes: 30,
    genre: ["Fantasy", "Romance"],
    rating: "16+",
    isExclusive: true,
    badge: "🔥 Hot",
    addedAt: "2025-04-30T10:00:00Z",
  },
  {
    id: "ml-012",
    title: "Empress of the Lost Dynasty",
    thumbnail: "",
    episodes: 72,
    watchedEpisodes: 72,
    genre: ["Historical", "Romance"],
    rating: "16+",
    isExclusive: false,
    badge: "⭐ Top 10",
    addedAt: "2025-04-29T08:30:00Z",
  },
  {
    id: "ml-013",
    title: "Contract Wife of the Cold CEO",
    thumbnail: "",
    episodes: 44,
    watchedEpisodes: 0,
    genre: ["Contract Marriage", "CEO"],
    rating: "16+",
    isExclusive: true,
    addedAt: "2025-04-28T14:00:00Z",
  },
  {
    id: "ml-014",
    title: "Rise of the Underdog Wife",
    thumbnail: "",
    episodes: 54,
    watchedEpisodes: 20,
    genre: ["Underdog Rise", "Drama"],
    rating: "16+",
    isExclusive: true,
    badge: "🔥 Hot",
    addedAt: "2025-04-27T09:00:00Z",
  },
  {
    id: "ml-015",
    title: "The Other Half of My Soul",
    thumbnail: "",
    episodes: 56,
    watchedEpisodes: 28,
    genre: ["Soulmate", "Fantasy"],
    rating: "16+",
    isExclusive: true,
    badge: "⭐ Top 10",
    addedAt: "2025-04-26T11:00:00Z",
  },
  {
    id: "ml-016",
    title: "Twin Deception: Mafia's True Bride",
    thumbnail: "",
    episodes: 60,
    watchedEpisodes: 0,
    genre: ["Mafia", "Thriller"],
    rating: "18+",
    isExclusive: false,
    addedAt: "2025-04-25T15:00:00Z",
  },
  {
    id: "ml-017",
    title: "Shadow Queen",
    thumbnail: "",
    episodes: 50,
    watchedEpisodes: 12,
    genre: ["Thriller", "Drama"],
    rating: "18+",
    isExclusive: false,
    addedAt: "2025-04-24T16:30:00Z",
  },
  {
    id: "ml-018",
    title: "Reborn as the Dragon Queen",
    thumbnail: "",
    episodes: 55,
    watchedEpisodes: 40,
    genre: ["Rebirth", "Fantasy"],
    rating: "16+",
    isExclusive: true,
    addedAt: "2025-04-23T10:00:00Z",
  },
  {
    id: "ml-019",
    title: "Written in the Stars",
    thumbnail: "",
    episodes: 44,
    watchedEpisodes: 44,
    genre: ["Destiny", "Romance"],
    rating: "13+",
    isExclusive: false,
    addedAt: "2025-04-22T09:00:00Z",
  },
  {
    id: "ml-020",
    title: "Enemies in the Boardroom",
    thumbnail: "",
    episodes: 50,
    watchedEpisodes: 8,
    genre: ["Enemies to Lovers", "CEO"],
    rating: "16+",
    isExclusive: true,
    addedAt: "2025-04-21T12:00:00Z",
  },
  {
    id: "ml-021",
    title: "My Secret Agent Husband",
    thumbnail: "",
    episodes: 57,
    watchedEpisodes: 57,
    genre: ["Action", "Romance"],
    rating: "16+",
    isExclusive: true,
    badge: "💎 Hidden Gem",
    addedAt: "2025-04-20T10:00:00Z",
  },
  {
    id: "ml-022",
    title: "The General's Forbidden Wife",
    thumbnail: "",
    episodes: 58,
    watchedEpisodes: 22,
    genre: ["Historical", "Romance"],
    rating: "16+",
    isExclusive: true,
    addedAt: "2025-04-19T08:00:00Z",
  },
  {
    id: "ml-023",
    title: "Viral: My Fake Boyfriend",
    thumbnail: "",
    episodes: 36,
    watchedEpisodes: 0,
    genre: ["Influencer", "Romance"],
    rating: "13+",
    isExclusive: false,
    badge: "🔥 Hot",
    addedAt: "2025-04-18T14:00:00Z",
  },
  {
    id: "ml-024",
    title: "The Alpha's Rejected Luna",
    thumbnail: "",
    episodes: 58,
    watchedEpisodes: 30,
    genre: ["Werewolves", "Romance"],
    rating: "16+",
    isExclusive: false,
    addedAt: "2025-04-17T11:00:00Z",
  },
  {
    id: "ml-025",
    title: "Double Identity: The Hidden Prince",
    thumbnail: "",
    episodes: 70,
    watchedEpisodes: 15,
    genre: ["Secret Identity", "Action"],
    rating: "16+",
    isExclusive: true,
    badge: "💎 Hidden Gem",
    addedAt: "2025-04-16T09:00:00Z",
  },
  {
    id: "ml-026",
    title: "Awakened: The Last Guardian",
    thumbnail: "",
    episodes: 80,
    watchedEpisodes: 0,
    genre: ["Super Power", "Action"],
    rating: "16+",
    isExclusive: true,
    badge: "🆕 New",
    addedAt: "2025-04-15T08:00:00Z",
  },
  {
    id: "ml-027",
    title: "Second Chance at First Love",
    thumbnail: "",
    episodes: 44,
    watchedEpisodes: 44,
    genre: ["Second-chance Love", "Romance"],
    rating: "13+",
    isExclusive: false,
    addedAt: "2025-04-14T12:00:00Z",
  },
  {
    id: "ml-028",
    title: "Fake Marriage, Real Feelings",
    thumbnail: "",
    episodes: 48,
    watchedEpisodes: 10,
    genre: ["Contract Marriage", "Romance"],
    rating: "13+",
    isExclusive: false,
    badge: "💎 Hidden Gem",
    addedAt: "2025-04-13T10:00:00Z",
  },
];

// ─── Gradient Placeholders ────────────────────────────────────────────────────

export const MYLIST_THUMBNAIL_GRADIENTS = [
  "linear-gradient(160deg, #7c3a0a 0%, #431407 50%, #1a0a04 100%)",
  "linear-gradient(160deg, #92400e 0%, #78350f 50%, #1c0f06 100%)",
  "linear-gradient(160deg, #ea6c08 0%, #7c3a0a 50%, #2d1106 100%)",
  "linear-gradient(160deg, #b45309 0%, #451a03 50%, #1a0906 100%)",
  "linear-gradient(160deg, #d97706 0%, #92400e 50%, #1c0e04 100%)",
  "linear-gradient(160deg, #c2410c 0%, #7c2d12 50%, #1c0a04 100%)",
  "linear-gradient(160deg, #f59e0b 0%, #b45309 50%, #1c0e04 100%)",
  "linear-gradient(160deg, #78350f 0%, #3b1507 50%, #0d0906 100%)",
  "linear-gradient(160deg, #9a3412 0%, #450a0a 50%, #0d0606 100%)",
  "linear-gradient(160deg, #a16207 0%, #4a2709 50%, #0f0b04 100%)",
];

// ─── Sort Helper ──────────────────────────────────────────────────────────────

export function sortMyList(
  items: MyListDrama[],
  sortBy: SortOption
): MyListDrama[] {
  const copy = [...items];

  switch (sortBy) {
    case "recently-added":
      return copy.sort(
        (a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
      );
    case "title-asc":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "title-desc":
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case "episodes":
      return copy.sort((a, b) => b.episodes - a.episodes);
    default:
      return copy;
  }
}

// ─── Pagination Helper ────────────────────────────────────────────────────────

export function paginateList<T>(
  items: T[],
  page: number,
  pageSize: number
): { items: T[]; totalPages: number } {
  const totalPages = Math.ceil(items.length / pageSize);
  const safePage   = Math.min(Math.max(1, page), Math.max(1, totalPages));
  const start      = (safePage - 1) * pageSize;
  const end        = start + pageSize;

  return {
    items: items.slice(start, end),
    totalPages,
  };
}