// =============================================================================
// src/components/Category/CategoryGrid.tsx
// Renders a responsive grid of CategoryCard components.
// Receives the paginated slice (max 12) from the parent page.
// =============================================================================

import React from "react";
import CategoryCard from "@/components/Category/CategoryCard";
import type { CategoryDrama } from "@/types/category";

interface CategoryGridProps {
  dramas: CategoryDrama[];
  /** Used for consistent gradient colouring across pages */
  pageOffset: number;
}

export default function CategoryGrid({
  dramas,
  pageOffset,
}: CategoryGridProps) {
  if (dramas.length === 0) {
    return (
      <div className="category-grid">
        <div className="category-grid__list">
          <div className="category-grid__empty">
            <span className="category-grid__empty-icon" aria-hidden="true">
              🎬
            </span>
            <p className="category-grid__empty-title">No dramas found</p>
            <p className="category-grid__empty-sub">
              Try selecting a different category or check back later.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="category-grid" aria-label="Drama listing">
      <div className="category-grid__list">
        {dramas.map((drama, i) => (
          <CategoryCard
            key={drama.id}
            drama={drama}
            index={pageOffset + i}
          />
        ))}
      </div>
    </section>
  );
}