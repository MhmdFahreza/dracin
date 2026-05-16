'use client';

import { useEffect, useRef, useState } from 'react';
import Link                            from 'next/link';
import { LanguageSelector }            from './LanguageSelector';
import type { MobileMenuProps }        from '@/types/navbar';

export function MobileMenu({ isOpen, onClose, links, currentPath, selectedLanguage, languages, onLanguageChange }: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    drawerRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div aria-hidden="true" onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* Drawer */}
      <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Navigation menu" tabIndex={-1}
        className={`
          fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw]
          bg-zinc-950 border-l border-orange-500/30
          flex flex-col shadow-2xl shadow-black outline-none
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header — pakai warna oranye agar konsisten dengan navbar */}
        <div className="flex items-center justify-between px-5 py-4 bg-orange-500 border-b border-orange-600/60">
          <span className="text-lg font-black tracking-wide">
            <span className="text-amber-300">C</span>
            <span className="text-white">Drama</span>
          </span>
          <button type="button" onClick={onClose} aria-label="Close menu"
            className="flex h-8 w-8 items-center justify-center rounded-full text-orange-100 hover:text-white hover:bg-orange-600 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="px-5 pt-5 pb-3">
          <div className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input type="search" placeholder="Search dramas…" value={query}
              onChange={(e) => setQuery(e.target.value)} aria-label="Search dramas"
              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none border-none caret-amber-400"
            />
          </div>
        </div>

        {/* Nav links */}
        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3 py-2">
          <ul role="list" className="space-y-1">
            {links.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <li key={link.id}>
                  <Link href={link.href} onClick={onClose} aria-current={isActive ? 'page' : undefined}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
                      transition-all duration-150
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400
                      ${isActive
                        ? 'bg-orange-500/15 text-white border border-orange-500/30'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                      }
                    `}
                  >
                    {isActive && <span className="h-4 w-1 rounded-full bg-orange-500 shrink-0" aria-hidden="true" />}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer: language */}
        <div className="border-t border-zinc-800/60 px-5 py-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-600">Language</p>
          <LanguageSelector selectedLanguage={selectedLanguage} languages={languages} onChange={onLanguageChange} />
        </div>
      </div>
    </>
  );
}