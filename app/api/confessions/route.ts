import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getExistingConfession, saveConfession } from '@/lib/demo-store';

export async function POST(request: Request) {
  const body = await request.json();
  const sessionUser = await getSessionUser();
  const { targetUserId, text } = body as { targetUserId?: string; text?: string };

  if (!sessionUser) {
    return NextResponse.json({ error: 'You need to be logged in.' }, { status: 401 });
  }

  if (!targetUserId || !text?.trim()) {
    return NextResponse.json({ error: 'Please choose a target and add some text.' }, { status: 400 });
  }

  if (sessionUser.id === targetUserId) {
    return NextResponse.json({ error: 'You cannot confess about yourself.' }, { status: 400 });
  }

  const existing = getExistingConfession(sessionUser.id, targetUserId);

  try {
    const confession = saveConfession(sessionUser.id, targetUserId, text.trim());
    return NextResponse.json({ confession, existing: Boolean(existing) });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to save confession.' }, { status: 400 });
  }
}
