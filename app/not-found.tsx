import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1>Not Found</h1>
      <p>
        This page does not exist. Try{' '}
        <Link className="prose-link" href="/projects/" prefetch={false}>projects</Link>,{' '}
        <Link className="prose-link" href="/timeline/" prefetch={false}>timeline</Link> or{' '}
        <Link className="prose-link" href="/contact/" prefetch={false}>contact</Link>.
      </p>
    </>
  );
}
