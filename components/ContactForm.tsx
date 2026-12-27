'use client';

import { useState, type FormEvent } from 'react';
import { site } from '@/lib/content';

export default function ContactForm() {
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('Opens the email client with a pre-filled draft.');
  const [copied, setCopied] = useState(false);

  function buildBody() {
    const lines = [message.trim()];
    const meta: string[] = [];
    if (name.trim()) meta.push(`Name: ${name.trim()}`);
    if (email.trim()) meta.push(`Reply-to: ${email.trim()}`);
    if (meta.length > 0) {
      lines.push('', '—', ...meta);
    }
    return lines.join('\n');
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim()) {
      setStatus('Write a short message first.');
      return;
    }

    const subject = name.trim()
      ? `Portfolio inquiry from ${name.trim()}`
      : 'Portfolio inquiry — Summer 2027 Internship';
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody())}`;
    setStatus('Opening the email client…');
    window.location.href = mailto;
  }

  async function handleCopy() {
    if (!message.trim()) {
      setStatus('Write a short message first.');
      return;
    }

    try {
      await navigator.clipboard.writeText(buildBody());
      setCopied(true);
      setStatus('Draft copied to clipboard.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatus(`Copy failed — email ${site.email} directly.`);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="contact-message">
        Message
      </label>
      <textarea
        id="contact-message"
        name="message"
        required
        maxLength={1000}
        rows={3}
        placeholder="Leave a message…"
        className="contact-textarea"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (status !== 'Opens the email client with a pre-filled draft.') {
            setStatus('Opens the email client with a pre-filled draft.');
          }
        }}
      />

      <div className="contact-row">
        <label className="sr-only" htmlFor="contact-name">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          maxLength={80}
          autoComplete="name"
          placeholder="Name (optional)"
          className="contact-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label className="sr-only" htmlFor="contact-email">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          maxLength={254}
          autoComplete="email"
          placeholder="Email (optional)"
          className="contact-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="contact-footer">
        <p aria-live="polite" className="contact-status">
          {status}
        </p>
        <div className="contact-actions">
          <button
            type="button"
            className="contact-button"
            onClick={handleCopy}
            disabled={!message.trim()}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button type="submit" className="contact-button">
            Send
          </button>
        </div>
      </div>
    </form>
  );
}
