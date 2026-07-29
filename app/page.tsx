import Link from "next/link";
import { getSessionUser } from "@/lib/auth";

export default async function Home() {
  const user = await getSessionUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.25),_transparent_55%)] px-4 py-10 text-slate-800">
      <div className="w-full max-w-3xl rounded-[2.5rem] border border-white/60 bg-white/70 p-8 text-center shadow-[0_30px_120px_-40px_rgba(236,72,153,0.45)] backdrop-blur-xl sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Friendship Day</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Maheshwari Gen-Z Friendship Day Confessions</h1>
        <p className="mt-5 text-lg text-slate-600">A private, elegant confession experience with anonymous results revealed on 2 August 2026 at 00:00:00.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={user ? "/dashboard" : "/login"} className="rounded-full bg-gradient-to-r from-pink-500 to-rose-400 px-6 py-3 font-semibold text-white transition hover:scale-[1.01]">
            {user ? "Open dashboard" : "Sign in"}
          </Link>
          <Link href="/login" className="rounded-full border border-pink-200 bg-white/70 px-6 py-3 font-semibold text-pink-700 transition hover:border-pink-400">
            View login
          </Link>
        </div>
      </div>
    </main>
  );
}
