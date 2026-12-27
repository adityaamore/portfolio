import TransitionLink from '@/components/TransitionLink';

export default function NotFound() {
  return (
    <>
      <h1>Not Found</h1>

      <p>
        This page does not exist. Try{' '}
        <TransitionLink className="prose-link" href="/projects/">
          projects
        </TransitionLink>
        ,{' '}
        <TransitionLink className="prose-link" href="/credentials/">
          credentials
        </TransitionLink>{' '}
        or{' '}
        <TransitionLink className="prose-link" href="/contact/">
          contact
        </TransitionLink>
        .
      </p>
    </>
  );
}
