import Link from 'next/link';

export default function SiteLogo() {
  return (
    <Link href="/" prefetch={false} className="site-logo" aria-label="Home" draggable={false}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.25 18.25L8.25 5.75L12 15.25L15.75 5.75L20.75 18.25" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.65 13.75H9.95" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="12" cy="18.25" r="0.85" fill="currentColor" />
      </svg>
    </Link>
  );
}
