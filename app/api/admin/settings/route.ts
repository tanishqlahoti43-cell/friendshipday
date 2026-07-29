import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { setRevealMode } from '@/lib/demo-store';

export async function POST(request: Request) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const body = await request.json();
  const { revealMode } = body as { revealMode?: boolean };
  setRevealMode(Boolean(revealMode));

  return NextResponse.json({ success: true });
}
