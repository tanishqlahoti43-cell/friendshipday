import { redirect } from 'next/navigation';
import ConfessionForm from '@/app/components/confession-form';
import { getSessionUser } from '@/lib/auth';
import { getDemoStore, getExistingConfession } from '@/lib/demo-store';

interface ConfessionPageProps {
  params: Promise<{ userId: string }>;
}

export default async function ConfessionPage({ params }: ConfessionPageProps) {
  const currentUser = await getSessionUser();
  if (!currentUser) {
    redirect('/login');
  }

  const { userId } = await params;
  const store = getDemoStore();
  const target = store.users.find((entry) => entry.id === userId);
  if (!target || target.role === 'admin') {
    redirect('/dashboard');
  }

  if (currentUser.id === target.id) {
    redirect('/dashboard');
  }

  const existing = getExistingConfession(currentUser.id, target.id);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.25),_transparent_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <ConfessionForm target={target} currentUser={currentUser} existingText={existing?.text ?? null} />
      </div>
    </main>
  );
}
