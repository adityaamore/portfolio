'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export default function PageArticle({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';

  return (
    <article key={pathname} className="site-article">
      {children}
    </article>
  );
}
