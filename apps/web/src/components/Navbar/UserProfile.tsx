'use client';

import { useState, useRef, useCallback } from 'react';
import { useClickOutside }              from '@/hooks/useClickOutside';
import type { UserProfileProps }        from '@/types/navbar';

const MENU_ITEMS = [
  { label: 'My Profile',    href: '/profile'  },
  { label: 'Watch History', href: '/history'  },
  { label: 'Settings',      href: '/settings' },
  { label: 'Help Center',   href: '/help'     },
] as const;

export function UserProfile({ username = 'Guest', avatarInitial }: UserProfileProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  useClickOutside(containerRef, close, isOpen);

  const initial = avatarInitial ?? username.charAt(0).toUpperCase();

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`User menu for ${username}`}
        className="
          flex h-9 w-9 items-center justify-center rounded-full
          bg-gradient-to-br from-amber-300 to-orange-400
          text-orange-900 font-bold text-sm
          ring-2 ring-transparent transition-all duration-200
          hover:ring-amber-300 hover:ring-offset-2 hover:ring-offset-orange-500
          focus-visible:outline-none focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-orange-500
          shrink-0
        "
      >
        {initial}
      </button>

      {isOpen && (
        <div role="menu" aria-label="User menu"
          className="
            absolute right-0 top-full mt-2 z-50 w-52 rounded-xl
            border border-zinc-700/60 bg-zinc-900/95 backdrop-blur-md
            shadow-2xl shadow-black/60 py-1 overflow-hidden
            animate-in fade-in slide-in-from-top-2 duration-150
          "
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-800">
            <div className="flex h-9 w-9 items-center justify-center shrink-0 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-orange-900 font-bold text-sm">
              {initial}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{username}</p>
              <p className="text-xs text-zinc-500 truncate">Free Plan</p>
            </div>
          </div>

          {/* Links */}
          <ul role="none" className="py-1">
            {MENU_ITEMS.map((item) => (
              <li key={item.href} role="none">
                <a href={item.href} role="menuitem" onClick={close}
                  className="block px-4 py-2.5 text-sm text-zinc-400 transition-colors duration-150 hover:text-white hover:bg-zinc-800/60 focus-visible:outline-none focus-visible:bg-zinc-800">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Sign out */}
          <div className="border-t border-zinc-800 py-1">
            <button role="menuitem" type="button"
              className="w-full text-left px-4 py-2.5 text-sm text-amber-400 hover:text-amber-300 hover:bg-zinc-800/60 transition-colors duration-150 focus-visible:outline-none focus-visible:bg-zinc-800">
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}