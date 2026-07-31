import { createClient, SupabaseClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import type { AppUser, ConfessionRecord } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

// Fallback file persistence path for offline/local server mode when Supabase env vars are pending
const DATA_DIR = path.join(process.cwd(), "data");
const CONFESSIONS_FILE = path.join(DATA_DIR, "confessions.json");

function ensureFileStore(): ConfessionRecord[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(CONFESSIONS_FILE)) {
      fs.writeFileSync(CONFESSIONS_FILE, JSON.stringify([]), "utf-8");
      return [];
    }
    const content = fs.readFileSync(CONFESSIONS_FILE, "utf-8");
    return JSON.parse(content) as ConfessionRecord[];
  } catch {
    return [];
  }
}

function saveFileStore(confessions: ConfessionRecord[]) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(CONFESSIONS_FILE, JSON.stringify(confessions, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to write persistent local confessions store:", error);
  }
}

export async function insertConfessionSupabase(
  authorKey: string,
  targetMemberId: string,
  text: string
): Promise<ConfessionRecord> {
  const newRecord: ConfessionRecord = {
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    authorKey,
    targetUserId: targetMemberId,
    text,
    createdAt: new Date().toISOString(),
  };

  if (supabase) {
    const { data, error } = await supabase
      .from("confessions")
      .upsert(
        {
          author_key: authorKey,
          target_member_id: targetMemberId,
          confession_text: text,
          created_at: newRecord.createdAt,
        },
        { onConflict: "author_key,target_member_id" }
      )
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      throw new Error(`Supabase error: ${error.message}`);
    }

    return {
      id: data.id,
      authorKey: data.author_key,
      targetUserId: data.target_member_id,
      text: data.confession_text,
      createdAt: data.created_at,
    };
  }

  // Fallback persistent disk store (resists server restarts)
  const list = ensureFileStore();
  const index = list.findIndex(
    (c) => c.authorKey === authorKey && c.targetUserId === targetMemberId
  );
  if (index >= 0) {
    list[index] = { ...list[index], text, createdAt: newRecord.createdAt };
  } else {
    list.push(newRecord);
  }
  saveFileStore(list);
  return newRecord;
}

export async function fetchConfessionsSupabase(targetMemberId: string): Promise<ConfessionRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("confessions")
      .select("*")
      .eq("target_member_id", targetMemberId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase fetch error:", error);
      return [];
    }

    return (data || []).map((row) => ({
      id: row.id,
      authorKey: row.author_key,
      targetUserId: row.target_member_id,
      text: row.confession_text,
      createdAt: row.created_at,
    }));
  }

  // Fallback persistent file store
  const list = ensureFileStore();
  return list
    .filter((c) => c.targetUserId === targetMemberId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function fetchSubmittedTargetIdsSupabase(authorKey: string): Promise<string[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("confessions")
      .select("target_member_id")
      .eq("author_key", authorKey);

    if (error) {
      console.error("Supabase submitted fetch error:", error);
      return [];
    }

    return (data || []).map((row) => row.target_member_id);
  }

  // Fallback persistent file store
  const list = ensureFileStore();
  return list.filter((c) => c.authorKey === authorKey).map((c) => c.targetUserId);
}
