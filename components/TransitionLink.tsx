'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';

export default function TransitionLink({ href, ...props }: ComponentProps<typeof Link>) {
  return <Link href={href} prefetch={false} {...props} />;
}
