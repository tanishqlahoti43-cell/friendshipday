"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { AppUser } from "@/lib/types";
import CountdownTimer from "./countdown-timer";

interface MembersShellProps {
  users: AppUser[];
  revealMode: boolean;
}

/* Deterministic colour from a name */
function nameToColor(name: string): [string, string] {
  const palettes: [string, string][] = [
    ["#4f46e5", "#7c3aed"],
    ["#7c3aed", "#9333ea"],
    ["#4338ca", "#6366f1"],
    ["#6d28d9", "#8b5cf6"],
    ["#3730a3", "#6366f1"],
    ["#5b21b6", "#7c3aed"],
    ["#4c1d95", "#8b5cf6"],
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xffffffff;
  return palettes[Math.abs(hash) % palettes.length];
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/* Individual animated card */
function MemberCard({
  user,
  index,
  revealMode,
}: {
  user: AppUser;
  index: number;
  revealMode: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);
  const [from, to] = nameToColor(user.displayName);
  const href = revealMode ? `/results/${user.id}` : `/confess/${user.id}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      href={href}
      id={`member-card-${user.id}`}
      className="member-card group relative block overflow-hidden rounded-2xl p-6 no-underline"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
        transition: `opacity 0.45s ease ${index * 0.04}s, transform 0.45s cubic-bezier(0.34,1.56,0.64,1) ${index * 0.04}s`,
      }}
    >
      {/* Top-right glow */}
      <div
        className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle, ${from}55, transparent 70%)`, filter: "blur(12px)" }}
      />

      {/* Avatar */}
      <div
        className="relative mb-4 mx-auto h-16 w-16 rounded-2xl flex items-center justify-center text-xl font-black text-white shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${from}, ${to})`,
          boxShadow: `0 8px 24px ${from}55`,
        }}
      >
        {getInitials(user.displayName)}
        {/* Shine */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Name */}
      <p
        className="text-center text-sm font-semibold leading-tight text-indigo-100 group-hover:text-white transition-colors duration-200"
        style={{ textShadow: "0 1px 8px rgba(99,102,241,0.3)" }}
      >
        {user.displayName}
      </p>

      {/* CTA label */}
      <div className="mt-3 flex items-center justify-center gap-1">
        <span
          className="text-xs font-semibold uppercase tracking-widest transition-colors duration-200"
          style={{ color: "rgba(139,92,246,0.7)" }}
        >
          {revealMode ? "View Confessions" : "Confess Anonymously"}
        </span>
        <span
          className="text-xs transition-transform duration-200 group-hover:translate-x-1"
          style={{ color: "rgba(139,92,246,0.7)" }}
        >
          →
        </span>
      </div>

      {/* Bottom glow border */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          width: "80%",
          background: `linear-gradient(90deg, transparent, ${from}, transparent)`,
        }}
      />
    </Link>
  );
}

/* Skeleton card */
function SkeletonCard() {
  return (
    <div className="rounded-2xl p-6" style={{ background: "rgba(10,7,30,0.5)", border: "1px solid rgba(99,102,241,0.12)" }}>
      <div className="skeleton mx-auto mb-4 h-16 w-16 rounded-2xl" />
      <div className="skeleton mx-auto h-3 w-24 rounded-full" />
      <div className="skeleton mx-auto mt-2 h-2 w-16 rounded-full" />
    </div>
  );
}

export default function MembersShell({ users, revealMode }: MembersShellProps) {
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const filtered = users.filter((u) =>
    u.displayName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Live Countdown Banner */}
      <CountdownTimer className="mb-4" />

      {/* Header */}
      <div
        className="animate-fade-in-up"
        style={{ opacity: 0, animationFillMode: "forwards" }}
      >
        {/* Back to landing */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest transition-colors duration-200 mb-6"
          style={{ color: "rgba(139,92,246,0.6)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(139,92,246,1)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(139,92,246,0.6)")}
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to Home
        </Link>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] mb-2" style={{ color: "rgba(139,92,246,0.8)" }}>
            {revealMode ? "Reveal Mode" : "Anonymous Confessions"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {revealMode ? "Explore Revealed Confessions" : "Choose Someone to Confess To"}
          </h1>
          <p className="mt-2 text-sm font-light" style={{ color: "rgba(196,181,253,0.65)" }}>
            {revealMode
              ? "Select any person to view all anonymous confessions written for them."
              : "Pick a friend and send them an anonymous heartfelt message. Your identity remains completely hidden."}
          </p>

          {/* Stats */}
          <div className="mt-5 flex flex-wrap gap-4">
            <div
              className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              style={{
                background: "rgba(99,102,241,0.12)",
                border: "1px solid rgba(99,102,241,0.2)",
                color: "rgba(165,180,252,0.9)",
              }}
            >
              <span style={{ color: "#818cf8" }}>✦</span>
              {users.length} members
            </div>
            <div
              className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              style={{
                background: "rgba(124,58,237,0.12)",
                border: "1px solid rgba(124,58,237,0.2)",
                color: "rgba(196,181,253,0.9)",
              }}
            >
              <span style={{ color: "#a78bfa" }}>🔒</span>
              100% anonymous
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div
        className="animate-fade-in-up"
        style={{ animationDelay: "0.15s", opacity: 0, animationFillMode: "forwards" }}
      >
        <div className="relative max-w-md">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4"
            style={{ color: "rgba(99,102,241,0.5)" }}
            fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            id="member-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search members…"
            className="search-cosmic w-full rounded-full py-3 pl-11 pr-5 text-sm font-medium text-indigo-100 placeholder-indigo-400/40"
          />
        </div>
      </div>

      {/* Grid */}
      {!mounted ? (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {filtered.map((user, i) => (
            <MemberCard key={user.id} user={user} index={i} revealMode={revealMode} />
          ))}
        </div>
      ) : (
        <div
          className="glass-panel rounded-3xl py-16 text-center animate-fade-in"
          style={{ opacity: 0, animationFillMode: "forwards" }}
        >
          <p className="text-3xl mb-3">🔭</p>
          <p className="text-sm font-semibold" style={{ color: "rgba(165,180,252,0.7)" }}>
            No members match &ldquo;{query}&rdquo;
          </p>
        </div>
      )}

      {/* Footer note */}
      <p className="text-center text-xs" style={{ color: "rgba(99,102,241,0.4)" }}>
        All confessions are stored anonymously. No login or account required.
      </p>
    </div>
  );
}
