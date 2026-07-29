import { NextResponse } from 'next/server';
import { createSession, getSessionUser } from '@/lib/auth';
import { getUserByUsername, verifyPassword } from '@/lib/demo-store';

export async function POST(request: Request) {
  const body = await request.json();
  const { username, password } = body as { username?: string; password?: string };

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 });
  }

  const user = getUserByUsername(username);
  if (!user) {
    return NextResponse.json({ error: 'Unknown username.' }, { status: 401 });
  }

  if (!verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: 'Invalid password.' }, { status: 401 });
  }

  const currentUser = await getSessionUser();
  const requiresPasswordChange = !user.passwordChangedAt;

  await createSession(username, password);

  return NextResponse.json({
    user,
    requiresPasswordChange,
    currentUser: currentUser ?? null,
  });
}
