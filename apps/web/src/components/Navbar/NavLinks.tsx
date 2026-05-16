'use client';

import Link from 'next/link';
import type { NavLinksProps } from '@/types/navbar';

export function NavLinks({ links, currentPath, onLinkClick }: NavLinksProps) {
  return (
    <nav aria-label="Primary navigation">
      <ul className="flex items-center gap-1" role="list">
        {links.map((link) => {
          const isActive = currentPath === link.href;
          return (
            <li key={link.id}>
              <Link
                href={link.href}
                onClick={onLinkClick}
                aria-current={isActive ? 'page' : undefined}
                className={`
                  relative px-4 py-2 text-sm font-medium tracking-wide
                  rounded-md transition-all duration-200 group
                  outline-none focus-visible:ring-2 focus-visible:ring-orange-200
                  ${isActive ? 'text-white' : 'text-orange-100 hover:text-white'}
                `}
              >
                {link.label}
                <span
                  className={`
                    absolute bottom-0 left-1/2 -translate-x-1/2
                    h-[2px] rounded-full bg-white
                    transition-all duration-300
                    ${isActive ? 'w-4/5' : 'w-0 group-hover:w-3/5'}
                  `}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}