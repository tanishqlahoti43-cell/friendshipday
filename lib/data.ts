import { isRevealUnlocked } from "./time-utils";
import {
  fetchConfessionsSupabase,
  fetchSubmittedTargetIdsSupabase,
  insertConfessionSupabase,
  fetchMembersSupabase,
  seedMembersSupabase,
} from "./supabase";
import type { AppSettings, AppUser, ConfessionRecord } from "./types";

export const seedUsers: AppUser[] = [
  { id: "user-anushka", username: "Anushka@1", displayName: "Anushka", role: "user" },
  { id: "user-aaryan", username: "Aaryan@1", displayName: "Aaryan", role: "user" },
  { id: "user-deashna", username: "Deashna@1", displayName: "Deashna", role: "user" },
  { id: "user-keshav", username: "keshav@1", displayName: "Keshav", role: "user" },
  { id: "user-ishaan", username: "Ishaan@1", displayName: "Ishaan", role: "user" },
  { id: "user-avinash", username: "Avinash baheti@1", displayName: "Avinash Baheti", role: "user" },
  { id: "user-karan", username: "karan@1", displayName: "Karan", role: "user" },
  { id: "user-kundan", username: "kundan partani@1", displayName: "Kundan Partani", role: "user" },
  { id: "user-madhav", username: "madhav mantri@1", displayName: "Madhav Mantri", role: "user" },
  { id: "user-mahika", username: "mahika didi@1", displayName: "Mahika Didi", role: "user" },
  { id: "user-mahimn", username: "Mahimn@1", displayName: "Mahimn", role: "user" },
  { id: "user-mansi", username: "Mansi@1", displayName: "Mansi", role: "user" },
  { id: "user-vidhi", username: "Vidhi@1", displayName: "Vidhi", role: "user" },
  { id: "user-mokshita", username: "mokshita@1", displayName: "Mokshita", role: "user" },
  { id: "user-khwaish", username: "khwaish@1", displayName: "Khwaish", role: "user" },
  { id: "user-vandana", username: "vandana@1", displayName: "Vandana", role: "user" },
  { id: "user-angel", username: "angel@1", displayName: "Angel", role: "user" },
  { id: "user-meet", username: "Meet@1", displayName: "Meet", role: "user" },
  { id: "user-muskan", username: "Muskan@1", displayName: "Muskan", role: "user" },
  { id: "user-nidhi", username: "Nidhi@1", displayName: "Nidhi", role: "user" },
  { id: "user-nisha", username: "Nisha@1", displayName: "Nisha", role: "user" },
  { id: "user-sahil", username: "Sahil@1", displayName: "Sahil", role: "user" },
  { id: "user-shashank", username: "Shashank@1", displayName: "Shashank", role: "user" },
  { id: "user-tejas", username: "Tejas@1", displayName: "Tejas", role: "user" },
  { id: "user-tushar", username: "Tushar@1", displayName: "Tushar", role: "user" },
  { id: "user-tanishq", username: "Tanishq@1", displayName: "Tanishq", role: "user" },
  { id: "user-tanmay", username: "Tanmay@1", displayName: "Tanmay", role: "user" },
  { id: "user-chehak", username: "chehak@1", displayName: "Chehak", role: "user" },
  { id: "user-mouli", username: "Mouli@1", displayName: "Mouli", role: "user" },
  { id: "user-drishti", username: "Drishti@1", displayName: "Drishti", role: "user" },
  { id: "user-sarthak", username: "Sarthak@1", displayName: "Sarthak", role: "user" },
  { id: "user-krishna", username: "Krishna@1", displayName: "Krishna (Kaju Katli)", role: "user" },
];

export function isRevealDateReached() {
  return isRevealUnlocked();
}

export async function getUsersForDashboard(): Promise<AppUser[]> {
  let members = await fetchMembersSupabase();
  if (!members || members.length === 0) {
    await seedMembersSupabase(seedUsers);
    members = await fetchMembersSupabase();
  }
  return members.filter((user) => user.role !== "admin");
}

export async function getMemberById(userId: string): Promise<AppUser | undefined> {
  const members = await getUsersForDashboard();
  return members.find((u) => u.id === userId);
}

export function getSettings(): AppSettings {
  return {
    revealMode: isRevealUnlocked(),
    updatedAt: new Date().toISOString(),
  };
}

export async function getConfessionsForUser(userId: string): Promise<ConfessionRecord[]> {
  const visible = isRevealUnlocked();
  if (!visible) {
    return [];
  }
  return await fetchConfessionsSupabase(userId);
}

export async function saveConfession(authorKey: string, targetId: string, text: string): Promise<ConfessionRecord> {
  if (isRevealUnlocked()) {
    throw new Error("Confession submissions are now closed.");
  }
  return await insertConfessionSupabase(authorKey, targetId, text);
}

export async function getExistingConfession(authorKey: string, targetId: string): Promise<ConfessionRecord | null> {
  const list = await fetchConfessionsSupabase(targetId);
  return list.find((c) => c.authorKey === authorKey) || null;
}

export async function getSubmittedTargetIds(authorKey: string): Promise<string[]> {
  return await fetchSubmittedTargetIdsSupabase(authorKey);
}
