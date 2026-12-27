import type { Metadata } from 'next';
import HeadingAnchor from '@/components/HeadingAnchor';
import TransitionLink from '@/components/TransitionLink';
import { site, skillGroups } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description:
    'Featured project by Aditya More: YatraSetu — TripRescue, a travel disruption recovery prototype and HackCelestial 3.0 Finalist.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>

      <p>
        Built around one verified project: a travel disruption recovery prototype focused on
        dependency modelling, state coherence and clear trade-offs.
      </p>

      <HeadingAnchor id="yatrasetu">
        <TransitionLink
          className="prose-link"
          href="/projects/yatrasetu/"
          title="YatraSetu — TripRescue"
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
            <span className="project-wordmark-sub">— TripRescue</span>
          </span>
        </TransitionLink>
      </HeadingAnchor>

      <p>
        A travel disruption recovery platform prototype covering trip ingestion, an itinerary
        dependency graph, a disruption simulation engine and a recovery planner. Built with
        Team CodeHunters for a first hackathon; contribution: core application prototype and
        hackathon build. It was a <strong>HackCelestial 3.0 Finalist</strong>.
      </p>

      <p>
        The default demo models a Mumbai → Paris → Amsterdam trip of five connected bookings.
        When a flight delay hits, deterministic TypeScript rules recalculate terminal exit,
        transfer buffer and hotel check-in times, then compare three fixed plans: Recommended,
        Lowest cost and Fastest. Built with React 19, TypeScript, Vite and Tailwind CSS, with{' '}
        <code>localStorage</code> persistence and no backend or live travel APIs.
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
          full case study
        </TransitionLink>
        .
      </p>

      <hr className="rule-short" />

      <p>Technical profile and areas of focus:</p>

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
