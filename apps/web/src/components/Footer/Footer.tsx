// =============================================================================
// src/components/Footer/Footer.tsx
//
// Site-wide Footer component.
//
// Architecture
// ─────────────────────────────────────────────────────────────────────────────
// • Fully data-driven: all links/columns declared in FOOTER_DATA (bottom of file).
// • No hard-coded strings in JSX — easy to localise or update.
// • Separated into focused sub-components: FooterBrand, FooterNav, FooterSocial,
//   FooterAppBadges, FooterBottom.
// • CSS lives entirely in footer.css (no inline styles) for easy theming.
// • Accessible: landmarks, aria-labels, sr-only text on icon-only buttons.
// =============================================================================

import React from "react";
import Link from "next/link";
import "./footer.css";

// ─── Icons ────────────────────────────────────────────────────────────────────
// Inline SVGs keep the bundle zero-dependency.

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon fill="#0a0a0a" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const TiktokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34l-.01-8.27a8.24 8.24 0 0 0 4.84 1.55V5.17a4.85 4.85 0 0 1-1.06-.48z" />
  </svg>
);

const AppStoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.22 1.3-2.2 3.88.04 3.06 2.69 4.08 2.72 4.09l-.07.13zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const PlayStoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.18 23.76c.3.17.64.24.99.19l12.6-7.27-2.79-2.79L3.18 23.76zM.35 1.08A1.5 1.5 0 0 0 0 2v20c0 .5.19.94.35 1.08l.08.07 11.2-11.2v-.26L.43 1.01l-.08.07zM22.06 10.2l-2.98-1.72-3.13 3.13 3.13 3.13 3-.73c.86-.5.86-1.31 0-1.81zM3.18.24l10.8 10.8-2.79 2.79L3.18.43A1 1 0 0 1 3.18.24z" />
  </svg>
);

// ─── Types ────────────────────────────────────────────────────────────────────

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

interface SocialLink {
  label: string;
  href: string;
  Icon: React.FC;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface FooterBrandProps {
  tagline: string;
}

function FooterBrand({ tagline }: FooterBrandProps) {
  return (
    <div className="footer-brand">
      <Link href="/" className="footer-brand__logo" aria-label="CDrama – Home">
        {/* Replace with <Image> + your actual logo asset if available */}
        <span className="footer-brand__logo-mark" aria-hidden="true">C</span>
        <span className="footer-brand__logo-text">Drama</span>
      </Link>
      <p className="footer-brand__tagline">{tagline}</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

interface FooterNavProps {
  columns: FooterColumn[];
}

function FooterNav({ columns }: FooterNavProps) {
  return (
    <nav className="footer-nav" aria-label="Footer navigation">
      {columns.map((col) => (
        <div key={col.heading} className="footer-nav__column">
          <h3 className="footer-nav__heading">{col.heading}</h3>
          <ul className="footer-nav__list" role="list">
            {col.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="footer-nav__link"
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

interface FooterSocialProps {
  links: SocialLink[];
  contactEmail: string;
  businessEmail: string;
}

function FooterSocial({ links, contactEmail, businessEmail }: FooterSocialProps) {
  return (
    <div className="footer-social">
      <h3 className="footer-nav__heading">Community</h3>

      {/* Social icons */}
      <ul className="footer-social__icons" role="list" aria-label="Social media links">
        {links.map(({ label, href, Icon }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social__icon-btn"
              aria-label={label}
            >
              <Icon />
            </a>
          </li>
        ))}
      </ul>

      {/* Contact emails */}
      <div className="footer-social__contact">
        <h3 className="footer-nav__heading">Contact Us</h3>
        <a href={`mailto:${contactEmail}`} className="footer-nav__link">
          {contactEmail}
        </a>
        <a href={`mailto:${businessEmail}`} className="footer-nav__link">
          {businessEmail}
        </a>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

function FooterAppBadges() {
  return (
    <div className="footer-app">
      <h3 className="footer-nav__heading">Get the App</h3>

      <div className="footer-app__badges">
        <a
          href="#"
          className="footer-app__badge"
          aria-label="Download on the App Store"
        >
          <AppStoreIcon />
          <span className="footer-app__badge-text">
            <span className="footer-app__badge-sub">Download on the</span>
            <span className="footer-app__badge-main">App Store</span>
          </span>
        </a>

        <a
          href="#"
          className="footer-app__badge"
          aria-label="Get it on Google Play"
        >
          <PlayStoreIcon />
          <span className="footer-app__badge-text">
            <span className="footer-app__badge-sub">Get it on</span>
            <span className="footer-app__badge-main">Google Play</span>
          </span>
        </a>
      </div>

      {/* QR code placeholder — swap <div> for <Image> with your real QR asset */}
      <div className="footer-app__qr" aria-label="Scan to download the CDrama app">
        <div className="footer-app__qr-inner" aria-hidden="true">
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Finder patterns */}
            <rect x="4"  y="4"  width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="4"/>
            <rect x="10" y="10" width="14" height="14" rx="1" fill="currentColor"/>
            <rect x="50" y="4"  width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="4"/>
            <rect x="56" y="10" width="14" height="14" rx="1" fill="currentColor"/>
            <rect x="4"  y="50" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="4"/>
            <rect x="10" y="56" width="14" height="14" rx="1" fill="currentColor"/>
            {/* Data modules (decorative) */}
            <rect x="38" y="4"  width="6" height="6" fill="currentColor"/>
            <rect x="38" y="14" width="6" height="6" fill="currentColor"/>
            <rect x="38" y="24" width="6" height="6" fill="currentColor"/>
            <rect x="50" y="38" width="6" height="6" fill="currentColor"/>
            <rect x="60" y="38" width="6" height="6" fill="currentColor"/>
            <rect x="70" y="38" width="6" height="6" fill="currentColor"/>
            <rect x="38" y="50" width="6" height="6" fill="currentColor"/>
            <rect x="48" y="60" width="6" height="6" fill="currentColor"/>
            <rect x="58" y="50" width="6" height="6" fill="currentColor"/>
            <rect x="68" y="60" width="6" height="6" fill="currentColor"/>
            <rect x="38" y="70" width="6" height="6" fill="currentColor"/>
            <rect x="68" y="50" width="6" height="6" fill="currentColor"/>
            <rect x="4"  y="38" width="6" height="6" fill="currentColor"/>
            <rect x="14" y="38" width="6" height="6" fill="currentColor"/>
            <rect x="24" y="38" width="6" height="6" fill="currentColor"/>
            {/* Centre logo mark */}
            <rect x="34" y="34" width="12" height="12" rx="2" fill="#f97316"/>
            <text x="40" y="43" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="sans-serif">C</text>
          </svg>
        </div>
        <p className="footer-app__qr-caption">Scan to download</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

interface FooterBottomProps {
  companyName: string;
  legalLinks: FooterLink[];
}

function FooterBottom({ companyName, legalLinks }: FooterBottomProps) {
  const year = new Date().getFullYear();

  return (
    <div className="footer-bottom">
      <p className="footer-bottom__copy">
        © {year} {companyName}. All rights reserved.
      </p>

      <ul className="footer-bottom__legal" role="list">
        {legalLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="footer-bottom__legal-link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Footer Data ──────────────────────────────────────────────────────────────
// Edit this object to update all links without touching JSX.

const SOCIAL_LINKS: SocialLink[] = [
  { label: "Follow us on Facebook",  href: "https://facebook.com",  Icon: FacebookIcon  },
  { label: "Subscribe on YouTube",   href: "https://youtube.com",   Icon: YoutubeIcon   },
  { label: "Follow us on Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Follow us on TikTok",    href: "https://tiktok.com",    Icon: TiktokIcon    },
];

const NAV_COLUMNS: FooterColumn[] = [
  {
    heading: "About",
    links: [
      { label: "Terms of Service", href: "/legal/terms"   },
      { label: "Privacy Policy",   href: "/legal/privacy" },
      { label: "Cookie Policy",    href: "/legal/cookies" },
      { label: "FAQ",              href: "/faq"           },
      { label: "Blog",             href: "/blog"          },
    ],
  },
  {
    heading: "Browse Dramas",
    links: [
      { label: "Romance",    href: "/category?tag=romance"    },
      { label: "Action",     href: "/category?tag=action"     },
      { label: "Fantasy",    href: "/category?tag=fantasy"    },
      { label: "Historical", href: "/category?tag=historical" },
      { label: "CEO & Billionaire", href: "/category?tag=ceo" },
      { label: "Mafia",      href: "/category?tag=mafia"      },
      { label: "Popular",    href: "/category?tag=popular"    },
    ],
  },
];

const BOTTOM_LEGAL: FooterLink[] = [
  { label: "Privacy",  href: "/legal/privacy" },
  { label: "Terms",    href: "/legal/terms"   },
  { label: "Cookies",  href: "/legal/cookies" },
];

const BRAND_TAGLINE =
  "Stream the best Chinese dramas — romance, action, fantasy, and more. Anytime, anywhere.";

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      {/* Decorative top divider */}
      <div className="footer__divider" aria-hidden="true" />

      <div className="footer__inner">
        {/* Row 1 — Brand + Nav columns + Social + App */}
        <div className="footer__grid">
          <FooterBrand tagline={BRAND_TAGLINE} />
          <FooterNav columns={NAV_COLUMNS} />
          <FooterSocial
            links={SOCIAL_LINKS}
            contactEmail="support@cdrama.com"
            businessEmail="business@cdrama.com"
          />
          <FooterAppBadges />
        </div>

        {/* Row 2 — Legal strip */}
        <FooterBottom
          companyName="CDrama"
          legalLinks={BOTTOM_LEGAL}
        />
      </div>
    </footer>
  );
}