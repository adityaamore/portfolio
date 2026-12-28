import type { Metadata } from 'next';
import Guestbook from '@/components/Guestbook';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Guestbook',
  description: 'Leave a short note in my guestbook.',
  path: '/guestbook/',
});

export default function GuestbookPage() {
  return (
    <>
      <h1>Guestbook</h1>
      <Guestbook />
    </>
  );
}
