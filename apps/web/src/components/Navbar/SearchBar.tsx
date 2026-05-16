'use client';

import { useState, useRef, useCallback, type KeyboardEvent } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import type { SearchBarProps } from '@/types/navbar';

export function SearchBar({ onSearch }: SearchBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const collapse = useCallback(() => {
    setIsExpanded(false);
    setQuery('');
  }, []);

  useClickOutside(containerRef, collapse, isExpanded);

  const handleToggle = () => {
    if (isExpanded) {
      if (query.trim()) {
        onSearch?.(query.trim());
      } else {
        collapse();
      }
    } else {
      setIsExpanded(true);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      collapse();
      return;
    }
    if (e.key === 'Enter' && query.trim()) {
      onSearch?.(query.trim());
      collapse();
    }
  };

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-end"
      role="search"
      aria-label="Site search"
    >
      <div
        className={`
          flex items-center overflow-hidden
          border border-transparent rounded-full
          transition-all duration-300 ease-in-out
          ${
            isExpanded
              ? 'w-44 sm:w-56 border-orange-300/60 bg-orange-600/70 backdrop-blur-sm pr-2'
              : 'w-0 border-transparent bg-transparent'
          }
        `}
      >
        <input
          ref={inputRef}
          id="navbar-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search dramas…"
          aria-label="Search dramas"
          aria-hidden={!isExpanded}
          tabIndex={isExpanded ? 0 : -1}
          className="
            w-full bg-transparent text-sm text-white placeholder:text-orange-200
            pl-3 py-1.5 outline-none border-none caret-amber-300
          "
        />
      </div>

      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isExpanded}
        aria-controls="navbar-search-input"
        aria-label={isExpanded ? 'Submit search' : 'Open search'}
        className="
          ml-1 flex h-9 w-9 items-center justify-center
          rounded-full text-orange-100
          transition-all duration-200
          hover:text-white hover:bg-orange-600
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200
          shrink-0
        "
      >
        <SearchIcon className="h-[18px] w-[18px]" />
      </button>
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}