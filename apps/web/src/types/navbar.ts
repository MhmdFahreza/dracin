// =============================================================================
// src/types/navbar.ts
// Centralized Navbar type definitions.
// Import anywhere with: import type { NavLink } from '@/types/navbar'
// =============================================================================

export interface NavLink {
  readonly href: string;
  readonly label: string;
  readonly id: string;
}

export interface Language {
  readonly code: string;
  readonly label: string;
  readonly nativeLabel: string;
}

// ─── Component Props ─────────────────────────────────────────────────────────

export interface NavbarProps {
  className?: string;
}

export interface NavLinksProps {
  links: readonly NavLink[];
  currentPath: string;
  onLinkClick?: () => void;
}

export interface LanguageSelectorProps {
  selectedLanguage: Language;
  languages: readonly Language[];
  onChange: (lang: Language) => void;
  compact?: boolean;
}

export interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export interface NotificationBellProps {
  notificationCount?: number;
  onClick?: () => void;
}

export interface UserProfileProps {
  username?: string;
  avatarInitial?: string;
}

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: readonly NavLink[];
  currentPath: string;
  selectedLanguage: Language;
  languages: readonly Language[];
  onLanguageChange: (lang: Language) => void;
}
