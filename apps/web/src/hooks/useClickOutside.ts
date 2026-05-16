'use client';

// =============================================================================
// src/hooks/useClickOutside.ts
// Reusable hook — fires a callback when user clicks outside a referenced element.
// Not Navbar-specific; can be used by any component (modals, dropdowns, etc.).
// =============================================================================

import { useEffect, type RefObject } from 'react';

/**
 * @param ref     - React ref attached to the element to monitor
 * @param handler - Callback fired on an outside click / touch
 * @param enabled - Disable the listener when not needed (default: true)
 */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: () => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return;

    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      handler();
    };

    document.addEventListener('mousedown',  listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown',  listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler, enabled]);
}
