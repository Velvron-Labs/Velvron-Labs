'use client';

import { useState } from 'react';
import { site } from '@/data/site';
import { send } from '@/lib/stage';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return;
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `Website: message from ${data.name}`, _template: 'table' }),
      });
      const result = await res.json();
      if (!res.ok || String(result.success) !== 'true') throw new Error('rejected');
      form.reset();
      setStatus('sent');
      send('spin');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label className="form-wide">
        What are you making?
        <textarea name="message" rows={5} required maxLength={4000} />
      </label>
      <input name="_honey" className="form-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send message'}
      </button>
      <p className="form-status" role="status">
        {status === 'sent' && 'Sent. We will reply by email.'}
        {status === 'failed' && (
          <>That did not send. Your message is still here, so try again, or email <a href={`mailto:${site.email}`}>{site.email}</a>.</>
        )}
      </p>
    </form>
  );
}
