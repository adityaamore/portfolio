import type { Metadata } from 'next';
import { site } from '@/lib/content';

type PageMetadataOptions = {
  /** Omit on the home page so the root layout's default title applies. */
  title?: string;
  description: string;
  /** Root-relative canonical path, with the exported site's trailing slash. */
  path: string;
};

/**
 * Next.js replaces (rather than deep-merges) an `openGraph` or `twitter` object.
 * Every route therefore builds its own complete social card from the same values
 * as its title, description and canonical URL.
 */
export function pageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const socialTitle = title ? `${title} · ${site.name}` : site.title;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: path,
      siteName: site.name,
      title: socialTitle,
      description,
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
      title: socialTitle,
      description,
      images: ['/og.png'],
    },
  };
}
