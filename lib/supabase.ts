import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { AppUser, ConfessionRecord } from "./types";

export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }
  return createClient(url, key);
}

export async function fetchMembersSupabase(): Promise<AppUser[]> {
  const client = getSupabaseClient();
  if (!client) {
    console.warn("Supabase credentials missing, skipping database fetch.");
    return [];
  }

  const { data, error } = await client
    .from("members")
    .select("*")
    .order("display_name", { ascending: true });

  if (error) {
    console.error("Supabase fetch members error:", error);
    throw new Error(`Supabase operation failed: ${error.message}`);
  }

  return (data || []).map((row) => ({
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    role: row.role as "user" | "admin",
  }));
}

export async function seedMembersSupabase(members: AppUser[]): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;

  const rows = members.map((m) => ({
    id: m.id,
    username: m.username,
    display_name: m.displayName,
    role: m.role || "user",
  }));

  const { error } = await client.from("members").upsert(rows, { onConflict: "id" });
  if (error) {
    console.error("Supabase seed members error:", error);
    throw new Error(`Supabase seed members failed: ${error.message}`);
  }
}

export async function insertConfessionSupabase(
  authorKey: string,
  targetMemberId: string,
  text: string
): Promise<ConfessionRecord> {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error("Supabase configuration missing!");
  }

  const createdAt = new Date().toISOString();

  const { data, error } = await client
    .from("confessions")
    .upsert(
      {
        author_key: authorKey,
        target_member_id: targetMemberId,
        confession_text: text,
        created_at: createdAt,
      },
      { onConflict: "author_key,target_member_id" }
    )
    .select()
    .single();

  if (error) {
    console.error("Supabase insert error:", error);
    throw new Error(`Supabase operation failed: ${error.message}`);
  }

  return {
    id: data.id,
    authorKey: data.author_key,
    targetUserId: data.target_member_id,
    text: data.confession_text,
    createdAt: data.created_at,
  };
}

export async function deleteConfessionSupabase(id: string): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  const { error } = await client.from("confessions").delete().eq("id", id);
  if (error) {
    console.error("Supabase delete error:", error);
    throw new Error(`Supabase delete failed: ${error.message}`);
  }
}

export async function fetchConfessionsSupabase(targetMemberId: string): Promise<ConfessionRecord[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("confessions")
    .select("*")
    .eq("target_member_id", targetMemberId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error);
    throw new Error(`Supabase operation failed: ${error.message}`);
  }

  return (data || []).map((row) => ({
    id: row.id,
    authorKey: row.author_key,
    targetUserId: row.target_member_id,
    text: row.confession_text,
    createdAt: row.created_at,
  }));
}

export async function fetchSubmittedTargetIdsSupabase(authorKey: string): Promise<string[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from("confessions")
    .select("target_member_id")
    .eq("author_key", authorKey);

  if (error) {
    console.error("Supabase submitted fetch error:", error);
    throw new Error(`Supabase operation failed: ${error.message}`);
  }

  return (data || []).map((row) => row.target_member_id);
}
