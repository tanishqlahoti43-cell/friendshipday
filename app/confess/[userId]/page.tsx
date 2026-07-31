import { redirect } from 'next/navigation';
import ConfessionForm from '@/app/components/confession-form';
import { getDemoStore, getSettings } from '@/lib/demo-store';

interface ConfessionPageProps {
  params: Promise<{ userId: string }>;
}

export default async function ConfessionPage({ params }: ConfessionPageProps) {
  const { userId } = await params;
  const store = getDemoStore();
  const settings = getSettings();

  // On reveal day, redirect to viewing results for this person
  if (settings.revealMode) {
    redirect(`/results/${userId}`);
  }

  const target = store.users.find((entry) => entry.id === userId);
  if (!target || target.role === 'admin') {
    redirect('/dashboard');
  }

  return (
    <main className="min-h-screen bg-[#090714] text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <ConfessionForm target={target} />
      </div>
    </main>
  );
}
