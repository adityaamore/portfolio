'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';

type GuestbookEntry = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

const STORAGE_KEY = 'aditya_guestbook_entries';
const CHANGE_EVENT = 'aditya-guestbook-change';
const EMPTY_ENTRIES: GuestbookEntry[] = [];

let cachedRaw: string | null = null;
let cachedParsed: GuestbookEntry[] = EMPTY_ENTRIES;

function readEntries(): GuestbookEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ENTRIES;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedParsed = Array.isArray(parsed)
      ? parsed.filter(
          (item): item is GuestbookEntry =>
            typeof item === 'object' &&
            item !== null &&
            typeof (item as GuestbookEntry).id === 'string' &&
            typeof (item as GuestbookEntry).message === 'string' &&
            typeof (item as GuestbookEntry).createdAt === 'string',
        )
      : EMPTY_ENTRIES;
    return cachedParsed;
  } catch {
    return EMPTY_ENTRIES;
  }
}

function subscribeEntries(onChange: () => void) {
  function onStorage(e: StorageEvent) {
    if (e.key === null || e.key === STORAGE_KEY) onChange();
  }
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getServerEntries(): GuestbookEntry[] {
  return EMPTY_ENTRIES;
}

function writeEntries(next: GuestbookEntry[]) {
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export default function Guestbook() {
  const entries = useSyncExternalStore(
    subscribeEntries,
    readEntries,
    getServerEntries,
  );
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('Saved locally in this browser.');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (website.trim()) return;

    const cleanMessage = message.trim();
    if (!cleanMessage) {
      setStatus('Write a short message first.');
      return;
    }

    const entry: GuestbookEntry = {
      id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      name: name.trim(),
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };

    writeEntries([entry, ...entries]);
    setMessage('');
    setName('');
    setEmail('');
    setStatus('Thanks for leaving a note.');
  }

  function handleRemove(id: string) {
    writeEntries(entries.filter((item) => item.id !== id));
    setStatus('Note removed.');
  }

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="guestbook-message">
          Message
        </label>
        <textarea
          id="guestbook-message"
          name="message"
          required
          maxLength={500}
          rows={3}
          placeholder="Leave a message…"
          className="contact-textarea"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status !== 'Saved locally in this browser.') {
              setStatus('Saved locally in this browser.');
            }
          }}
        />

        <div className="contact-row">
          <label className="sr-only" htmlFor="guestbook-name">
            Name
          </label>
          <input
            id="guestbook-name"
            name="name"
            maxLength={60}
            autoComplete="name"
            placeholder="Name (optional)"
            className="contact-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label className="sr-only" htmlFor="guestbook-email">
            Email
          </label>
          <input
            id="guestbook-email"
            name="email"
            type="email"
            maxLength={254}
            autoComplete="email"
            placeholder="Email (optional, private)"
            className="contact-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <input
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />

        <div className="contact-footer">
          <p aria-live="polite" className="contact-status">
            {status}
          </p>
          <div className="contact-actions">
            <button
              type="submit"
              className="contact-button"
              disabled={!message.trim()}
            >
              Send
            </button>
          </div>
        </div>
      </form>

      {entries.length === 0 ? (
        <p className="guestbook-empty">No notes yet. Leave the first message.</p>
      ) : (
        <ul className="guestbook-list">
          {entries.map((entry) => (
            <li key={entry.id} className="guestbook-item">
              <p className="guestbook-message">{entry.message}</p>
              <p className="guestbook-meta">
                {entry.name ? <span>{entry.name}, </span> : null}
                <time dateTime={entry.createdAt} className="guestbook-date">
                  {formatDate(entry.createdAt)}
                </time>
                <button
                  type="button"
                  className="guestbook-remove"
                  onClick={() => handleRemove(entry.id)}
                  aria-label="Remove note"
                >
                  remove
                </button>
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
