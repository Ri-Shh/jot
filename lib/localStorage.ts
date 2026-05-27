export interface UserProfile {
  name: string;
  email: string;
  bio: string;
  avatar?: string;
  links: string[];
  joinedAt: string;
}

export interface JournalCanvasItem {
  id: string;
  type: "text" | "image";
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  color?: string;
  fontSize?: number;
}

export interface JournalCanvasData {
  background: string;
  items: JournalCanvasItem[];
}

export interface JotEntry {
  id: string;
  title: string;
  body: string;
  images: string[];
  kind: "jot" | "journal";
  category: "thought" | "idea" | "link" | "reminder" | "emotion" | "journal";
  mood: "great" | "good" | "steady" | "low" | "heavy";
  visibility: "public" | "private";
  locked: boolean;
  password?: string;
  journalDate?: string;
  canvas?: JournalCanvasData;
  createdAt: string;
  updatedAt: string;
}

export type User = UserProfile;
export type Jot = JotEntry;

const USER_KEY = "jot.user";
const JOTS_KEY = "jot.entries";

const fallbackUser: UserProfile = {
  name: "Guest User",
  email: "guest@jot.app",
  bio: "Designing quieter days, sharper thoughts, and a life worth keeping track of.",
  links: ["https://jot.app/guest"],
  joinedAt: new Date().toISOString(),
};

const canUseStorage = () => typeof window !== "undefined";

const safeParse = <T>(value: string | null, fallback: T): T => {
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export const getUser = (): UserProfile => {
  if (!canUseStorage()) return fallbackUser;
  return safeParse<UserProfile>(localStorage.getItem(USER_KEY), fallbackUser);
};

export const saveUser = (user: UserProfile): void => {
  if (!canUseStorage()) return;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const createSession = (input: { name?: string; email: string }): UserProfile => {
  const existing = getUser();
  const user: UserProfile = {
    ...existing,
    name: input.name?.trim() || existing.name || input.email.split("@")[0],
    email: input.email,
    joinedAt: existing.joinedAt || new Date().toISOString(),
  };

  saveUser(user);
  return user;
};

export const getJots = (): JotEntry[] => {
  if (!canUseStorage()) return [];
  return safeParse<JotEntry[]>(localStorage.getItem(JOTS_KEY), []).map((entry) => ({
    ...entry,
    kind: entry.kind ?? (entry.visibility === "public" ? "journal" : "jot"),
    category: entry.category ?? (entry.visibility === "public" ? "journal" : "thought"),
    mood: entry.mood ?? "steady",
    locked: entry.locked ?? false,
    journalDate: entry.journalDate,
    canvas: entry.canvas,
  }));
};

export const saveJot = (
  jot: Partial<Omit<JotEntry, "id" | "createdAt" | "updatedAt">> & { title: string; content?: string }
): JotEntry => {
  const entries = getJots();
  const now = new Date().toISOString();
  const newJot: JotEntry = {
    id: crypto.randomUUID(),
    title: jot.title.trim() || "Untitled",
    body: jot.body ?? jot.content ?? "",
    images: jot.images ?? [],
    kind: jot.kind ?? "jot",
    category: jot.category ?? "thought",
    mood: jot.mood ?? "steady",
    visibility: jot.visibility ?? "private",
    locked: jot.locked ?? false,
    password: jot.password,
    journalDate: jot.journalDate,
    canvas: jot.canvas,
    createdAt: now,
    updatedAt: now,
  };

  localStorage.setItem(JOTS_KEY, JSON.stringify([newJot, ...entries]));
  return newJot;
};

export const updateJot = (
  id: string,
  updates: Partial<Omit<JotEntry, "id" | "createdAt">>
): void => {
  const entries = getJots().map((entry) =>
    entry.id === id ? { ...entry, ...updates, updatedAt: new Date().toISOString() } : entry
  );
  localStorage.setItem(JOTS_KEY, JSON.stringify(entries));
};

export const deleteJot = (id: string): void => {
  const entries = getJots().filter((entry) => entry.id !== id);
  localStorage.setItem(JOTS_KEY, JSON.stringify(entries));
};

export const getPublicJots = (): JotEntry[] => {
  return getJots().filter((entry) => entry.visibility === "public" && entry.kind === "jot");
};

export const getJotsByKind = (kind: JotEntry["kind"]): JotEntry[] => {
  return getJots().filter((entry) => entry.kind === kind);
};

export const getJournalForDate = (dateKey: string): JotEntry | undefined => {
  return getJots().find((entry) => entry.kind === "journal" && entry.journalDate === dateKey);
};
