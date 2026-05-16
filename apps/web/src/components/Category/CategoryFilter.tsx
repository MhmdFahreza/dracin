"use client";

import React, { useRef } from "react";
import { CATEGORY_TAGS } from "@/lib/category-data";
import type { CategoryTag } from "@/types/category";

interface CategoryFilterProps {
  /** Currently active tag id */
  activeTag: string;
  /** Called when the user clicks a chip */
  onTagChange: (tagId: string) => void;
}

export default function CategoryFilter({
  activeTag,
  onTagChange,
}: CategoryFilterProps) {
  const listRef = useRef<HTMLDivElement>(null);

  return (
    <nav className="category-filter" aria-label="Drama categories">
      <div className="category-filter__scroll-wrapper">
        <div
          ref={listRef}
          className="category-filter__list"
          role="list"
        >
          {CATEGORY_TAGS.map((tag: CategoryTag) => {
            const isActive = tag.id === activeTag;
            return (
              <div key={tag.id} role="listitem">
                <button
                  className={`category-filter__chip${isActive ? " category-filter__chip--active" : ""}`}
                  onClick={() => onTagChange(tag.id)}
                  aria-pressed={isActive}
                  aria-label={`Filter by ${tag.label}`}
                >
                  {isActive && (
                    <span
                      className="category-filter__chip-dot"
                      aria-hidden="true"
                    />
                  )}
                  {tag.label}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}