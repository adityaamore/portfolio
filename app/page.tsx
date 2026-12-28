import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { plates, site } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({ description: site.description, path: '/' });

export default function Home() {
  const [dashboard] = plates;

  return (
    <>
      <h1>Aditya More</h1>
      <p>
        Second-year Computer Engineering (CSE) student at Amrutvahini College of Engineering (Autonomous) in Sangamner, Maharashtra (class of 2029). I spend most of my time on backend work, full-stack web apps, DSA and applied AI tools.
      </p>
      <p>
        I work with Java, TypeScript, JavaScript, SQL, React, Vite and Tailwind CSS. Right now I am learning Spring Boot alongside AI-assisted coding workflows and cybersecurity basics.
      </p>
      <p>
        Open to paid Summer 2027 internships in SDE, backend and full-stack roles. Browse{' '}
        <Link className="prose-link" href="/projects/" prefetch={false}>projects</Link>,{' '}
        <Link className="prose-link" href="/timeline/" prefetch={false}>timeline</Link>, or reach me through{' '}
        <Link className="prose-link" href="/contact/" prefetch={false}>contact</Link>,{' '}
        <Link className="prose-link" href="/guestbook/" prefetch={false}>guestbook</Link>,{' '}
        <a className="prose-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>, or{' '}
        <a className="prose-link" href={`mailto:${site.email}`}>email</a>.
      </p>

      <hr className="rule-short" />
      <p>
        <strong>YatraSetu</strong>, a <strong>HackCelestial 3.0 Finalist</strong> built with Team CodeHunters, shows how one travel delay affects connected bookings and compares ways to recover.{' '}
        <a className="prose-link" href={site.demo} target="_blank" rel="noopener noreferrer">Live demo</a> or{' '}
        <Link className="prose-link" href="/projects/yatrasetu/" prefetch={false}>case study</Link>.
      </p>
      <div className="sidenote-block">
        <div className="sidenote-content">
          <Link className="framed-inner home-plate" href="/projects/yatrasetu/" prefetch={false}>
            <Image src={dashboard.src} alt={dashboard.alt} width={dashboard.width} height={dashboard.height} />
          </Link>
        </div>
      </div>
    </>
  );
}
