"use client";

import { useEffect, useState } from "react";
import { getTimeRemaining, isRevealUnlocked, TimeRemaining } from "@/lib/time-utils";

interface CountdownTimerProps {
  onUnlocked?: () => void;
  className?: string;
  mockDate?: Date | null;
}

export default function CountdownTimer({ onUnlocked, className = "", mockDate = null }: CountdownTimerProps) {
  const [time, setTime] = useState<TimeRemaining>(() => getTimeRemaining(mockDate || undefined));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const current = getTimeRemaining(mockDate || undefined);
      setTime(current);
      if (current.isUnlocked && onUnlocked) {
        onUnlocked();
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [mockDate, onUnlocked]);

  if (!mounted) {
    return (
      <div className={`glass-panel rounded-3xl p-6 text-center max-w-xl mx-auto ${className}`}>
        <div className="h-20 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (time.isUnlocked) {
    return (
      <div className={`glass-panel rounded-3xl p-6 text-center max-w-xl mx-auto border border-emerald-500/30 ${className}`}>
        <div className="inline-flex items-center gap-2 text-emerald-400 font-bold text-lg sm:text-xl tracking-wide">
          <span>🎉</span>
          <span>Results are now live!</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`glass-panel rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto relative overflow-hidden ${className}`}>
      {/* Glow highlight */}
      <div
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-72 h-32 rounded-full blur-3xl -z-10"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)" }}
      />

      <div className="space-y-1 mb-6">
        <p className="text-xs uppercase tracking-[0.25em] font-semibold" style={{ color: "rgba(165,180,252,0.7)" }}>
          📢 Results will be displayed on
        </p>
        <p className="text-base sm:text-lg font-black text-white tracking-wide">
          2 August 2026 <span className="text-indigo-400 font-mono text-sm ml-1">00:00:00 IST</span>
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto">
        <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
          <span className="text-2xl sm:text-4xl font-black font-mono text-white">
            {String(time.days).padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-indigo-300/60 mt-1">
            Days
          </span>
        </div>

        <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
          <span className="text-2xl sm:text-4xl font-black font-mono text-white">
            {String(time.hours).padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-indigo-300/60 mt-1">
            Hours
          </span>
        </div>

        <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
          <span className="text-2xl sm:text-4xl font-black font-mono text-white">
            {String(time.minutes).padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-indigo-300/60 mt-1">
            Minutes
          </span>
        </div>

        <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
          <span className="text-2xl sm:text-4xl font-black font-mono text-white">
            {String(time.seconds).padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-indigo-300/60 mt-1">
            Seconds
          </span>
        </div>
      </div>
    </div>
  );
}
