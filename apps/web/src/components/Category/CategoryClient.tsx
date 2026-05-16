// =============================================================================
// src/components/Category/CategoryClient.tsx
// Client-side interactive shell.
// Manages: active filter tag, current page, sort order, and URL sync.
// Keeps CategoryPage (server component) clean of all useState/useEffect.
//
// Design decisions:
// - activeTag and currentPage are derived directly from searchParams on every
//   render — no useState + useEffect sync. This avoids cascading renders and
//   is the recommended Next.js pattern.
// - Only `sort` lives in useState (UI-only, not persisted in the URL).
// - No manual useCallback/useMemo — the React Compiler handles memoization.
//   Mixing manual and compiler memoization causes "could not preserve" warnings.
// =============================================================================

"use client";

import React, { useState, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

import CategoryFilter from "@/components/Category/CategoryFilter";
import CategoryGrid   from "@/components/Category/CategoryGrid";
import Pagination     from "@/components/Category/Pagination";

import { filterDramasByTag, CATEGORY_TAGS } from "@/lib/category-data";
import type { CategoryDrama } from "@/types/category";

/** Number of dramas shown per page */
const ITEMS_PER_PAGE = 12;

/** Supported sort options */
type SortOption = "default" | "episodes-asc" | "episodes-desc" | "az";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default",       label: "Default"         },
  { value: "episodes-desc", label: "Most Episodes"   },
  { value: "episodes-asc",  label: "Fewest Episodes" },
  { value: "az",            label: "A – Z"           },
];

function sortDramas(dramas: CategoryDrama[], sort: SortOption): CategoryDrama[] {
  const copy = [...dramas];
  switch (sort) {
    case "episodes-desc": return copy.sort((a, b) => b.episodes - a.episodes);
    case "episodes-asc":  return copy.sort((a, b) => a.episodes - b.episodes);
    case "az":            return copy.sort((a, b) => a.title.localeCompare(b.title));
    default:              return copy;
  }
}

/** Safely parse a page number from a string, falling back to 1. */
function parsePage(raw: string | null): number {
  const n = parseInt(raw ?? "1", 10);
  return isNaN(n) || n < 1 ? 1 : n;
}

export default function CategoryClient() {
  const router       = useRouter();
  const pathname     = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  // ── Derive filter + page directly from the URL ─────────────────
  // searchParams changes trigger a re-render automatically (Next.js),
  // so no useState + useEffect sync is needed here.
  const activeTag   = searchParams.get("tag") ?? "all";
  const currentPage = parsePage(searchParams.get("page"));

  // Sort is UI-only state (not persisted in the URL).
  const [sort, setSort] = useState<SortOption>("default");

  // ── Derived data ───────────────────────────────────────────────
  const filtered = filterDramasByTag(activeTag);
  const sorted   = sortDramas(filtered, sort);

  const totalItems = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage   = Math.min(currentPage, totalPages);
  const startIdx   = (safePage - 1) * ITEMS_PER_PAGE;
  const paginated  = sorted.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  // Active tag label for the results count line
  const activeLabel =
    activeTag === "all"
      ? "All Dramas"
      : CATEGORY_TAGS.find((t) => t.id === activeTag)?.label ?? "All Dramas";

  // ── URL navigation helper ──────────────────────────────────────
  // Writes tag + page into the URL; React re-renders via searchParams.
  function pushUrl(tag: string, page: number) {
    const params = new URLSearchParams();
    if (tag  !== "all") params.set("tag",  tag);
    if (page > 1)       params.set("page", String(page));
    const query = params.toString();
    startTransition(() => {
      router.replace(
        `${pathname}${query ? `?${query}` : ""}`,
        { scroll: false }
      );
    });
  }

  // ── Handlers ──────────────────────────────────────────────────
  function handleTagChange(tagId: string) {
    // Reset to page 1 whenever the category changes.
    pushUrl(tagId, 1);
  }

  function handlePageChange(page: number) {
    pushUrl(activeTag, page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSortChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setSort(e.target.value as SortOption);
  }

  // ── Render ─────────────────────────────────────────────────────
  return (
    <>
      {/* ── Filter chips ── */}
      <CategoryFilter activeTag={activeTag} onTagChange={handleTagChange} />

      {/* ── Divider ── */}
      <div className="category-page__divider" aria-hidden="true" />

      {/* ── Results meta bar ── */}
      <div className="category-page__results-meta">
        <p className="category-page__results-count">
          Showing{" "}
          <strong>
            {Math.min(startIdx + 1, totalItems)}–{Math.min(startIdx + ITEMS_PER_PAGE, totalItems)}
          </strong>{" "}
          of <strong>{totalItems}</strong>{" "}
          {activeTag !== "all" && (
            <>in <strong>{activeLabel}</strong></>
          )}
        </p>

        <div className="category-page__sort">
          <label
            htmlFor="category-sort"
            className="category-page__sort-label"
          >
            Sort by:
          </label>
          <select
            id="category-sort"
            className="category-page__sort-select"
            value={sort}
            onChange={handleSortChange}
            aria-label="Sort dramas"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Grid ── */}
      <CategoryGrid dramas={paginated} pageOffset={startIdx} />

      {/* ── Pagination ── */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={handlePageChange}
      />

      {/* ── Back to top ── */}
      {totalPages > 1 && (
        <div className="category-page__back-top">
          <button
            className="category-page__back-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
            Back to top
          </button>
        </div>
      )}
    </>
  );
}