// =============================================================================
// src/components/MyList/MyListGrid.tsx
// Renders the drama grid for My List. Handles empty state + pagination slot.
// =============================================================================

"use client";

import React from "react";
import type { MyListDrama } from "@/types/mylist";
import MyListCard from "./MyListCard";
import EmptyState from "./EmptyState";

interface MyListGridProps {
  dramas: MyListDrama[];
  onRemove: (id: string) => void;
}

export default function MyListGrid({ dramas, onRemove }: MyListGridProps) {
  if (dramas.length === 0) {
    return <EmptyState />;
  }

  return (
    <section className="mylist-grid" aria-label="My List dramas">
      <div className="mylist-grid__inner">
        {dramas.map((drama, idx) => (
          <MyListCard
            key={drama.id}
            drama={drama}
            index={idx}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}