import Link from "next/link";
import { getSettings } from "@/lib/demo-store";

export default function Home() {
  const settings = getSettings();
  const isRevealed = settings.revealMode;

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#090714] text-slate-100 flex items-center justify-center px-4 py-12">
      {/* Background Starfield Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[12%] left-[15%] h-1.5 w-1.5 rounded-full bg-pink-300 animate-twinkle shadow-[0_0_8px_#f472b6]" />
        <div className="absolute top-[25%] left-[80%] h-2 w-2 rounded-full bg-purple-200 animate-twinkle shadow-[0_0_10px_#c084fc]" style={{ animationDelay: "1s" }} />
        <div className="absolute top-[65%] left-[10%] h-1 w-1 rounded-full bg-blue-300 animate-twinkle shadow-[0_0_6px_#93c5fd]" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[75%] left-[85%] h-2 w-2 rounded-full bg-rose-300 animate-twinkle shadow-[0_0_10px_#fda4af]" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-[40%] left-[90%] h-1.5 w-1.5 rounded-full bg-indigo-200 animate-twinkle shadow-[0_0_8px_#c7d2fe]" style={{ animationDelay: "0.5s" }} />
        <div className="absolute top-[85%] left-[25%] h-2 w-2 rounded-full bg-fuchsia-300 animate-twinkle shadow-[0_0_12px_#e879f9]" style={{ animationDelay: "2.5s" }} />
      </div>

      {/* Circular Nebula Space Container */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl text-center">
        {/* Animated Circular Nebula Graphic */}
        <div className="relative mb-8 flex items-center justify-center w-72 h-72 sm:w-96 sm:h-96">
          {/* Outer Pulsing Glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600/40 via-pink-600/40 to-indigo-600/40 blur-3xl animate-pulse-glow" />

          {/* Rotating Nebula Outer Cloud */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_transparent_40%,_rgba(236,72,153,0.3)_60%,_rgba(168,85,247,0.4)_80%,_transparent_100%)] animate-spin-slow blur-xl" />

          {/* Counter-rotating Inner Nebula Ring */}
          <div className="absolute inset-4 rounded-full border border-pink-500/20 bg-[radial-gradient(circle_at_center,_rgba(147,51,234,0.35)_0%,_rgba(219,39,119,0.25)_50%,_transparent_80%)] animate-spin-reverse-slow blur-md" />

          {/* Glowing Cosmic Ring Orbit */}
          <div className="absolute inset-8 rounded-full border border-purple-400/30 shadow-[0_0_50px_rgba(192,132,252,0.4)] animate-spin-slow" />

          {/* Deep Core Circular Nebula Center */}
          <div className="relative flex flex-col items-center justify-center w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-[#0d0722]/80 border border-purple-300/30 shadow-[inset_0_0_40px_rgba(236,72,153,0.5),_0_0_60px_rgba(168,85,247,0.4)] backdrop-blur-md p-6">
            <span className="text-3xl sm:text-4xl mb-1 drop-shadow-[0_0_12px_rgba(244,114,182,0.8)]">✨</span>
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-pink-400">Cosmic Confessions</span>
          </div>
        </div>

        {/* Hero Card Container */}
        <div className="w-full rounded-3xl border border-purple-500/20 bg-slate-900/60 p-8 sm:p-12 backdrop-blur-2xl shadow-[0_20px_100px_-20px_rgba(168,85,247,0.35)]">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.4em] text-pink-400">
            Maheshwari Gen-Z Friendship Day
          </p>

          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(236,72,153,0.3)]">
            {isRevealed ? "The confessions are revealed" : "Start writing confessions"}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {isRevealed
              ? "All anonymous friendship confessions are now unlocked! Tap below to open tabs and explore what everyone wrote."
              : "Share your honest, anonymous heartfelt confessions for your friends. Each person has a dedicated tab, and your identity stays completely secret."}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-8 py-4 text-base sm:text-lg font-bold text-white shadow-[0_10px_30px_-5px_rgba(236,72,153,0.5)] transition hover:scale-[1.03] hover:shadow-[0_15px_40px_-5px_rgba(168,85,247,0.6)]"
            >
              {isRevealed ? "Explore Revealed Confessions →" : "Start Writing Confessions →"}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
