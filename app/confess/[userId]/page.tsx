import { redirect } from 'next/navigation';
import ConfessionForm from '@/app/components/confession-form';
import CountdownTimer from '@/app/components/countdown-timer';
import { getMemberById } from '@/lib/data';
import { isRevealUnlocked } from '@/lib/time-utils';

interface ConfessionPageProps {
  params: Promise<{ userId: string }>;
}

export default async function ConfessionPage({ params }: ConfessionPageProps) {
  const { userId } = await params;
  if (isRevealUnlocked()) { redirect(`/results/${userId}`); }
  const target = await getMemberById(userId);
  if (!target || target.role === 'admin') { redirect('/members'); }
  return (
    <main className='relative min-h-screen px-4 py-10 sm:px-6 lg:px-8'>
      <div
        className='pointer-events-none fixed inset-0 -z-10'
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 30%, rgba(79,70,229,0.1) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 80% 70%, rgba(124,58,237,0.07) 0%, transparent 60%), #04030d',
        }}
      />
      <div className='mx-auto max-w-2xl space-y-6'>
        <CountdownTimer className='mb-4' />
        <a
          href='/members'
          className='inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest transition-colors duration-200'
          style={{ color: 'rgba(139,92,246,0.6)' }}
        >
          All Members
        </a>
        <ConfessionForm target={target} />
      </div>
    </main>
  );
}