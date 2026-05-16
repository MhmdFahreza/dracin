'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';

import { NavBrand }          from './NavBrand';
import { NavLinks }          from './NavLinks';
import { SearchBar }         from './SearchBar';
import { LanguageSelector }  from './LanguageSelector';
import { NotificationBell }  from './NotificationBell';
import { UserProfile }       from './UserProfile';
import { MobileMenu }        from './MobileMenu';

import {
  NAV_LINKS,
  SUPPORTED_LANGUAGES,
  DEFAULT_LANGUAGE,
  NAVBAR_SCROLL_THRESHOLD,
} from '@/lib/navbar.constants';
import type { Language, NavbarProps } from '@/types/navbar';

export function Navbar({ className = '' }: NavbarProps) {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [language,   setLanguage]   = useState<Language>(DEFAULT_LANGUAGE);

  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const isMobileOpen = mobileOpenForPath === pathname;

  const openMobileMenu  = useCallback(() => setMobileOpenForPath(pathname), [pathname]);
  const closeMobileMenu = useCallback(() => setMobileOpenForPath(null), []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > NAVBAR_SCROLL_THRESHOLD);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLanguageChange = useCallback((lang: Language) => {
    setLanguage(lang);
  }, []);

  const handleSearch = useCallback((query: string) => {
    console.log('[Navbar] Search query:', query);
  }, []);

  return (
    <>
      <header
        className={`
          fixed top-0 inset-x-0 z-30
          transition-all duration-300 ease-in-out
          ${
            isScrolled
              ? 'bg-orange-500/95 backdrop-blur-md shadow-lg shadow-orange-900/40 border-b border-orange-600/50'
              : 'bg-gradient-to-b from-orange-500/90 to-transparent'
          }
          ${className}
        `}
      >
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">

            {/* ── Left: Brand + Desktop nav ─────────────────────────────── */}
            <div className="flex items-center gap-8 min-w-0">
              <NavBrand />

              <div className="hidden md:block">
                <NavLinks
                  links={NAV_LINKS}
                  currentPath={pathname}
                />
              </div>
            </div>

            {/* ── Right: Actions ────────────────────────────────────────── */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">

              <div className="hidden sm:block">
                <SearchBar onSearch={handleSearch} />
              </div>

              <div className="hidden md:block">
                <LanguageSelector
                  selectedLanguage={language}
                  languages={SUPPORTED_LANGUAGES}
                  onChange={handleLanguageChange}
                />
              </div>

              <NotificationBell notificationCount={3} />

              <UserProfile username="Viewer" />

              <button
                type="button"
                onClick={openMobileMenu}
                aria-label="Open menu"
                aria-expanded={isMobileOpen}
                aria-controls="mobile-menu"
                className="
                  md:hidden ml-1
                  flex h-9 w-9 items-center justify-center
                  rounded-full text-orange-100
                  hover:text-white hover:bg-orange-600
                  transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200
                "
              >
                <HamburgerIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={closeMobileMenu}
        links={NAV_LINKS}
        currentPath={pathname}
        selectedLanguage={language}
        languages={SUPPORTED_LANGUAGES}
        onLanguageChange={handleLanguageChange}
      />
    </>
  );
}

function HamburgerIcon({ className }: { className?: string }) {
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
      <line x1="4" y1="6"  x2="20" y2="6"  />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}