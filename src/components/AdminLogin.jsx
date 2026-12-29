'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { send } from '../lib/send';

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      await send('/api/admin/login', 'POST', { password: new FormData(e.currentTarget).get('password') });
      router.refresh();
    } catch (problem) {
      setError(problem.message);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 max-w-sm space-y-4">
      <label className="block"><span className="label">Password</span><input type="password" name="password" className="box" autoComplete="current-password" required /></label>
      <button className="button">Log in</button>
      <p role="alert" className="font-semibold text-brick">{error}</p>
    </form>
  );
}
