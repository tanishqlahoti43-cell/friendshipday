'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(payload.error ?? 'Unable to log in.');
      return;
    }

    if (payload.requiresPasswordChange) {
      router.push('/change-password');
      return;
    }

    router.push(payload.user.role === 'admin' ? '/admin' : '/dashboard');
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Friendship Day</p>
        <h1 className="text-3xl font-semibold text-slate-800">Welcome back</h1>
        <p className="text-sm text-slate-600">Sign in with the username you were given and your temporary password.</p>
      </div>

      <label className="block text-sm font-medium text-slate-700">
        Username
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-pink-100 bg-white/80 px-4 py-3 outline-none ring-0 transition focus:border-pink-400"
          placeholder="username@1"
          required
        />
      </label>

      <label className="block text-sm font-medium text-slate-700">
        Password
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          type="password"
          className="mt-2 w-full rounded-2xl border border-pink-100 bg-white/80 px-4 py-3 outline-none ring-0 transition focus:border-pink-400"
          placeholder="user123"
          required
        />
      </label>

      {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 px-4 py-3 font-semibold text-white shadow-lg shadow-pink-200 transition hover:scale-[1.01]"
      >
        {loading ? 'Signing in…' : 'Sign in'}
      </button>

      <p className="text-center text-sm text-slate-500">
        New to the event? Ask the admin to create your account.{' '}
        <Link href="/" className="font-semibold text-pink-600">
          Return home
        </Link>
      </p>
    </form>
  );
}
