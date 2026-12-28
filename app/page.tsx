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
        Computer Engineering (CSE) student, class of 2029, at Amrutvahini College of
        Engineering (Autonomous) in Sangamner, Maharashtra. Currently in the second year,
        focused on backend, full-stack engineering, DSA and applied AI tooling.
      </p>

      <p>
        The toolkit includes Java, TypeScript, JavaScript, SQL, React, Vite and Tailwind
        CSS, with Spring Boot as a current learning focus alongside AI-assisted development
        and cybersecurity fundamentals.
      </p>

      <p>
        Open to paid Summer 2027 internships in SDE, backend and full-stack roles. See{' '}
        <TransitionLink className="prose-link" href="/projects/">
          projects
        </TransitionLink>
        ,{' '}
        <TransitionLink className="prose-link" href="/timeline/">
          timeline
        </TransitionLink>
        , or reach out via{' '}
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
