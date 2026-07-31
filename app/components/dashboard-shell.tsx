'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { AppUser } from '@/lib/types';

interface DashboardShellProps {
  users: AppUser[];
  revealReached: boolean;
}

export default function DashboardShell({ users, revealReached }: DashboardShellProps) {
  const [mounted, setMounted] = useState(false);
  const [submittedIds, setSubmittedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    let devId = localStorage.getItem('friendship-day-device-id');
    if (!devId) {
      devId = 'dev-' + Math.random().toString(36).substring(2, 10) + '-' + Date.now();
      localStorage.setItem('friendship-day-device-id', devId);
    }

    fetch(`/api/confessions?deviceId=${devId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.submittedTargetIds)) {
          setSubmittedIds(data.submittedTargetIds);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const unsubmittedUsers = users.filter((u) => !submittedIds.includes(u.id));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[2.5rem] border border-purple-500/20 bg-slate-900/60 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_80px_-24px_rgba(168,85,247,0.3)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Link href="/" className="text-xs font-semibold uppercase tracking-[0.3em] text-pink-400 hover:text-pink-300 transition">
                ← Home
              </Link>
              <span className="text-slate-600">•</span>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-purple-400">Confession Tabs</p>
            </div>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {revealReached ? 'The confessions are revealed' : 'Choose someone to write to'}
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              {revealReached
                ? 'Select any person’s tab below to open and view all anonymous confessions written for them.'
                : 'Select any tab to write your anonymous confession. Once saved, that tab will close for your device/IP.'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      {revealReached ? (
        /* Reveal Mode: Show ALL person tabs with link to /results/[userId] */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {users.map((user) => (
            <Link
              key={user.id}
              href={`/results/${user.id}`}
              className="group relative overflow-hidden rounded-[2rem] border border-purple-500/20 bg-slate-900/50 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-pink-500/40 hover:shadow-[0_20px_60px_-15px_rgba(236,72,153,0.35)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-indigo-500/10" />
              <div className="relative flex aspect-[4/3] items-center justify-center rounded-[1.5rem] border border-purple-300/20 bg-purple-950/40 text-center p-4">
                <span className="text-xl font-bold text-white group-hover:text-pink-300 transition">
                  {user.displayName}
                </span>
              </div>
              <div className="relative mt-4 flex items-center justify-between text-xs font-semibold tracking-wider text-pink-400 uppercase">
                <span>View Confessions</span>
                <span className="transition group-hover:translate-x-1.5">→</span>
              </div>
            </Link>
          ))}
        </div>
      ) : loading ? (
        /* Loading skeleton */
        <div className="rounded-[2rem] border border-purple-500/20 bg-slate-900/40 p-8 text-center text-slate-400">
          Loading confession tabs…
        </div>
      ) : unsubmittedUsers.length > 0 ? (
        /* Pre-reveal Mode: Show tabs for persons not yet confessed to */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {unsubmittedUsers.map((user) => (
            <Link
              key={user.id}
              href={`/confess/${user.id}`}
              className="group relative overflow-hidden rounded-[2rem] border border-purple-500/20 bg-slate-900/50 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.35)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-indigo-500/10" />
              <div className="relative flex aspect-[4/3] items-center justify-center rounded-[1.5rem] border border-purple-300/20 bg-slate-950/60 text-center p-4">
                <span className="text-xl font-bold text-white group-hover:text-purple-300 transition">
                  {user.displayName}
                </span>
              </div>
              <div className="relative mt-4 flex items-center justify-between text-xs font-semibold tracking-wider text-purple-300 uppercase">
                <span>Write Confession</span>
                <span className="transition group-hover:translate-x-1.5">→</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Pre-reveal All Completed Note */
        <div className="rounded-[2.5rem] border border-pink-500/30 bg-gradient-to-b from-purple-950/60 to-slate-900/70 p-8 sm:p-12 text-center shadow-[0_20px_80px_-20px_rgba(236,72,153,0.3)] backdrop-blur-2xl">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-pink-500/20 border border-pink-400/30 text-3xl mb-4 shadow-[0_0_20px_rgba(236,72,153,0.4)]">
            ✨
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            You've written confession for everyone!
          </h2>
          <p className="mt-3 text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
            All your confession tabs are complete. Wait for the day of reveal to explore what everyone wrote!
          </p>
        </div>
      )}

      {mounted ? (
        <div className="rounded-2xl border border-purple-500/20 bg-slate-900/40 p-4 text-center text-xs text-slate-400">
          {revealReached
            ? 'All confessions are now public and completely anonymous.'
            : 'Your device & IP automatically track tabs you’ve completed so each tab stays private and single-entry.'}
        </div>
      ) : null}
    </div>
  );
}
