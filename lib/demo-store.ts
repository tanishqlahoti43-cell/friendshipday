import bcrypt from "bcryptjs";
import type { AppSettings, AppUser, ConfessionRecord, DemoStoreData } from "./types";

const STORAGE_KEY = "friendship-day-demo-store";
const REVEAL_AT = new Date("2026-08-02T00:00:00");
let memoryStore: DemoStoreData | null = null;

const seedUsers: AppUser[] = [
  { id: "user-anushka", username: "Anushka@1", displayName: "Anushka", role: "user", passwordHash: bcrypt.hashSync("Anushka@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-aaryan", username: "Aaryan@1", displayName: "Aaryan", role: "user", passwordHash: bcrypt.hashSync("Aaryan@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-deashna", username: "Deashna@1", displayName: "Deashna", role: "user", passwordHash: bcrypt.hashSync("Deashna@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-keshav", username: "keshav@1", displayName: "keshav", role: "user", passwordHash: bcrypt.hashSync("keshav@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-ishaan", username: "Ishaan@1", displayName: "Ishaan", role: "user", passwordHash: bcrypt.hashSync("Ishaan@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-avinash", username: "Avinash baheti@1", displayName: "Avinash baheti", role: "user", passwordHash: bcrypt.hashSync("Avinash baheti@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-karan", username: "karan@1", displayName: "karan", role: "user", passwordHash: bcrypt.hashSync("karan@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-kundan", username: "kundan partani@1", displayName: "kundan partani", role: "user", passwordHash: bcrypt.hashSync("kundan partani@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-madhav", username: "madhav mantri@1", displayName: "madhav mantri", role: "user", passwordHash: bcrypt.hashSync("madhav mantri@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-mahika", username: "mahika didi@1", displayName: "mahika didi", role: "user", passwordHash: bcrypt.hashSync("mahika didi@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-mahimn", username: "Mahimn@1", displayName: "Mahimn", role: "user", passwordHash: bcrypt.hashSync("Mahimn@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-mansi", username: "Mansi@1", displayName: "Mansi", role: "user", passwordHash: bcrypt.hashSync("Mansi@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-vidhi", username: "Vidhi@1", displayName: "Vidhi", role: "user", passwordHash: bcrypt.hashSync("Vidhi@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-mokshita", username: "mokshita@1", displayName: "mokshita", role: "user", passwordHash: bcrypt.hashSync("mokshita@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-khwaish", username: "khwaish@1", displayName: "khwaish", role: "user", passwordHash: bcrypt.hashSync("khwaish@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-vandana", username: "vandana@1", displayName: "vandana", role: "user", passwordHash: bcrypt.hashSync("vandana@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-angel", username: "angel@1", displayName: "angel", role: "user", passwordHash: bcrypt.hashSync("angel@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-meet", username: "Meet@1", displayName: "Meet", role: "user", passwordHash: bcrypt.hashSync("Meet@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-muskan", username: "Muskan@1", displayName: "Muskan", role: "user", passwordHash: bcrypt.hashSync("Muskan@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-nidhi", username: "Nidhi@1", displayName: "Nidhi", role: "user", passwordHash: bcrypt.hashSync("Nidhi@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-nisha", username: "Nisha@1", displayName: "Nisha", role: "user", passwordHash: bcrypt.hashSync("Nisha@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-sahil", username: "Sahil@1", displayName: "Sahil", role: "user", passwordHash: bcrypt.hashSync("Sahil@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-shashank", username: "Shashank@1", displayName: "Shashank", role: "user", passwordHash: bcrypt.hashSync("Shashank@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-tejas", username: "Tejas@1", displayName: "Tejas", role: "user", passwordHash: bcrypt.hashSync("Tejas@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-tushar", username: "Tushar@1", displayName: "Tushar", role: "user", passwordHash: bcrypt.hashSync("Tushar@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-tanishq", username: "Tanishq@1", displayName: "Tanishq", role: "user", passwordHash: bcrypt.hashSync("Tanishq@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-tanmay", username: "Tanmay@1", displayName: "Tanmay", role: "user", passwordHash: bcrypt.hashSync("Tanmay@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-chetak", username: "chetak@1", displayName: "chetak", role: "user", passwordHash: bcrypt.hashSync("chetak@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-mouli", username: "Mouli@1", displayName: "Mouli", role: "user", passwordHash: bcrypt.hashSync("Mouli@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-drishti", username: "Drishti@1", displayName: "Drishti", role: "user", passwordHash: bcrypt.hashSync("Drishti@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-sarthak", username: "Sarthak@1", displayName: "Sarthak", role: "user", passwordHash: bcrypt.hashSync("Sarthak@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
  { id: "user-krishna", username: "Krishna@1", displayName: "krishna (kaju katli)", role: "user", passwordHash: bcrypt.hashSync("Krishna@123", 10), passwordChangedAt: null, createdAt: new Date().toISOString() },
];

const seedSettings: AppSettings = {
  revealMode: false,
  updatedAt: new Date().toISOString(),
};

function createInitialStore(): DemoStoreData {
  return {
    users: seedUsers,
    confessions: [],
    settings: seedSettings,
  };
}

function readStore(): DemoStoreData {
  if (memoryStore) {
    return memoryStore;
  }

  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        memoryStore = JSON.parse(saved) as DemoStoreData;
        return memoryStore;
      } catch {
        // fall through to initial store
      }
    }

    memoryStore = createInitialStore();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryStore));
    return memoryStore;
  }

  memoryStore = createInitialStore();
  return memoryStore;
}

function writeStore(data: DemoStoreData) {
  memoryStore = data;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}

export function isRevealDateReached() {
  return new Date() >= REVEAL_AT;
}

export function getDemoStore(): DemoStoreData {
  return readStore();
}

export function saveDemoStore(data: DemoStoreData) {
  writeStore(data);
}

export function hashPassword(password: string) {
  return bcrypt.hashSync(password, 10);
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compareSync(password, hash);
}

export function getUserByUsername(username: string) {
  const store = readStore();
  return store.users.find((user) => user.username === username) ?? null;
}

export function getUsersForDashboard(currentUserId: string) {
  const store = readStore();
  if (isRevealDateReached()) {
    return [];
  }

  const submitted = new Set(
    store.confessions.filter((entry) => entry.authorUserId === currentUserId).map((entry) => entry.targetUserId),
  );

  return store.users.filter((user) => user.id !== currentUserId && user.role !== "admin" && !submitted.has(user.id));
}

export function createUser(username: string, displayName: string, role: "user" | "admin") {
  const store = readStore();
  const exists = store.users.some((user) => user.username === username);
  if (exists) {
    throw new Error("Username already exists");
  }

  const user: AppUser = {
    id: `user-${Date.now()}`,
    username,
    displayName,
    role,
    passwordHash: hashPassword("user123"),
    passwordChangedAt: null,
    createdAt: new Date().toISOString(),
  };

  store.users = [...store.users, user];
  writeStore(store);
  return user;
}

export function resetPassword(username: string) {
  const store = readStore();
  const user = store.users.find((entry) => entry.username === username);
  if (!user) {
    throw new Error("User not found");
  }

  user.passwordHash = hashPassword("user123");
  user.passwordChangedAt = null;
  writeStore(store);
  return user;
}

export function setRevealMode(enabled: boolean) {
  const store = readStore();
  store.settings = { revealMode: enabled, updatedAt: new Date().toISOString() };
  writeStore(store);
}

export function getSettings() {
  const store = readStore();
  return { ...store.settings, revealMode: store.settings.revealMode || isRevealDateReached() };
}

export function getConfessionsForUser(userId: string) {
  const store = readStore();
  const visible = store.settings.revealMode || isRevealDateReached();
  const list = store.confessions.filter((entry) => entry.targetUserId === userId);

  if (!visible) {
    return [];
  }

  return list
    .map((entry) => ({
      id: entry.id,
      text: entry.text,
      createdAt: entry.createdAt,
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getConfessionProgress() {
  const store = readStore();
  const users = store.users.filter((user) => user.role !== "admin");
  const submitted = new Set(store.confessions.map((entry) => entry.authorUserId));
  return users.map((user) => ({
    username: user.username,
    displayName: user.displayName,
    submitted: submitted.has(user.id),
  }));
}

export function saveConfession(authorId: string, targetId: string, text: string) {
  const store = readStore();
  if (isRevealDateReached()) {
    throw new Error("The confession window has closed. Results will be displayed anonymously on August 2, 2026.");
  }

  if (authorId === targetId) {
    throw new Error("You cannot write a confession about yourself.");
  }

  const existing = store.confessions.find(
    (entry) => entry.authorUserId === authorId && entry.targetUserId === targetId,
  );
  if (existing) {
    existing.text = text;
    existing.createdAt = new Date().toISOString();
    writeStore(store);
    return existing;
  }

  const confession: ConfessionRecord = {
    id: `confession-${Date.now()}`,
    authorUserId: authorId,
    targetUserId: targetId,
    text,
    createdAt: new Date().toISOString(),
  };

  store.confessions = [...store.confessions, confession];
  writeStore(store);
  return confession;
}

export function getExistingConfession(authorId: string, targetId: string) {
  const store = readStore();
  return store.confessions.find(
    (entry) => entry.authorUserId === authorId && entry.targetUserId === targetId,
  ) ?? null;
}
