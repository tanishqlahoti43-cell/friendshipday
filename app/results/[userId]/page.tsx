import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth';
import { getConfessionsForUser } from '@/lib/demo-store';

interface ResultsPageProps {
  params: Promise<{ userId: string }>;
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const currentUser = await getSessionUser();
  if (!currentUser) {
    redirect('/login');
  }

  const { userId } = await params;
  const confessions = getConfessionsForUser(userId);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.25),_transparent_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Reveal</p>
          <h1 className="text-3xl font-semibold text-slate-800">Confessions for {currentUser.displayName}</h1>
          <p className="mt-2 text-sm text-slate-600">These messages are anonymous and only visible to the person they were written about.</p>
        </div>

        {confessions.length > 0 ? (
          <div className="space-y-4">
            {confessions.map((entry) => (
              <div key={entry.id} className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.25)] backdrop-blur-xl">
                <p className="text-slate-700">{entry.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 text-sm text-slate-600 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.25)]">
            No anonymous confessions have been shared about you yet.
          </div>
        )}
      </div>
    </main>
  );
}
