import DashboardShell from '../components/dashboard-shell';
import { getUsersForDashboard, getSettings } from '@/lib/demo-store';

export default function DashboardPage() {
  const users = getUsersForDashboard();
  const settings = getSettings();

  return (
    <main className="min-h-screen bg-[#090714] text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col">
        <DashboardShell users={users} revealReached={settings.revealMode} />
      </div>
    </main>
  );
}
