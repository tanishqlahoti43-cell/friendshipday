import { cookies } from "next/headers";
import { getUserByUsername, verifyPassword } from "./demo-store";
import type { AppUser } from "./types";

const COOKIE_NAME = "friendship-session";

export async function createSession(username: string, password: string) {
  const user = getUserByUsername(username);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return null;
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, JSON.stringify({ userId: user.id, role: user.role }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return user;
}

export async function getSessionUser(): Promise<AppUser | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;
  if (!value) {
    return null;
  }

  try {
    const parsed = JSON.parse(value) as { userId: string; role: string };
    const user = await import("./demo-store").then((mod) => mod.getDemoStore().users.find((entry) => entry.id === parsed.userId) ?? null);
    return user;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
