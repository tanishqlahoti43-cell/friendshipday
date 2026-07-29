import { redirect } from 'next/navigation';
import AdminPanel from '../components/admin-panel';
import { getSessionUser } from '@/lib/auth';
import { getConfessionProgress, getDemoStore, getSettings } from '@/lib/demo-store';

export default async function AdminPage() {
  const currentUser = await getSessionUser();
  if (!currentUser) {
    redirect('/login');
  }

  if (currentUser.role !== 'admin') {
    redirect('/dashboard');
  }

  const store = getDemoStore();
  const progress = getConfessionProgress();
  const settings = getSettings();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.25),_transparent_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-[0_20px_80px_-24px_rgba(236,72,153,0.35)] backdrop-blur-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Admin portal</p>
          <h1 className="text-3xl font-semibold text-slate-800">Reveal and manage confessions</h1>
          <p className="mt-2 text-sm text-slate-600">Current reveal status: {settings.revealMode ? 'Enabled' : 'Disabled'}</p>
        </div>
        <AdminPanel users={store.users} progress={progress} revealMode={settings.revealMode} />
      </div>
    </main>
  );
}
