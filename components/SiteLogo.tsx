import TransitionLink from '@/components/TransitionLink';

export default function SiteLogo() {
  return (
    <TransitionLink
      href="/"
      className="site-logo"
      aria-label="Aditya More — home"
      draggable={false}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Minimal architectural AM monogram */}
        <path
          d="M3.25 18.25L8.25 5.75L12 15.25L15.75 5.75L20.75 18.25"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.65 13.75H9.95"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="18.25" r="0.85" fill="currentColor" />
      </svg>
    </TransitionLink>
  );
}
