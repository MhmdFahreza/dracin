'use client';

import Link from 'next/link';

export function NavBrand() {
  return (
    <Link
      href="/"
      aria-label="CDrama – Go to homepage"
      className="group relative flex items-center gap-0 select-none shrink-0"
    >
      {/* "C" pakai amber-300 — berbeda dari background orange-500 tapi tetap harmonis */}
      <span
        className="
          text-[1.65rem] font-black tracking-tight leading-none
          text-orange-200
          transition-transform duration-300
          group-hover:-rotate-6 group-hover:scale-110
          inline-block
          drop-shadow-sm
        "
      >
        C
      </span>
      <span
        className="
          text-[1.65rem] font-black tracking-[0.18em] leading-none uppercase
          text-white
          transition-opacity duration-300
          group-hover:opacity-80
        "
      >
        Drama
      </span>
    </Link>
  );
}