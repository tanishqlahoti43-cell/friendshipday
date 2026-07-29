import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { createUser } from '@/lib/demo-store';

export async function POST(request: Request) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const body = await request.json();
  const { username, displayName } = body as { username?: string; displayName?: string };
  if (!username || !displayName) {
    return NextResponse.json({ error: 'Username and display name are required.' }, { status: 400 });
  }

  try {
    const user = createUser(username, displayName, 'user');
    return NextResponse.json({ user, success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to create user.' }, { status: 400 });
  }
}
