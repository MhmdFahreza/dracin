// =============================================================================
// src/components/MyList/MyListCard.tsx
// Individual drama card for the My List page.
// Shows thumbnail, progress bar, hover overlay with play + remove actions.
// =============================================================================

"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { MyListDrama } from "@/types/mylist";
import { MYLIST_THUMBNAIL_GRADIENTS } from "@/lib/mylist-data";

interface MyListCardProps {
  drama: MyListDrama;
  /** Zero-based index used for stagger animation */
  index: number;
  onRemove: (id: string) => void;
}

export default function MyListCard({
  drama,
  index,
  onRemove,
}: MyListCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const gradientIndex = parseInt(drama.id.replace(/\D/g, ""), 10) % MYLIST_THUMBNAIL_GRADIENTS.length;
  const gradient      = MYLIST_THUMBNAIL_GRADIENTS[gradientIndex];

  const firstLetter = drama.title.charAt(0).toUpperCase();

  const watchProgress =
    drama.watchedEpisodes != null && drama.episodes > 0
      ? Math.round((drama.watchedEpisodes / drama.episodes) * 100)
      : 0;

  const isCompleted   = watchProgress === 100;
  const isInProgress  = watchProgress > 0 && watchProgress < 100;
  const isNotStarted  = watchProgress === 0;

  function handleRemoveClick(e: React.MouseEvent) {
    e.stopPropagation();
    onRemove(drama.id);
  }

  return (
    <article
      className="mylist-card"
      style={{ "--card-index": index } as React.CSSProperties}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={drama.title}
    >
      {/* ── Thumbnail ─────────────────────────────────────────────── */}
      <div className="mylist-card__thumbnail">
        {drama.thumbnail ? (
          <Image
            src={drama.thumbnail}
            alt={drama.title}
            fill
            sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
            className="mylist-card__img"
            loading="lazy"
          />
        ) : (
          <div
            className="mylist-card__placeholder"
            style={{ background: gradient }}
            aria-hidden="true"
          >
            <span className="mylist-card__placeholder-letter">
              {firstLetter}
            </span>
          </div>
        )}

        {/* Exclusive badge — top-left */}
        {drama.isExclusive && (
          <span className="mylist-card__exclusive" aria-label="Exclusive">
            <span className="mylist-card__exclusive-dot" aria-hidden="true" />
            Excl
          </span>
        )}

        {/* Badge — top-right */}
        {drama.badge && (
          <span className="mylist-card__badge">{drama.badge}</span>
        )}

        {/* Episode count bar — bottom (always visible) */}
        <div className="mylist-card__ep-bar" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          {isCompleted
            ? "Completed"
            : isNotStarted
            ? `${drama.episodes} Eps`
            : `${drama.watchedEpisodes}/${drama.episodes} Eps`}
        </div>

        {/* Watch progress bar */}
        {(isInProgress || isCompleted) && (
          <div
            className="mylist-card__progress-bar"
            role="progressbar"
            aria-valuenow={watchProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${watchProgress}% watched`}
          >
            <div
              className="mylist-card__progress-fill"
              style={{ width: `${watchProgress}%` }}
            />
          </div>
        )}

        {/* Hover overlay */}
        <div
          className="mylist-card__overlay"
          aria-hidden="true"
        >
          {/* Play button */}
          <button
            className="mylist-card__play-btn"
            type="button"
            aria-label={`Play ${drama.title}`}
            tabIndex={isHovered ? 0 : -1}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>

          {/* Remove button */}
          <button
            className="mylist-card__remove-btn"
            type="button"
            onClick={handleRemoveClick}
            aria-label={`Remove ${drama.title} from My List`}
            tabIndex={isHovered ? 0 : -1}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 11 12 14 22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
            <span>Remove</span>
          </button>
        </div>
      </div>

      {/* ── Title ─────────────────────────────────────────────────── */}
      <h3 className="mylist-card__title">{drama.title}</h3>
    </article>
  );
}