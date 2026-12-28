import type { Metadata } from 'next';
import HeadingAnchor from '@/components/HeadingAnchor';
import TransitionLink from '@/components/TransitionLink';
import { site, skillGroups } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description:
    'Featured project by Aditya More: YatraSetu, a travel disruption recovery prototype and HackCelestial 3.0 Finalist.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>

      <p>
        One project so far: a browser prototype that tracks how a single travel delay
        affects connected bookings.
      </p>

      <HeadingAnchor id="yatrasetu">
        <TransitionLink
          className="prose-link"
          href="/projects/yatrasetu/"
          title="YatraSetu"
        >
          <span className="project-wordmark">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="5" cy="18" r="2.2" />
              <circle cx="19" cy="6" r="2.2" />
              <path d="M7.2 18h4.3a2.5 2.5 0 0 0 2.5-2.5V8.5A2.5 2.5 0 0 1 16.5 6h.3" />
              <circle cx="14" cy="12" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            <span>YatraSetu</span>
          </span>
        </TransitionLink>
      </HeadingAnchor>

      <p>
        Built with Team CodeHunters for our first hackathon, where it finished as a{' '}
        <strong>HackCelestial 3.0 Finalist</strong>. I worked on the core app prototype.
        The flow covers trip ingestion, a linked itinerary graph, delay simulation and
        plan comparison.
      </p>

      <p>
        The demo loads a Mumbai → Paris → Amsterdam trip with five bookings. When you
        delay the flight, plain TypeScript rules recalculate terminal exit, transfer
        buffer and hotel arrival, then compare three fixed plans (Recommended, Lowest
        cost and Fastest). It runs in the browser with React 19, TypeScript, Vite,
        Tailwind CSS and <code>localStorage</code>, with no backend or live travel APIs.
      </p>

      <p>
        <a
          className="prose-link"
          href={site.demo}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live demo
        </a>
        ,{' '}
        <a
          className="prose-link"
          href={site.youtube}
          target="_blank"
          rel="noopener noreferrer"
        >
          walkthrough video
        </a>
        , or read the{' '}
        <TransitionLink className="prose-link" href="/projects/yatrasetu/">
          case study
        </TransitionLink>
        .
      </p>

      <hr className="rule-short" />

      <p>Skills and tools:</p>

      <ul>
        {skillGroups.map((group) => (
          <li key={group.index}>
            <strong>{group.label}:</strong> {group.items.join(', ')}
          </li>
        ))}
      </ul>
    </>
  );
}
