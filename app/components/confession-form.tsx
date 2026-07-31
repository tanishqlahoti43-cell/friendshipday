"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import type { AppUser } from "@/lib/types";
import { isRevealUnlocked } from "@/lib/time-utils";
import { markTargetAsSubmitted } from "@/lib/client-store";

interface ConfessionFormProps {
  target: AppUser;
}

const MAX_CHARS = 600;

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default function ConfessionForm({ target }: ConfessionFormProps) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isUpdate, setIsUpdate] = useState(false);
  const [deviceId, setDeviceId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submissionClosed, setSubmissionClosed] = useState(false);
  const chars = text.length;
  const atLimit = chars >= MAX_CHARS;

  useEffect(() => {
    setSubmissionClosed(isRevealUnlocked());

    let devId = localStorage.getItem("friendship-day-device-id");
    if (!devId) {
      devId = "dev-" + Math.random().toString(36).substring(2, 10) + "-" + Date.now();
      localStorage.setItem("friendship-day-device-id", devId);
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
    if (!text.trim() || submissionClosed) return;
    setLoading(true);
    setError("");

    const response = await fetch("/api/confessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetUserId: target.id, text: text.trim(), deviceId }),
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(payload.error ?? "Unable to save confession.");
      return;
    }

    markTargetAsSubmitted(target.id);
    setSubmitted(true);
    setTimeout(() => router.push("/members"), 1800);
  }

  /* Success state */
  if (submitted) {
    return (
      <div
        className="glass-panel rounded-3xl p-10 text-center animate-fade-in-up"
        style={{ opacity: 0, animationFillMode: "forwards" }}
      >
        <div
          className="mx-auto mb-6 h-20 w-20 rounded-full flex items-center justify-center text-4xl"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.3), rgba(67,56,202,0.15))",
            border: "1px solid rgba(99,102,241,0.4)",
            boxShadow: "0 0 40px rgba(99,102,241,0.3)",
          }}
        >
          ✦
        </div>
        <h2 className="text-2xl font-black text-white mb-2">Confession Sent!</h2>
        <p className="text-sm" style={{ color: "rgba(196,181,253,0.7)" }}>
          Your anonymous message for <strong className="text-indigo-300">{target.displayName}</strong> has been saved.
        </p>
        <p className="mt-2 text-xs" style={{ color: "rgba(99,102,241,0.5)" }}>
          Redirecting back to members…
        </p>
      </div>
    );
  }

  return (
    <form
      id="confession-form"
      onSubmit={onSubmit}
      className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 animate-fade-in-up"
      style={{ opacity: 0, animationFillMode: "forwards" }}
    >
      {/* Target member header */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div
          className="flex-shrink-0 h-14 w-14 rounded-2xl flex items-center justify-center text-lg font-black text-white"
          style={{
            background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
          }}
        >
          {getInitials(target.displayName)}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] mb-0.5" style={{ color: "rgba(139,92,246,0.8)" }}>
            Anonymous Confession For
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {target.displayName}
          </h1>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)" }} />

      {/* Update notice */}
      {isUpdate && !submissionClosed && (
        <div
          className="rounded-2xl px-4 py-3 text-sm animate-fade-in"
          style={{
            background: "rgba(79,70,229,0.12)",
            border: "1px solid rgba(99,102,241,0.25)",
            color: "rgba(196,181,253,0.85)",
          }}
        >
          <span className="mr-2">💡</span>
          You&apos;ve already written for <strong>{target.displayName}</strong>. Submitting will update your confession.
        </div>
      )}

      {/* Closed notice OR textarea */}
      {submissionClosed ? (
        <div
          className="rounded-2xl px-5 py-4 text-sm font-semibold text-center"
          style={{
            background: "rgba(30,20,70,0.5)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "rgba(252,165,165,0.9)",
          }}
        >
          🔒 Confession submissions are now closed. Results will be revealed on 2 August 2026 00:00:00 IST.
        </div>
      ) : (
        <div className="space-y-2">
          <label
            htmlFor="confession-textarea"
            className="block text-xs font-semibold uppercase tracking-widest"
            style={{ color: "rgba(139,92,246,0.7)" }}
          >
            Your Message
          </label>
          <div className="relative">
            <textarea
              id="confession-textarea"
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
              rows={7}
              placeholder="Write your heartfelt message here… be honest, be kind, be you."
              required
              className="w-full resize-none rounded-2xl p-4 text-sm font-light leading-relaxed transition-all duration-200 outline-none"
              style={{
                background: "rgba(8,5,25,0.7)",
                border: `1px solid ${atLimit ? "rgba(239,68,68,0.45)" : "rgba(99,102,241,0.25)"}`,
                color: "rgba(225,220,255,0.9)",
                caretColor: "#818cf8",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = atLimit ? "rgba(239,68,68,0.6)" : "rgba(139,92,246,0.55)")}
              onBlur={(e) => (e.currentTarget.style.borderColor = atLimit ? "rgba(239,68,68,0.45)" : "rgba(99,102,241,0.25)")}
            />
            {/* Character counter */}
            <div
              className="absolute bottom-3 right-4 text-xs font-semibold tabular-nums transition-colors duration-200"
              style={{ color: atLimit ? "rgba(239,68,68,0.8)" : chars > MAX_CHARS * 0.8 ? "rgba(234,179,8,0.7)" : "rgba(99,102,241,0.5)" }}
            >
              {chars}/{MAX_CHARS}
            </div>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          className="rounded-2xl px-4 py-3 text-sm"
          style={{
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.25)",
            color: "rgba(252,165,165,0.9)",
          }}
        >
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        id="submit-confession-btn"
        type="submit"
        disabled={loading || submissionClosed}
        className="btn-cosmic w-full rounded-2xl py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        style={{ animationPlayState: loading || submissionClosed ? "paused" : "running" }}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Sending confession…
          </span>
        ) : isUpdate ? (
          "Update My Confession ✦"
        ) : (
          "Send Anonymous Confession ✦"
        )}
      </button>

      <p className="text-center text-xs" style={{ color: "rgba(99,102,241,0.4)" }}>
        Your identity is never stored. This confession is 100% anonymous.
      </p>
    </form>
  );
}
