// =============================================================================
// src/app/mylist/page.tsx
// My List page — shows all saved dramas, 6-per-row × 4-rows (24 per page).
// Client component because it manages sort, remove, and pagination state.
// =============================================================================

"use client";

import React, { useState, useCallback, useMemo } from "react";

import "./mylist.css";

import { MyListHeader, MyListGrid } from "@/components/MyList";
import Pagination                   from "@/components/Pagination";

import { MOCK_MY_LIST, sortMyList, paginateList } from "@/lib/mylist-data";
import type { MyListDrama, SortOption }           from "@/types/mylist";
import { MYLIST_PAGE_SIZE }                       from "@/types/mylist";

// ---------------------------------------------------------------------------
// NOTE: export const metadata cannot live in a "use client" file.
// Move to a separate layout.tsx or a parent server component if needed:
//
//   export const metadata: Metadata = {
//     title: "My List",
//     description: "Your saved dramas on CDrama.",
//   };
// ---------------------------------------------------------------------------

export default function MyListPage() {
  // ── State ──────────────────────────────────────────────────────────────
  const [items, setItems]             = useState<MyListDrama[]>(MOCK_MY_LIST);
  const [sortBy, setSortBy]           = useState<SortOption>("recently-added");
  const [currentPage, setCurrentPage] = useState(1);

  // ── Derived / memoised ─────────────────────────────────────────────────
  const sorted = useMemo(() => sortMyList(items, sortBy), [items, sortBy]);

  const { items: pageDramas, totalPages } = useMemo(
    () => paginateList(sorted, currentPage, MYLIST_PAGE_SIZE),
    [sorted, currentPage]
  );

  // ── Handlers ───────────────────────────────────────────────────────────
  const handleSortChange = useCallback((value: SortOption) => {
    setSortBy(value);
    setCurrentPage(1); // reset to page 1 when sort changes
  }, []);

  const handleRemove = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((d) => d.id !== id);
      // If removing the last item on the current page, go to previous page
      const newTotalPages = Math.max(1, Math.ceil(next.length / MYLIST_PAGE_SIZE));
      setCurrentPage((p) => Math.min(p, newTotalPages));
      return next;
    });
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    // Scroll to top of grid smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <div className="mylist-page">
      {/* Header + Sort controls */}
      <MyListHeader
        totalCount={items.length}
        sortBy={sortBy}
        onSortChange={handleSortChange}
      />

      {/* Drama grid */}
      <MyListGrid
        dramas={pageDramas}
        onRemove={handleRemove}
      />

      {/* Pagination — only shown when there are multiple pages */}
      {totalPages > 1 && (
        <div className="mylist-page__pagination">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={sorted.length}
            itemsPerPage={MYLIST_PAGE_SIZE}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}