import type { Metadata } from 'next';
import HeadingAnchor from '@/components/HeadingAnchor';
import StackList from '@/components/StackList';
import { about, skillGroups } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: 'About me: second-year B.Tech Computer Engineering student at Amrutvahini College of Engineering (Autonomous), Sangamner.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>{about.lede}</p>
      {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
      <HeadingAnchor id="at-a-glance">At a glance</HeadingAnchor>
      <ul>
        {about.facts.map((f) => <li key={f.label}><strong>{f.label}:</strong> {f.value}</li>)}
      </ul>
      <HeadingAnchor id="skills">Skills &amp; interests</HeadingAnchor>
      {skillGroups.map((g) => (
        <div key={g.label}>
          <h3>{g.label}</h3>
          <p><StackList items={g.items} /></p>
        </div>
      ))}
    </>
  );
}
