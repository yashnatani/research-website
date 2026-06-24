import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router-dom';

import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Site-wide <title> and <meta> live in the <Helmet> below. Individual pages can
 * override them by rendering their own <Helmet> — last-mounted wins.
 */
interface RootLayoutProps {
  children: ReactElement;
}

const SITE_NAME = 'Maison Elara';
const SITE_DESCRIPTION =
  'Maison Elara — slow fashion for the considered woman. Certified organic fabrics, small-batch production, and timeless design crafted to last a lifetime.';
const SITE_URL = 'https://maisonelara.com';
const OG_IMAGE = `${SITE_URL}/airo-assets/images/pages/home/hero`;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Helmet>
        {/* Primary */}
        <title>{SITE_NAME} — Sustainable Boutique Fashion</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta name="theme-color" content="#C4603A" />

        {/* Open Graph */}
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={`${SITE_NAME} — Sustainable Boutique Fashion`} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="Maison Elara — sustainable boutique fashion editorial" />
        <meta property="og:locale" content="en_GB" />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${SITE_NAME} — Sustainable Boutique Fashion`} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <meta name="twitter:image:alt" content="Maison Elara — sustainable boutique fashion editorial" />
      </Helmet>
      <ScrollRestoration />
      {/* Skip-to-content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:rounded"
      >
        Skip to main content
      </a>
      <Header />
      {children}
      <Footer />
    </Website>
  );
}
