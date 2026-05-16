// =============================================================================
// src/lib/navbar.constants.ts
// Static data for the Navbar: links and supported languages.
// Edit here to add/remove items without touching component logic.
// =============================================================================

import type { NavLink, Language } from '@/types/navbar';

export const NAV_LINKS: readonly NavLink[] = [
  { href: '/',         label: 'Home',     id: 'home'     },
  { href: '/category', label: 'Category', id: 'category' },
  { href: '/my-list',  label: 'My List',  id: 'my-list'  },
] as const;

export const SUPPORTED_LANGUAGES: readonly Language[] = [
  { code: 'en', label: 'English',    nativeLabel: 'English'          },
  { code: 'id', label: 'Indonesian', nativeLabel: 'Bahasa Indonesia' },
  { code: 'zh', label: 'Chinese',    nativeLabel: '中文'              },
  { code: 'ko', label: 'Korean',     nativeLabel: '한국어'            },
  { code: 'ja', label: 'Japanese',   nativeLabel: '日本語'            },
] as const;

export const DEFAULT_LANGUAGE: Language = SUPPORTED_LANGUAGES[0];

/** px scroll distance before navbar switches to glassmorphism style */
export const NAVBAR_SCROLL_THRESHOLD = 20;
