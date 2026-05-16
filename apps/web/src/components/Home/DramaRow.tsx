"use client";

import { useRef, useState, useCallback } from "react";
import { DramaSectionProps } from "@/types/drama";
import DramaCard from "./DramaCard";

interface DramaRowProps extends DramaSectionProps {
  showRank?: boolean;
}

export default function DramaRow({
  title,
  dramas,
  showMoreHref = "#",
  showRank = false,
}: DramaRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const SCROLL_AMOUNT = 800;

  const updateScrollState = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  const scrollLeft = () => {
    rowRef.current?.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
    setTimeout(updateScrollState, 350);
  };

  const scrollRight = () => {
    rowRef.current?.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
    setTimeout(updateScrollState, 350);
  };

  return (
    <section className="drama-row" aria-label={title}>
      {/* Section Header */}
      <div className="drama-row__header">
        <h2 className="drama-row__title">{title}</h2>
        <a href={showMoreHref} className="drama-row__more-link">
          More
          <ChevronRightIcon />
        </a>
      </div>

      {/* Scroll Container Wrapper */}
      <div className="drama-row__scroll-wrapper">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            className="drama-row__arrow drama-row__arrow--left"
            onClick={scrollLeft}
            aria-label="Scroll left"
          >
            <ChevronLeftIcon />
          </button>
        )}

        {/* Cards Row */}
        <div
          ref={rowRef}
          className="drama-row__cards"
          onScroll={updateScrollState}
        >
          {dramas.map((drama, idx) => (
            <div key={drama.id} className="drama-row__card-wrapper">
              <DramaCard drama={drama} index={idx} showRank={showRank} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            className="drama-row__arrow drama-row__arrow--right"
            onClick={scrollRight}
            aria-label="Scroll right"
          >
            <ChevronRightIcon />
          </button>
        )}
      </div>
    </section>
  );
}

function ChevronRightIcon() {
  return (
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
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="20"
      height="20"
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
  );
}