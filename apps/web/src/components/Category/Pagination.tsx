// =============================================================================
// src/components/Category/Pagination.tsx
// DramaBox-style numbered pagination component.
// Shows: [< Prev] [1] [2] … [5] … [totalPages] [Next >]
// Truncates with ellipsis when total pages > 7.
//
// No manual useCallback — the React Compiler handles memoization.
// =============================================================================

"use client";

import React from "react";
import type { PaginationMeta } from "@/types/category";

interface PaginationProps extends PaginationMeta {
  onPageChange: (page: number) => void;
}

/**
 * Builds the array of page numbers and ellipsis markers to render.
 * Returns numbers and the string "..." as a sentinel.
 */
function buildPageRange(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [];

  // Always show first page
  pages.push(1);

  if (current > 3) {
    pages.push("...");
  }

  const start = Math.max(2, current - 1);
  const end   = Math.min(total - 1, current + 1);

  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (current < total - 2) {
    pages.push("...");
  }

  // Always show last page
  pages.push(total);

  return pages;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pageRange = buildPageRange(currentPage, totalPages);

  if (totalPages <= 1) return null;

  function handlePrev() {
    if (currentPage > 1) onPageChange(currentPage - 1);
  }

  function handleNext() {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  }

  return (
    <nav
      className="category-pagination"
      aria-label="Pagination"
      role="navigation"
    >
      {/* Prev */}
      <button
        className="category-pagination__btn category-pagination__btn--arrow"
        onClick={handlePrev}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
        <span>Prev</span>
      </button>

      {/* Page numbers */}
      {pageRange.map((item, idx) => {
        if (item === "...") {
          return (
            <span
              key={`ellipsis-${idx}`}
              className="category-pagination__ellipsis"
              aria-hidden="true"
            >
              …
            </span>
          );
        }

        const page = item as number;
        const isActive = page === currentPage;

        return (
          <button
            key={page}
            className={`category-pagination__btn${isActive ? " category-pagination__btn--active" : ""}`}
            onClick={() => onPageChange(page)}
            aria-label={`Page ${page}`}
            aria-current={isActive ? "page" : undefined}
          >
            {page}
          </button>
        );
      })}

      {/* Next */}
      <button
        className="category-pagination__btn category-pagination__btn--arrow"
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <span>Next</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </nav>
  );
}