'use client';

import type { NotificationBellProps } from '@/types/navbar';

export function NotificationBell({ notificationCount = 0, onClick }: NotificationBellProps) {
  const hasNotifications = notificationCount > 0;
  const displayCount     = notificationCount > 99 ? '99+' : notificationCount;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={hasNotifications ? `${notificationCount} unread notifications` : 'Notifications'}
      className="
        relative flex h-9 w-9 items-center justify-center
        rounded-full text-orange-100
        transition-all duration-200
        hover:text-white hover:bg-orange-600
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200 shrink-0
      "
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
        className="h-[18px] w-[18px]" aria-hidden="true">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>

      {hasNotifications && (
        <span aria-hidden="true"
          className="
            absolute -top-0.5 -right-0.5
            flex h-4 min-w-4 items-center justify-center
            rounded-full bg-white px-1
            text-[9px] font-bold text-orange-600 leading-none
            ring-2 ring-orange-500
          "
        >
          <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-60" />
          <span className="relative">{displayCount}</span>
        </span>
      )}
    </button>
  );
}