import type { Metadata } from 'next';
import HeadingAnchor from '@/components/HeadingAnchor';
import { about, skillGroups } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'About Aditya More: second-year B.Tech Computer Engineering student at Amrutvahini College of Engineering (Autonomous), Sangamner.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <>
      <h1>About</h1>

      <p>{about.lede}</p>

      {about.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <HeadingAnchor id="at-a-glance">At a glance</HeadingAnchor>

      <ul>
        {about.facts.map((fact) => (
          <li key={fact.label}>
            <strong>{fact.label}:</strong> {fact.value}
          </li>
        ))}
      </ul>

      <HeadingAnchor id="skills">Skills &amp; interests</HeadingAnchor>

      {skillGroups.map((group) => (
        <div key={group.index}>
          <h3>{group.label}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
