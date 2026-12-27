'use client';

import type { ReactNode } from 'react';
import { usePageTransition } from '@/components/PageTransition';

export default function PageArticle({ children }: { children: ReactNode }) {
  const { phase } = usePageTransition();

  const className =
    phase === 'hidden'
      ? 'site-article site-article--hidden'
      : phase === 'revealing'
        ? 'site-article site-article--revealing'
        : 'site-article';

  return <article className={className}>{children}</article>;
}
