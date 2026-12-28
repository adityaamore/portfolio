'use client';

import SiteLogo from '@/components/SiteLogo';
import TransitionLink from '@/components/TransitionLink';
import { usePageTransition } from '@/components/PageTransition';

const items = [
  { label: 'About', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Timeline', href: '/timeline/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Guestbook', href: '/guestbook/' },
] as const;

function isActive(current: string, href: string) {
  const target = href.replace(/\/+$/, '') || '/';
  if (target === '/') return current === '/' || current === '/about';
  return current === target || current.startsWith(`${target}/`);
}

export default function SiteNav() {
  const { activePath } = usePageTransition();
  const current = activePath.replace(/\/+$/, '') || '/';

  return (
    <nav className="site-nav" aria-label="Primary">
      <div className="nav-sticky">
        <SiteLogo />
        <ul className="nav-list">
          {items.map((item) => {
            const active = isActive(current, item.href);

            return (
              <li
                key={item.href}
                className={active ? 'nav-item nav-item--active' : 'nav-item'}
                dir="rtl"
              >
                <TransitionLink
                  className="nav-link"
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  draggable={false}
                >
                  {item.label}
                </TransitionLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
