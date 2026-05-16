// =============================================================================
// src/components/MyList/EmptyState.tsx
// Displayed when the user has no dramas saved in their list.
// =============================================================================

import React from "react";
import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="mylist-empty" role="status" aria-live="polite">
      {/* Icon */}
      <div className="mylist-empty__icon" aria-hidden="true">
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      </div>

      {/* Copy */}
      <h2 className="mylist-empty__title">Your list is empty</h2>
      <p className="mylist-empty__description">
        Browse dramas and tap the bookmark icon to save them here. Your
        watchlist will be ready whenever you are.
      </p>

      {/* CTA */}
      <Link href="/category" className="mylist-empty__cta">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
        Browse Dramas
      </Link>
    </div>
  );
}