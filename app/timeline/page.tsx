import Link from 'next/link';
import type { Metadata } from 'next';
import { timeline } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Timeline',
  description: 'Key milestones from my engineering studies, including HackCelestial 3.0 Finalist.',
  path: '/timeline/',
});

export default function TimelinePage() {
  return (
    <>
      <h1 className="sr-only">Timeline</h1>
      <ul className="plain-list">
        {timeline.map((entry) => (
          <li className="entry-item" key={entry.name}>
            <Link className="entry-row" href={entry.href} prefetch={false}>
              <span className="entry-title">{entry.name}</span>
              <span className="dot-leaders" aria-hidden="true" />
              <span className="entry-meta">{entry.date}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
