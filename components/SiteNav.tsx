'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SiteLogo from '@/components/SiteLogo';

const items = [
  { label: 'About', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Timeline', href: '/timeline/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Guestbook', href: '/guestbook/' },
] as const;

const isActive = (current: string, href: string) => {
  const target = href.replace(/\/+$/, '') || '/';
  return target === '/' ? current === '/' || current === '/about' : current === target || current.startsWith(`${target}/`);
};

export default function SiteNav() {
  const current = (usePathname() ?? '/').replace(/\/+$/, '') || '/';

  return (
    <nav className="site-nav" aria-label="Primary">
      <div className="nav-sticky">
        <SiteLogo />
        <ul className="nav-list">
          {items.map((item) => {
            const active = isActive(current, item.href);
            return (
              <li key={item.href} className={active ? 'nav-item nav-item--active' : 'nav-item'} dir="rtl">
                <Link className="nav-link" href={item.href} prefetch={false} aria-current={active ? 'page' : undefined} draggable={false}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
