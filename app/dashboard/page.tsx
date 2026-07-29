import { redirect } from 'next/navigation';
import DashboardShell from '../components/dashboard-shell';
import { getSessionUser } from '@/lib/auth';
import { getUsersForDashboard, isRevealDateReached } from '@/lib/demo-store';

export default async function DashboardPage() {
  const currentUser = await getSessionUser();
  if (!currentUser) {
    redirect('/login');
  }

  if (currentUser.role === 'admin') {
    redirect('/admin');
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.25),_transparent_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col">
        <DashboardShell currentUser={currentUser} users={getUsersForDashboard(currentUser.id)} revealReached={isRevealDateReached()} />
      </div>
    </main>
  );
}
