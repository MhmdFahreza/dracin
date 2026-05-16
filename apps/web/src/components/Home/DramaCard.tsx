"use client";

import { useState } from "react";
import { Drama } from "@/types/drama";
import { THUMBNAIL_GRADIENTS } from "@/lib/drama-data";

interface DramaCardProps {
  drama: Drama;
  index?: number;
  showRank?: boolean;
}

export default function DramaCard({
  drama,
  index = 0,
  showRank = false,
}: DramaCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const gradientBg = THUMBNAIL_GRADIENTS[index % THUMBNAIL_GRADIENTS.length];

  return (
    <div
      className="drama-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail */}
      <div className="drama-card__thumbnail">
        {drama.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={drama.thumbnail}
            alt={drama.title}
            className="drama-card__img"
          />
        ) : (
          <div
            className="drama-card__placeholder"
            style={{ background: gradientBg }}
          >
            <span className="drama-card__placeholder-text">
              {drama.title.charAt(0)}
            </span>
          </div>
        )}

        {/* Rank Badge */}
        {showRank && index < 3 && (
          <div className="drama-card__rank">#{index + 1}</div>
        )}

        {/* Badge */}
        {drama.badge && (
          <div className="drama-card__badge">{drama.badge}</div>
        )}

        {/* Exclusive Tag */}
        {drama.isExclusive && (
          <div className="drama-card__exclusive">
            <span className="drama-card__exclusive-dot" />
            Exclusive
          </div>
        )}

        {/* Hover Overlay */}
        <div className={`drama-card__overlay ${isHovered ? "drama-card__overlay--visible" : ""}`}>
          <button
            className="drama-card__play-btn"
            aria-label={`Play ${drama.title}`}
          >
            <PlayIcon />
          </button>
          <div className="drama-card__info">
            <p className="drama-card__episodes">{drama.episodes} Episodes</p>
            {drama.genre && (
              <p className="drama-card__genre">
                {drama.genre.slice(0, 2).join(" · ")}
              </p>
            )}
          </div>
        </div>

        {/* Episodes count at bottom (always visible) */}
        <div className="drama-card__episodes-bar">
          <EpisodeIcon />
          <span>{drama.episodes} Episodes</span>
        </div>
      </div>

      {/* Title */}
      <p className="drama-card__title">{drama.title}</p>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function EpisodeIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill="black" />
    </svg>
  );
}