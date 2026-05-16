"use client";

import { useState } from "react";
import { FeaturedDrama } from "@/types/drama";

interface HeroBannerProps {
  drama: FeaturedDrama;
}

export default function HeroBanner({ drama }: HeroBannerProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying] = useState(true);

  const toggleMute = () => setIsMuted((prev) => !prev);

  return (
    <div
      className="hero"
      role="banner"
      aria-label={`Featured: ${drama.title}`}
    >
      {/* Backdrop */}
      <div
        className="hero__backdrop"
        style={{ background: drama.backdropGradient }}
        aria-hidden="true"
      >
        {/* Ambient orange particles */}
        <div className="hero__ambient" aria-hidden="true">
          <span className="hero__particle hero__particle--1" />
          <span className="hero__particle hero__particle--2" />
          <span className="hero__particle hero__particle--3" />
          <span className="hero__particle hero__particle--4" />
        </div>

        {/* Playing indicator */}
        {isPlaying && (
          <div className="hero__playing-indicator" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      {/* Bottom gradient fade */}
      <div className="hero__fade" aria-hidden="true" />

      {/* Content */}
      <div className="hero__content">
        {/* Exclusive Badge */}
        {drama.isExclusive && (
          <div className="hero__exclusive-badge">
            <span className="hero__exclusive-dot" />
            CDrama Exclusive
          </div>
        )}

        {/* Title */}
        <h1 className="hero__title">
          {drama.heroTitle.split("\n").map((line, i) => (
            <span key={i}>
              {line}
              {i < drama.heroTitle.split("\n").length - 1 && <br />}
            </span>
          ))}
        </h1>

        {/* Meta Info */}
        <div className="hero__meta">
          <span className="hero__year">{drama.year}</span>
          <span className="hero__dot" aria-hidden="true">·</span>
          <span className="hero__episodes">{drama.episodes} Episodes</span>
          <span className="hero__dot" aria-hidden="true">·</span>
          <span className="hero__rating">{drama.rating}</span>
          {drama.genre?.slice(0, 2).map((g) => (
            <span key={g} className="hero__genre-tag">
              {g}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="hero__description">{drama.description}</p>

        {/* Action Buttons */}
        <div className="hero__actions">
          <button
            className="hero__btn hero__btn--primary"
            aria-label={`Play ${drama.title}`}
          >
            <PlayIcon />
            <span>Play</span>
          </button>

          <button
            className="hero__btn hero__btn--secondary"
            aria-label={`More info about ${drama.title}`}
          >
            <InfoIcon />
            <span>More Info</span>
          </button>
        </div>
      </div>

      {/* Mute / Unmute + Age Rating */}
      <div className="hero__sound-controls">
        <button
          className="hero__mute-btn"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute" : "Mute"}
          aria-pressed={!isMuted}
        >
          {isMuted ? <MuteIcon /> : <UnmuteIcon />}
        </button>

        <span className="hero__age-rating" aria-label={`Rated ${drama.rating}`}>
          {drama.rating}
        </span>
      </div>
    </div>
  );
}

/* ─── Icon Components ─── */

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function UnmuteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );
}