import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Contact Aditya More about paid Summer 2027 internships in SDE, backend and full-stack roles.',
  path: '/contact/',
});

const contactLinks = [
  {
    value: site.email,
    label: 'email',
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    value: 'linkedin.com/in/adityamore23',
    label: 'linkedin',
    href: site.linkedin,
    external: true,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>

      <p>{site.availability}</p>

      <ContactForm />

      <ul className="contact-list">
        {contactLinks.map((item) => (
          <li key={item.href}>
            <p className="contact-list-value">
              <a
                className="prose-link"
                href={item.href}
                {...(item.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {item.value}
              </a>
            </p>
            <p className="contact-list-meta">{item.label}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
