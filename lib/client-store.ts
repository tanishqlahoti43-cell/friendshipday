export type ClientUser = {
  id: string;
  username: string;
  displayName: string;
  role: "user" | "admin";
};

export type ClientConfession = {
  id: string;
  authorUserId: string;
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

const defaultUsers: ClientUser[] = [
  { id: "user-anushka", username: "Anushka@1", displayName: "Anushka", role: "user" },
  { id: "user-aaryan", username: "Aaryan@1", displayName: "Aaryan", role: "user" },
  { id: "user-deashna", username: "Deashna@1", displayName: "Deashna", role: "user" },
  { id: "user-keshav", username: "keshav@1", displayName: "keshav", role: "user" },
  { id: "user-ishaan", username: "Ishaan@1", displayName: "Ishaan", role: "user" },
  { id: "user-avinash", username: "Avinash baheti@1", displayName: "Avinash baheti", role: "user" },
  { id: "user-karan", username: "karan@1", displayName: "karan", role: "user" },
  { id: "user-kundan", username: "kundan partani@1", displayName: "kundan partani", role: "user" },
  { id: "user-madhav", username: "madhav mantri@1", displayName: "madhav mantri", role: "user" },
  { id: "user-mahika", username: "mahika didi@1", displayName: "mahika didi", role: "user" },
  { id: "user-mahima", username: "Mahima@1", displayName: "Mahima", role: "user" },
  { id: "user-mansi", username: "Mansi@1", displayName: "Mansi", role: "user" },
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
  { id: "user-chehak", username: "chehak@1", displayName: "chehak", role: "user" },
  { id: "user-mouli", username: "Mouli@1", displayName: "Mouli", role: "user" },
  { id: "user-drishti", username: "Drishti@1", displayName: "Drishti", role: "user" },
  { id: "user-sarthak", username: "Sarthak@1", displayName: "Sarthak", role: "user" },
  { id: "user-krishna", username: "Krishna@1", displayName: "krishna (kaju katli)", role: "user" },
  { id: "admin-root", username: "Admin@1", displayName: "Admin", role: "admin" },
];

export function isRevealDateReached() {
  return new Date() >= REVEAL_AT;
}

export function readClientStore(): ClientStoreData {
  if (typeof window === "undefined") {
    return {
      users: defaultUsers,
      confessions: [],
      settings: { revealMode: false, updatedAt: new Date().toISOString() },
    };
  }

  const saved = window.localStorage.getItem(CLIENT_STORAGE_KEY);
  if (!saved) {
    const initial: ClientStoreData = {
      users: defaultUsers,
      confessions: [],
      settings: { revealMode: false, updatedAt: new Date().toISOString() },
    };
    window.localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }

  try {
    return JSON.parse(saved) as ClientStoreData;
  } catch {
    const fallback: ClientStoreData = {
      users: defaultUsers,
      confessions: [],
      settings: { revealMode: false, updatedAt: new Date().toISOString() },
    };
    window.localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
}

export function writeClientStore(data: ClientStoreData) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify(data));
  }
}

export function getClientUserById(userId: string) {
  return readClientStore().users.find((user) => user.id === userId) ?? null;
}

export function getClientUsersForDashboard(currentUserId: string) {
  const store = readClientStore();
  const submitted = new Set(
    store.confessions.filter((entry) => entry.authorUserId === currentUserId).map((entry) => entry.targetUserId),
  );

  return store.users.filter(
    (user) => user.id !== currentUserId && user.role !== "admin" && !submitted.has(user.id),
  );
}

export function getClientConfessionsForUser(userId: string) {
  const store = readClientStore();
  const visible = store.settings.revealMode || isRevealDateReached();
  const list = store.confessions.filter((entry) => entry.targetUserId === userId);
  if (!visible) {
    return [];
  }
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getClientExistingConfession(authorUserId: string, targetUserId: string) {
  return readClientStore().confessions.find(
    (entry) => entry.authorUserId === authorUserId && entry.targetUserId === targetUserId,
  ) ?? null;
}

export function addClientConfession(authorUserId: string, targetUserId: string, text: string) {
  const store = readClientStore();

  const existing = store.confessions.find(
    (entry) => entry.authorUserId === authorUserId && entry.targetUserId === targetUserId,
  );

  if (existing) {
    existing.text = text;
    existing.createdAt = new Date().toISOString();
    writeClientStore(store);
    return existing;
  }

  const confession: ClientConfession = {
    id: `confession-${Date.now()}`,
    authorUserId,
    targetUserId,
    text,
    createdAt: new Date().toISOString(),
  };

  store.confessions = [...store.confessions, confession];
  writeClientStore(store);
  return confession;
}
