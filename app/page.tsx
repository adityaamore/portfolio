import type { Metadata } from 'next';
import TransitionLink from '@/components/TransitionLink';
import { site } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  description: site.description,
  path: '/',
});

export default function Home() {
  return (
    <>
      <h1>Aditya More</h1>

      <p>
        Second-year Computer Engineering (CSE) student at Amrutvahini College of
        Engineering (Autonomous) in Sangamner, Maharashtra (class of 2029). I spend most
        of my time on backend work, full-stack web apps, DSA and applied AI tools.
      </p>

      <p>
        I work with Java, TypeScript, JavaScript, SQL, React, Vite and Tailwind CSS.
        Right now I am learning Spring Boot alongside AI-assisted coding workflows and
        cybersecurity basics.
      </p>

      <p>
        Open to paid Summer 2027 internships in SDE, backend and full-stack roles. Browse{' '}
        <TransitionLink className="prose-link" href="/projects/">
          projects
        </TransitionLink>
        ,{' '}
        <TransitionLink className="prose-link" href="/timeline/">
          timeline
        </TransitionLink>
        , or reach me through{' '}
        <TransitionLink className="prose-link" href="/contact/">
          contact
        </TransitionLink>
        ,{' '}
        <TransitionLink className="prose-link" href="/guestbook/">
          guestbook
        </TransitionLink>
        ,{' '}
        <a
          className="prose-link"
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        , or{' '}
        <a className="prose-link" href={`mailto:${site.email}`}>
          email
        </a>
        .
      </p>
    </>
  );
}
