import { redirect } from 'next/navigation';
import CountdownTimer from '@/app/components/countdown-timer';
import { getConfessionsForUser, getMemberById } from '@/lib/data';
import { isRevealUnlocked } from '@/lib/time-utils';

interface ResultsPageProps {
  params: Promise<{ userId: string }>;
}

function getInitials(name: string) {
  return name.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { userId } = await params;
  const targetUser = await getMemberById(userId);
  if (!targetUser) { redirect('/members'); }
  const unlocked = isRevealUnlocked();
  const confessions = unlocked ? await getConfessionsForUser(userId) : [];
  return (
    <main className='relative min-h-screen px-4 py-10 sm:px-6 lg:px-8'>
      <div
        className='pointer-events-none fixed inset-0 -z-10'
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 20%, rgba(79,70,229,0.09) 0%, transparent 65%), #04030d' }}
      />
      <div className='mx-auto max-w-3xl space-y-6'>
        <a href='/members' className='inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest' style={{ color: 'rgba(139,92,246,0.6)' }}>All Members</a>
        <CountdownTimer />
        <div className='glass-panel rounded-3xl p-6 sm:p-8 flex items-center gap-5'>
          <div className='flex-shrink-0 h-16 w-16 rounded-2xl flex items-center justify-center text-xl font-black text-white' style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', boxShadow: '0 8px 24px rgba(99,102,241,0.4)' }}>
            {getInitials(targetUser.displayName)}
          </div>
          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.35em] mb-0.5' style={{ color: 'rgba(139,92,246,0.8)' }}>
              {unlocked ? 'Revealed Confessions For' : 'Confessions Locked For'}
            </p>
            <h1 className='text-2xl sm:text-3xl font-black text-white'>{targetUser.displayName}</h1>
            <p className='mt-1 text-xs' style={{ color: 'rgba(165,180,252,0.55)' }}>
              {unlocked ? (confessions.length > 0 ? `${confessions.length} anonymous confession${confessions.length !== 1 ? 's' : ''}` : 'No confessions received') : 'Results remain locked until 2 August 2026 00:00:00 IST'}
            </p>
          </div>
        </div>
        {!unlocked ? (
          <div className='glass-panel rounded-3xl py-14 text-center px-6 space-y-3'>
            <p className='text-4xl mb-2'>&#x1F512;</p>
            <h3 className='text-lg font-bold text-white'>Confessions Are Still Locked</h3>
            <p className='text-sm max-w-md mx-auto' style={{ color: 'rgba(165,180,252,0.65)' }}>All submitted confessions will be automatically revealed on <strong>2 August 2026 00:00:00 IST</strong>.</p>
          </div>
        ) : confessions.length > 0 ? (
          <div className='space-y-4'>
            {confessions.map((entry, i) => (
              <div key={entry.id} className='glass-panel rounded-2xl px-6 py-5 animate-fade-in-up' style={{ opacity: 0, animationDelay: `${i * 0.07}s`, animationFillMode: 'forwards', borderLeft: '3px solid rgba(99,102,241,0.35)' }}>
                <div className='flex items-start gap-3'>
                  <span style={{ color: 'rgba(139,92,246,0.5)', fontSize: '1.3rem', lineHeight: 1 }}>&#x2736;</span>
                  <div className='flex-1'>
                    <p className='text-sm font-light leading-relaxed' style={{ color: 'rgba(225,220,255,0.85)' }}>{entry.text}</p>
                    <p className='mt-3 text-xs' style={{ color: 'rgba(99,102,241,0.45)' }}>{new Date(entry.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className='glass-panel rounded-3xl py-16 text-center'>
            <p className='text-4xl mb-4'>&#x1F30C;</p>
            <p className='text-sm font-semibold' style={{ color: 'rgba(165,180,252,0.6)' }}>No confessions were submitted for {targetUser.displayName}.</p>
          </div>
        )}
        <div className='rounded-2xl px-5 py-3 text-center text-xs' style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.12)', color: 'rgba(99,102,241,0.45)' }}>All messages above are completely anonymous.</div>
      </div>
    </main>
  );
}