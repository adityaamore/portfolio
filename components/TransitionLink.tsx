'use client';

import type { ComponentProps, MouseEvent } from 'react';
import Link from 'next/link';
import { usePageTransition } from '@/components/PageTransition';

export default function TransitionLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link>) {
  const { navigate } = usePageTransition();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      props.target === '_blank'
    ) {
      return;
    }

    const url = typeof href === 'string' ? href : href.pathname ?? '/';
    if (!url.startsWith('/') || url.startsWith('//') || url.startsWith('#')) {
      return;
    }

    e.preventDefault();
    navigate(url);
  }

  return <Link href={href} onClick={handleClick} prefetch={false} {...props} />;
}
