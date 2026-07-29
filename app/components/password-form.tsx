'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

export default function PasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    if (password !== confirm) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    const response = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(payload.error ?? 'Unable to update password.');
      return;
    }

    router.push(payload.user.role === 'admin' ? '/admin' : '/dashboard');
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Security</p>
        <h1 className="text-3xl font-semibold text-slate-800">Set a new password</h1>
        <p className="text-sm text-slate-600">For your first sign-in, choose a stronger password before continuing.</p>
      </div>

      <label className="block text-sm font-medium text-slate-700">
        New password
        <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" className="mt-2 w-full rounded-2xl border border-pink-100 bg-white/80 px-4 py-3" required />
      </label>

      <label className="block text-sm font-medium text-slate-700">
        Confirm password
        <input value={confirm} onChange={(event) => setConfirm(event.target.value)} type="password" className="mt-2 w-full rounded-2xl border border-pink-100 bg-white/80 px-4 py-3" required />
      </label>

      {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</p> : null}

      <button type="submit" disabled={loading} className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 px-4 py-3 font-semibold text-white">
        {loading ? 'Updating…' : 'Continue'}
      </button>
    </form>
  );
}
