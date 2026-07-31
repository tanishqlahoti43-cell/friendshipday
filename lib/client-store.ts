export type ClientUser = {
  id: string;
  username: string;
  displayName: string;
  role: "user" | "admin";
};

export type ClientConfession = {
  id: string;
  authorKey: string;
  targetUserId: string;
  text: string;
  createdAt: string;
};

export type ClientSettings = {
  revealMode: boolean;
  updatedAt: string;
};

export type ClientStoreData = {
  users: ClientUser[];
  confessions: ClientConfession[];
  settings: ClientSettings;
};

export const CLIENT_STORAGE_KEY = "friendship-day-demo-store";
export const REVEAL_AT = new Date("2026-08-02T00:00:00");

export function isRevealDateReached() {
  return new Date() >= REVEAL_AT;
}
