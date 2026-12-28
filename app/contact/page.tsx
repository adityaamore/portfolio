import type { Metadata } from 'next';
import { site } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Reach me about paid Summer 2027 internships in SDE, backend and full-stack roles.',
  path: '/contact/',
});

const links = [
  { value: site.email, label: 'email', href: `mailto:${site.email}`, external: false },
  { value: 'linkedin.com/in/adityamore23', label: 'linkedin', href: site.linkedin, external: true },
] as const;

export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>
      <p>{site.availability}</p>
      <ul className="plain-list contact-list">
        {links.map((item) => (
          <li key={item.href}>
            <p className="item-value">
              <a className="prose-link" href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {item.value}
              </a>
            </p>
            <p className="item-meta">{item.label}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
