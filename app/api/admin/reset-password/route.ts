import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { resetPassword } from '@/lib/demo-store';

export async function POST(request: Request) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const body = await request.json();
  const { username } = body as { username?: string };
  if (!username) {
    return NextResponse.json({ error: 'Username is required.' }, { status: 400 });
  }

  try {
    const user = resetPassword(username);
    return NextResponse.json({ user, success: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to reset password.' }, { status: 400 });
  }
}
