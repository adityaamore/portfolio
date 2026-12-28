import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { site, siteUrl } from '@/lib/content';
import SiteNav from '@/components/SiteNav';
import PageArticle from '@/components/PageArticle';
import { PageTransitionProvider } from '@/components/PageTransition';
import './globals.css';

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: `${siteUrl}/`,
  email: `mailto:${site.email}`,
  jobTitle: 'Computer Engineering Student',
  description: site.description,
  sameAs: [site.linkedin],
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: site.college,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sangamner',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  knowsAbout: [
    'Java',
    'Data Structures and Algorithms',
    'TypeScript',
    'JavaScript',
    'SQL',
    'React',
    'Vite',
    'Tailwind CSS',
    'Spring Boot',
    'Backend engineering',
    'Full-stack engineering',
    'Applied AI tooling',
  ],
};

const personJson = JSON.stringify(person).replace(/</g, '\\u003c');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: `%s - ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: `${siteUrl}/` }],
  creator: site.name,
  category: 'portfolio',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: site.ogAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: ['/og.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#fcfcfc',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" style={{ viewTransitionName: 'root' }}>
      <head>
        <meta name="color-scheme" content="only light" />
        <link
          rel="preload"
          href="/fonts/shud/inter-core.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/shud/inter-ext.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/shud/iosevka-core.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/shud/kyoto-italic-core.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="content-fade-out" aria-hidden="true" />
        <div className="site-frame">
          <PageTransitionProvider>
            <SiteNav />
            <main id="main" className="site-main">
              <div className="site-rule" aria-hidden="true" />
              <PageArticle>{children}</PageArticle>
            </main>
          </PageTransitionProvider>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJson }}
        />
      </body>
    </html>
  );
}
