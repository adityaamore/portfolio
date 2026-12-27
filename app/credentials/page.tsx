import type { Metadata } from 'next';
import TransitionLink from '@/components/TransitionLink';
import { credentials } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Credentials',
  description:
    'Recognition and campus roles for Aditya More, including HackCelestial 3.0 Finalist.',
  path: '/credentials/',
});

export default function CredentialsPage() {
  return (
    <>
      <h1 className="sr-only">Credentials</h1>

      <div>
        <ul className="entry-list">
          {credentials.map((entry) => {
            const inner = (
              <>
                <span className="entry-title">{entry.name}</span>
                <span className="dot-leaders" aria-hidden="true" />
                <span className="entry-meta">{entry.type}</span>
              </>
            );

            return (
              <li className="entry-item" key={entry.index}>
                {entry.href ? (
                  <TransitionLink className="entry-row" href={entry.href}>
                    {inner}
                  </TransitionLink>
                ) : (
                  <div className="entry-row">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
