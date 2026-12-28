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
        <TransitionLink className="prose-link" href="/timeline/">
          timeline
        </TransitionLink>
        ,{' '}
        <TransitionLink className="prose-link" href="/contact/">
          contact
        </TransitionLink>{' '}
        or{' '}
        <TransitionLink className="prose-link" href="/guestbook/">
          guestbook
        </TransitionLink>
        .
      </p>
    </>
  );
}
