// =============================================================================
// src/app/mylist/layout.tsx
// Route-level layout for /mylist — provides static metadata.
// Kept separate because page.tsx is a "use client" component and cannot
// export metadata directly.
// =============================================================================

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "My List",
  description:
    "Your saved dramas on CDrama. Pick up where you left off or start something new.",
};

export default function MyListLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}