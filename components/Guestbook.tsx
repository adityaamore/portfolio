'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';

type Entry = { id: string; name: string; message: string; createdAt: string };

const KEY = 'aditya_guestbook_entries';
const EVT = 'guestbook-change';
const EMPTY: Entry[] = [];
let lastRaw: string | null = null;
let lastParsed: Entry[] = EMPTY;

function readEntries(): Entry[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === lastRaw) return lastParsed;
    lastRaw = raw;
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    lastParsed = Array.isArray(parsed)
      ? parsed.filter((x): x is Entry => x && typeof x.id === 'string' && typeof x.message === 'string' && typeof x.createdAt === 'string')
      : EMPTY;
    return lastParsed;
  } catch {
    return EMPTY;
  }
}

function saveEntries(next: Entry[]) {
  try {
    const raw = JSON.stringify(next);
    lastRaw = raw;
    lastParsed = next;
    window.localStorage.setItem(KEY, raw);
    window.dispatchEvent(new Event(EVT));
  } catch {
    // ignore quota/private-mode errors
  }
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => { if (e.key === null || e.key === KEY) cb(); };
  window.addEventListener('storage', onStorage);
  window.addEventListener(EVT, cb);
  return () => { window.removeEventListener('storage', onStorage); window.removeEventListener(EVT, cb); };
}

const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
};

export default function Guestbook() {
  const entries = useSyncExternalStore(subscribe, readEntries, () => EMPTY);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('Saved locally in this browser.');

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = message.trim();
    if (!text) return setStatus('Write a short note first.');
    saveEntries([{ id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`, name: name.trim(), message: text, createdAt: new Date().toISOString() }, ...entries]);
    setMessage('');
    setName('');
    setEmail('');
    setStatus('Thanks for leaving a note.');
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
          onChange={(e) => { setMessage(e.target.value); setStatus('Saved locally in this browser.'); }}
        />
        <div className="gb-row">
          <label className="sr-only" htmlFor="gb-name">Name</label>
          <input id="gb-name" maxLength={60} autoComplete="name" placeholder="Name (optional)" className="gb-input" value={name} onChange={(e) => setName(e.target.value)} />
          <label className="sr-only" htmlFor="gb-email">Email</label>
          <input id="gb-email" type="email" maxLength={254} autoComplete="email" placeholder="Email (optional, private)" className="gb-input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="gb-footer">
          <p aria-live="polite" className="gb-status">{status}</p>
          <button type="submit" className="gb-btn" disabled={!message.trim()}>Send</button>
        </div>
      </form>

      {entries.length === 0 ? (
        <p className="item-meta">No notes yet.</p>
      ) : (
        <ul className="plain-list">
          {entries.map((entry) => (
            <li key={entry.id} className="gb-item">
              <p className="item-value">{entry.message}</p>
              <p className="item-meta">
                {entry.name ? `${entry.name}, ` : ''}
                <time dateTime={entry.createdAt} className="item-date">{fmtDate(entry.createdAt)}</time>
                <button type="button" className="gb-remove" onClick={() => { saveEntries(entries.filter((x) => x.id !== entry.id)); setStatus('Note removed.'); }}>remove</button>
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
