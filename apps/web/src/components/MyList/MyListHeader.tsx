// =============================================================================
// src/components/MyList/MyListHeader.tsx
// Page header: breadcrumb, title, total count, and sort controls.
// =============================================================================

"use client";

import React from "react";
import Link from "next/link";
import type { SortOption } from "@/types/mylist";

interface MyListHeaderProps {
  totalCount: number;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recently-added", label: "Recently Added" },
  { value: "title-asc",      label: "Title A → Z"   },
  { value: "title-desc",     label: "Title Z → A"   },
  { value: "episodes",       label: "Most Episodes"  },
];

export default function MyListHeader({
  totalCount,
  sortBy,
  onSortChange,
}: MyListHeaderProps) {
  return (
    <>
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <header className="mylist-page__header">
        {/* Breadcrumb */}
        <nav
          className="mylist-page__breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="mylist-page__breadcrumb-link">
            Home
          </Link>
          <span className="mylist-page__breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <span className="mylist-page__breadcrumb-current">My List</span>
        </nav>

        {/* Title + Count */}
        <div className="mylist-page__title-row">
          <div>
            <h1 className="mylist-page__title">My List</h1>
            {totalCount > 0 && (
              <p className="mylist-page__count">
                <strong>{totalCount}</strong>{" "}
                {totalCount === 1 ? "drama" : "dramas"} saved
              </p>
            )}
          </div>
        </div>
      </header>

      {/* ── Controls ─────────────────────────────────────────────────── */}
      {totalCount > 0 && (
        <div className="mylist-controls" role="toolbar" aria-label="List controls">
          <div className="mylist-controls__sort">
            <label
              htmlFor="mylist-sort"
              className="mylist-controls__sort-label"
            >
              Sort by:
            </label>
            <select
              id="mylist-sort"
              className="mylist-controls__select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort dramas by"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </>
  );
}