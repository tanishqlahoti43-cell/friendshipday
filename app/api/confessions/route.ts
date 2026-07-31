import { NextResponse } from 'next/server';
import { getExistingConfession, getSubmittedTargetIds, saveConfession } from '@/lib/demo-store';
import { isRevealUnlocked } from '@/lib/time-utils';

function getAuthorKey(request: Request, deviceId?: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const ip = forwarded ? forwarded.split(',')[0].trim() : realIp || '127.0.0.1';
  const dev = deviceId?.trim() || 'default-device';
  return `${ip}_${dev}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUserId = searchParams.get('targetUserId');
  const deviceId = searchParams.get('deviceId') ?? undefined;

  const authorKey = getAuthorKey(request, deviceId);
  const submittedTargetIds = await getSubmittedTargetIds(authorKey);

  if (!targetUserId) {
    return NextResponse.json({ submittedTargetIds });
  }

  const existing = await getExistingConfession(authorKey, targetUserId);
  return NextResponse.json({ confession: existing, submittedTargetIds });
}

export async function POST(request: Request) {
  if (isRevealUnlocked()) {
    return NextResponse.json(
      { error: 'Confession submissions are now closed.' },
      { status: 403 }
    );
  }

  const body = await request.json();
  const { targetUserId, text, deviceId } = body as {
    targetUserId?: string;
    text?: string;
    deviceId?: string;
  };

  if (!targetUserId || !text?.trim()) {
    return NextResponse.json(
      { error: 'Please choose a target and add some text.' },
      { status: 400 }
    );
  }

  const authorKey = getAuthorKey(request, deviceId);
  const existing = await getExistingConfession(authorKey, targetUserId);

  try {
    const confession = await saveConfession(authorKey, targetUserId, text.trim());
    return NextResponse.json({ confession, updated: Boolean(existing) });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to save confession.' },
      { status: 400 }
    );
  }
}
