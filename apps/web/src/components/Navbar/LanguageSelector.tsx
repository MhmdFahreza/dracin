'use client';

// =============================================================================
// src/components/Navbar/LanguageSelector.tsx
// =============================================================================

import { useState, useRef, useCallback } from 'react';
import { useClickOutside }               from '@/hooks/useClickOutside';
import type { LanguageSelectorProps }    from '@/types/navbar';

export function LanguageSelector({ selectedLanguage, languages, onChange, compact = false }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  useClickOutside(containerRef, close, isOpen);

  const handleSelect = (lang: (typeof languages)[number]) => { onChange(lang); close(); };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Language: ${selectedLanguage.label}`}
        className={`
          flex items-center gap-1.5 rounded-md text-sm font-medium text-zinc-400
          transition-all duration-200 hover:text-white
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500
          ${compact ? 'px-0 py-1' : 'px-3 py-1.5 hover:bg-zinc-800'}
        `}
      >
        {/* Globe icon */}
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
          className="h-4 w-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        {!compact && (
          <>
            <span>{selectedLanguage.label}</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
              className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </>
        )}
      </button>

      {isOpen && (
        <div role="listbox" aria-label="Select language"
          className="
            absolute right-0 top-full mt-2 z-50 w-48 rounded-xl
            border border-zinc-700/60 bg-zinc-900/95 backdrop-blur-md
            shadow-2xl shadow-black/60 py-1 overflow-hidden
            animate-in fade-in slide-in-from-top-2 duration-150
          "
        >
          {languages.map((lang) => {
            const isSelected = lang.code === selectedLanguage.code;
            return (
              <button key={lang.code} role="option" aria-selected={isSelected} type="button"
                onClick={() => handleSelect(lang)}
                className={`
                  w-full flex items-center justify-between px-4 py-2.5 text-sm text-left
                  transition-colors duration-150
                  focus-visible:outline-none focus-visible:bg-zinc-800
                  ${isSelected ? 'text-white bg-zinc-800' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'}
                `}
              >
                <span>{lang.nativeLabel}</span>
                {isSelected && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                    className="h-3.5 w-3.5 text-red-500 shrink-0" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}