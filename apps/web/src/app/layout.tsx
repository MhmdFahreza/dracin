import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CDrama – Watch Chinese Dramas Online",
    template: "%s | CDrama",
  },
  description: "Stream the best Chinese dramas, romance, and action series.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-white">
        <Navbar />

        {/* Fog kiri layar — diperlebar & lebih tebal */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-0 z-20 w-20 bg-gradient-to-r from-orange-900/25 via-orange-800/10 to-transparent"
        />

        {/* Fog kanan layar — diperlebar & lebih tebal */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 right-0 z-20 w-20 bg-gradient-to-l from-orange-900/25 via-orange-800/10 to-transparent"
        />

        <main className="flex flex-1 flex-col pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}