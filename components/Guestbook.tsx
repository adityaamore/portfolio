'use client';

import { useEffect, useState, type FormEvent } from 'react';

type Entry = { id: string; name: string; message: string; createdAt: string };

const API = '/api/guestbook';
const HINT = 'Notes are public.';

const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
};

export default function Guestbook() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(HINT);

  useEffect(() => {
    fetch(API)
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const data = (await res.json()) as { entries: Entry[] };
        setEntries((current) => [...(current ?? []).filter((c) => !data.entries.some((e) => e.id === c.id)), ...data.entries]);
      })
      .catch(() => setLoadFailed(true));
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim()) return setStatus('Write a short note first.');
    setSending(true);
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message, website }),
      });
      const data = (await res.json()) as { entry?: Entry; error?: string };
      if (!res.ok || !data.entry) return setStatus(data.error ?? 'Could not send your note.');
      const { entry } = data;
      setEntries((current) => [entry, ...(current ?? [])]);
      setMessage('');
      setName('');
      setStatus('Thanks for leaving a note.');
    } catch {
      setStatus('Could not send your note.');
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form className="gb-form" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="gb-msg">Message</label>
        <textarea
          id="gb-msg"
          required
          maxLength={500}
          rows={3}
          placeholder="Leave a message..."
          className="gb-textarea"
          value={message}
          onChange={(e) => { setMessage(e.target.value); setStatus(HINT); }}
        />
        <div className="gb-row">
          <label className="sr-only" htmlFor="gb-name">Name</label>
          <input id="gb-name" maxLength={60} autoComplete="name" placeholder="Name (optional)" className="gb-input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <input className="gb-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
        <div className="gb-footer">
          <p aria-live="polite" className="gb-status">{status}</p>
          <button type="submit" className="gb-btn" disabled={sending || !message.trim()}>{sending ? 'Sending' : 'Send'}</button>
        </div>
      </form>

      {!entries?.length ? (
        <p className="item-meta">{entries ? 'No notes yet.' : loadFailed ? 'Notes could not be loaded.' : 'Loading notes...'}</p>
      ) : (
        <ul className="plain-list">
          {entries.map((entry) => (
            <li key={entry.id}>
              <p className="item-value">{entry.message}</p>
              <p className="item-meta">
                {entry.name ? `${entry.name}, ` : ''}
                <time dateTime={entry.createdAt} className="item-date">{fmtDate(entry.createdAt)}</time>
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
