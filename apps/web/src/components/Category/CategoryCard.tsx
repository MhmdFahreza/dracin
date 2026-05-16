// =============================================================================
// src/components/Category/CategoryCard.tsx
// Single drama card used inside the category grid.
// Shows thumbnail (or gradient placeholder), badges, episode count,
// and a hover overlay with a play button and genre info.
// =============================================================================

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { THUMBNAIL_GRADIENTS } from "@/lib/category-data";
import type { CategoryDrama } from "@/types/category";

interface CategoryCardProps {
  drama: CategoryDrama;
  /** Index used to pick a gradient placeholder colour */
  index: number;
}

export default function CategoryCard({ drama, index }: CategoryCardProps) {
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const gradient      = THUMBNAIL_GRADIENTS[index % THUMBNAIL_GRADIENTS.length];
  const showPlaceholder = !drama.thumbnail || imgError;
  const firstLetter   = drama.title.charAt(0).toUpperCase();
  const genreLabel    = drama.genre.slice(0, 2).join(" • ");

  return (
    <article
      className="category-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`${drama.title}, ${drama.episodes} episodes`}
    >
      {/* ── Thumbnail ─────────────────────────────────────────────── */}
      <div className="category-card__thumbnail">
        {/* Image or gradient placeholder */}
        {showPlaceholder ? (
          <div
            className="category-card__placeholder"
            style={{ background: gradient }}
            aria-hidden="true"
          >
            <span className="category-card__placeholder-letter">
              {firstLetter}
            </span>
          </div>
        ) : (
          <Image
            src={drama.thumbnail}
            alt={drama.title}
            className="category-card__img"
            fill
            sizes="(max-width: 479px) 50vw, (max-width: 767px) 33vw, (max-width: 1023px) 25vw, (max-width: 1279px) 20vw, 15vw"
            style={{ objectFit: "cover" }}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}

        {/* Exclusive tag */}
        {drama.isExclusive && (
          <span className="category-card__exclusive" aria-label="Exclusive">
            <span className="category-card__exclusive-dot" aria-hidden="true" />
            EX
          </span>
        )}

        {/* Badge (Hot, New, #1 …) */}
        {drama.badge && (
          <span className="category-card__badge" aria-label={drama.badge}>
            {drama.badge}
          </span>
        )}

        {/* Episode bar — always visible */}
        <div className="category-card__ep-bar" aria-hidden="true">
          <svg
            className="category-card__ep-icon"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" fill="rgba(249,115,22,0.3)" />
            <polygon points="10,8 16,12 10,16" fill="rgba(249,115,22,0.9)" />
          </svg>
          {drama.episodes} Eps
        </div>

        {/* Hover overlay */}
        <div
          className={`category-card__overlay${isHovered ? " category-card__overlay--visible" : ""}`}
          aria-hidden="true"
        >
          <button
            className="category-card__play"
            tabIndex={-1}
            aria-hidden="true"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </button>
          <p className="category-card__overlay-genre">{genreLabel}</p>
        </div>
      </div>

      {/* ── Card Body ─────────────────────────────────────────────── */}
      <div className="category-card__body">
        <h3 className="category-card__title">{drama.title}</h3>
        <div className="category-card__meta">
          <span className="category-card__rating">{drama.rating}</span>
          <span className="category-card__genre-tag">{genreLabel}</span>
        </div>
      </div>
    </article>
  );
}