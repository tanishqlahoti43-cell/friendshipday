export type UserRole = "user" | "admin";

export interface AppUser {
  id: string;
  username: string;
  displayName: string;
  role: UserRole;
  passwordHash?: string;
  passwordChangedAt?: string | null;
  createdAt?: string;
}

export interface ConfessionRecord {
  id: string;
  authorKey: string;
  targetUserId: string;
  text: string;
  createdAt: string;
}

export interface AppSettings {
  revealMode: boolean;
  updatedAt: string;
}

export interface DemoStoreData {
  users: AppUser[];
  confessions: ConfessionRecord[];
  settings: AppSettings;
}
