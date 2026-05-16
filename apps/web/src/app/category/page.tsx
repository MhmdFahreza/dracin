// =============================================================================
// src/app/category/page.tsx
// Category browse page — Next.js App Router (Server Component shell).
// All interactivity is delegated to CategoryClient (Client Component).
//
// URL shape:  /category?tag=romance&page=2
// =============================================================================

import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import "@/app/category/category.css";
import CategoryClient from "@/components/Category/CategoryClient";

// ── Metadata ──────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Browse Dramas",
  description:
    "Explore all Chinese dramas by category — Romance, Mafia, Fantasy, CEO, Billionaire, and many more.",
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function CategoryPage() {
  return (
    <div className="category-page">
      {/* ── Page header ── */}
      <header className="category-page__header">
        {/* Breadcrumb */}
        <nav className="category-page__breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="category-page__breadcrumb-sep" aria-hidden="true">
            ›
          </span>
          <span className="category-page__breadcrumb-current">
            Category
          </span>
        </nav>

        {/* Title */}
        <h1 className="category-page__title">Category</h1>
      </header>

      {/*
        Suspense boundary needed because CategoryClient uses useSearchParams()
        which requires a client-side boundary during SSR streaming.
      */}
      <Suspense fallback={<CategoryPageSkeleton />}>
        <CategoryClient />
      </Suspense>
    </div>
  );
}

// ── Skeleton fallback ─────────────────────────────────────────────────────────
function CategoryPageSkeleton() {
  return (
    <div
      style={{
        padding: "20px 48px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
      aria-busy="true"
      aria-label="Loading dramas…"
    >
      {/* Filter skeleton */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            style={{
              height: "36px",
              width: `${60 + (i % 4) * 20}px`,
              borderRadius: "999px",
              background: "rgba(249,115,22,0.08)",
              animation: "pulse 1.6s ease-in-out infinite",
            }}
          />
        ))}
      </div>

      {/* Grid skeleton */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "16px",
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i}>
            <div
              style={{
                aspectRatio: "2/3",
                borderRadius: "8px",
                background: "rgba(249,115,22,0.06)",
                animation: "pulse 1.6s ease-in-out infinite",
                animationDelay: `${i * 0.06}s`,
              }}
            />
            <div
              style={{
                height: "14px",
                marginTop: "10px",
                borderRadius: "4px",
                background: "rgba(249,115,22,0.06)",
                animation: "pulse 1.6s ease-in-out infinite",
              }}
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50%       { opacity: 1; }
        }
      `}</style>
    </div>
  );
}