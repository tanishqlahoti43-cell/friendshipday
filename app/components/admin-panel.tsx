'use client';

import { FormEvent, useState } from 'react';
import type { AppUser } from '@/lib/types';

interface AdminPanelProps {
  users: AppUser[];
  progress: Array<{ username: string; displayName: string; submitted: boolean }>;
  revealMode: boolean;
}

export default function AdminPanel({ users, progress, revealMode }: AdminPanelProps) {
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [reveal, setReveal] = useState(revealMode);

  async function createUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const response = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, displayName }),
    });

    const payload = await response.json();
    setLoading(false);
    setMessage(payload.error ? payload.error : `Created ${payload.user.username}.`);
    setUsername('');
    setDisplayName('');
  }

  async function toggleReveal() {
    const next = !reveal;
    setReveal(next);
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ revealMode: next }),
    });
    setMessage(next ? 'Reveal mode enabled.' : 'Reveal mode disabled.');
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Admin</p>
              <h1 className="text-3xl font-semibold text-slate-800">Control panel</h1>
            </div>
            <button onClick={toggleReveal} className="rounded-full bg-pink-600 px-4 py-2 text-sm font-semibold text-white">
              {reveal ? 'Disable reveal' : 'Enable reveal'}
            </button>
          </div>

          <form onSubmit={createUser} className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Username
              <input value={username} onChange={(event) => setUsername(event.target.value)} className="mt-2 w-full rounded-2xl border border-pink-100 bg-white/80 px-4 py-3" placeholder="Name@1" required />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Display name
              <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} className="mt-2 w-full rounded-2xl border border-pink-100 bg-white/80 px-4 py-3" placeholder="Anushka" required />
            </label>
            <button type="submit" disabled={loading} className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 px-4 py-3 font-semibold text-white">
              {loading ? 'Creating…' : 'Create user'}
            </button>
          </form>

          {message ? <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">{message}</p> : null}
        </div>

        <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-slate-800">Existing users</h2>
          <div className="mt-4 space-y-2">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between rounded-2xl border border-pink-100 bg-pink-50/70 px-4 py-3 text-sm text-slate-700">
                <span>{user.displayName} ({user.username})</span>
                <span>{user.role === 'admin' ? 'Admin' : 'User'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
        <h2 className="text-xl font-semibold text-slate-800">Submission progress</h2>
        <p className="mt-2 text-sm text-slate-600">Only submission status is shown. Confession authors stay anonymous.</p>
        <div className="mt-4 space-y-2">
          {progress.map((entry) => (
            <div key={entry.username} className="flex items-center justify-between rounded-2xl border border-pink-100 bg-white/70 px-4 py-3 text-sm text-slate-700">
              <span>{entry.displayName}</span>
              <span className={entry.submitted ? 'font-semibold text-emerald-600' : 'text-slate-500'}>{entry.submitted ? 'Submitted' : 'Pending'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
