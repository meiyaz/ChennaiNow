'use client';

import { useState } from 'react';
import { send } from '../lib/send';

export default function ContactForm() {
  const [state, setState] = useState({});

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true });
    try {
      await send('/api/contact', 'POST', Object.fromEntries(new FormData(form)));
      form.reset();
      setState({ done: 'Sent. Thank you, we will reply by email.' });
    } catch (error) {
      setState({ error: error.message });
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block"><span className="label">Name</span><input name="name" className="box" maxLength={100} autoComplete="name" required /></label>
      <label className="block"><span className="label">Email</span><input name="email" type="email" className="box" maxLength={190} autoComplete="email" required /></label>
      <label className="block"><span className="label">Message</span><textarea name="message" className="box" rows={6} minLength={10} maxLength={2000} required /></label>
      <label className="hidden" aria-hidden="true">Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="button" disabled={state.busy}>{state.busy ? 'Sending...' : 'Send message'}</button>
      <p role="status" className={`font-semibold ${state.error ? 'text-brick' : 'text-leaf'}`}>{state.error || state.done}</p>
    </form>
  );
}
