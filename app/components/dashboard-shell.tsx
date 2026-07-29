'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { AppUser } from '@/lib/types';

interface DashboardShellProps {
  currentUser: AppUser;
  users: AppUser[];
  revealReached: boolean;
}

export default function DashboardShell({ currentUser, users, revealReached }: DashboardShellProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Dashboard</p>
            <h1 className="text-3xl font-semibold text-slate-800">Choose someone to write to</h1>
            <p className="mt-2 text-sm text-slate-600">Each available card opens a private confession page. Once you write one, that card disappears.</p>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-pink-100 bg-pink-50 px-4 py-2 text-sm text-pink-700">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-pink-500" />
            Signed in as {currentUser.displayName}
          </div>
        </div>
      </div>

      {revealReached ? (
        <div className="grid gap-4 sm:grid-cols-1 xl:grid-cols-1">
          <Link href={`/results/${currentUser.id}`} className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.25)] backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_22px_80px_-20px_rgba(236,72,153,0.35)]">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-100/80 via-white/50 to-rose-100/60" />
            <div className="relative flex aspect-square items-center justify-center rounded-[1.5rem] border border-pink-100/70 bg-white/70 text-center">
              <span className="text-xl font-semibold text-slate-700">My confessions</span>
            </div>
            <div className="relative mt-4 flex items-center justify-between text-sm text-slate-600">
              <span>View confessions written about you</span>
              <span className="transition group-hover:translate-x-1">→</span>
            </div>
          </Link>
        </div>
      ) : users.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {users.map((user) => (
            <Link key={user.id} href={`/confess/${user.id}`} className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.25)] backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_22px_80px_-20px_rgba(236,72,153,0.35)]">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-100/80 via-white/50 to-rose-100/60" />
              <div className="relative flex aspect-square items-center justify-center rounded-[1.5rem] border border-pink-100/70 bg-white/70 text-center">
                <span className="text-xl font-semibold text-slate-700">{user.displayName}</span>
              </div>
              <div className="relative mt-4 flex items-center justify-between text-sm text-slate-600">
                <span>Open confession</span>
                <span className="transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 text-sm text-slate-600 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.25)]">
          You have finished your available confessions. Results will be displayed anonymously on 2 August 2026 at 00:00:00.
        </div>
      )}

      {mounted ? (
        <div className="rounded-[2rem] border border-white/60 bg-white/70 p-4 text-sm text-slate-600 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.25)]">
          {revealReached ? 'You can now view the anonymous confessions written about you.' : 'Confessions stay anonymous and will be revealed only after 2 August 2026 at 00:00:00.'}
        </div>
      ) : null}
    </div>
  );
}
