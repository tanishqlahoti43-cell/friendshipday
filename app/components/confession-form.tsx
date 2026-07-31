'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import type { AppUser } from '@/lib/types';

interface ConfessionFormProps {
  target: AppUser;
}

export default function ConfessionForm({ target }: ConfessionFormProps) {
  const router = useRouter();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isUpdate, setIsUpdate] = useState(false);
  const [deviceId, setDeviceId] = useState('');
  const submissionClosed = new Date() >= new Date('2026-08-02T00:00:00');

  useEffect(() => {
    let devId = localStorage.getItem('friendship-day-device-id');
    if (!devId) {
      devId = 'dev-' + Math.random().toString(36).substring(2, 10) + '-' + Date.now();
      localStorage.setItem('friendship-day-device-id', devId);
    }
    setDeviceId(devId);

    fetch(`/api/confessions?targetUserId=${target.id}&deviceId=${devId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.confession?.text) {
          setText(data.confession.text);
          setIsUpdate(true);
        }
      })
      .catch(() => {});
  }, [target.id]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    const response = await fetch('/api/confessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetUserId: target.id, text, deviceId }),
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(payload.error ?? 'Unable to save confession.');
      return;
    }

    router.push('/dashboard');
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Confession</p>
        <h1 className="text-3xl font-semibold text-slate-800">For {target.displayName}</h1>
        <p className="text-sm text-slate-600">Write an anonymous message. Submitting again from your device/IP will update your existing message for {target.displayName}.</p>
      </div>

      {isUpdate ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-800">
          💡 You previously wrote a confession for {target.displayName}. Submitting a new message will update your existing confession.
        </div>
      ) : null}

      {submissionClosed ? (
        <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">The confession window has closed. Results will be shown anonymously on 2 August 2026 at 00:00:00.</div>
      ) : (
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={8}
          className="w-full rounded-[1.5rem] border border-pink-100 bg-white/80 p-4 text-slate-700 outline-none transition focus:border-pink-400"
          placeholder="Write your heartfelt message here..."
          required
        />
      )}

      {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</p> : null}

      <button type="submit" disabled={loading || submissionClosed} className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70">
        {loading ? 'Saving…' : isUpdate ? 'Update Confession' : 'Save Anonymous Confession'}
      </button>
    </form>
  );
}
