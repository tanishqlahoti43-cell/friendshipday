import { NextResponse } from 'next/server';
import { clearSession, getSessionUser } from '@/lib/auth';
import { getDemoStore, hashPassword, saveDemoStore } from '@/lib/demo-store';

export async function POST(request: Request) {
  const body = await request.json();
  const { password } = body as { password?: string };
  const sessionUser = await getSessionUser();

  if (!sessionUser) {
    return NextResponse.json({ error: 'You need to be logged in.' }, { status: 401 });
  }

  if (!password || password.length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });
  }

  const store = getDemoStore();
  const user = store.users.find((entry) => entry.id === sessionUser.id);
  if (!user) {
    return NextResponse.json({ error: 'User not found.' }, { status: 404 });
  }

  user.passwordHash = hashPassword(password);
  user.passwordChangedAt = new Date().toISOString();
  saveDemoStore(store);
  await clearSession();

  return NextResponse.json({ user, success: true });
}
