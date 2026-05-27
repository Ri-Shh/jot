import type { JournalCanvasData, JotEntry } from "../lib/localStorage";
import type { Draft, JournalDraft } from "./types";

export const todayKey = () => new Date().toISOString().slice(0, 10);

export const emptyCanvas = (): JournalCanvasData => ({
  background: "linear-gradient(135deg, #fff7ed 0%, #fdf2f8 45%, #ecfeff 100%)",
  items: [],
});

export const emptyJournalDraft = (): JournalDraft => ({
  title: "Today's journal",
  canvas: emptyCanvas(),
});

export const emptyDraft: Draft = {
  title: "",
  body: "",
  images: [],
  shared: false,
  locked: false,
  password: "",
};

export const seedPosts: JotEntry[] = [
  {
    id: "seed-1",
    title: "A softer place to drop the thought",
    body: "Jot is becoming fast capture first: thoughts, links, reminders, and emotions saved before they vanish.",
    images: [],
    kind: "jot",
    category: "thought",
    mood: "good",
    visibility: "public",
    locked: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "seed-2",
    title: "Journal stays private now",
    body: "Daily journals live in the profile only, with one private entry per day and a streak that rewards showing up.",
    images: [],
    kind: "jot",
    category: "idea",
    mood: "steady",
    visibility: "public",
    locked: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const backgroundOptions = [
  "linear-gradient(135deg, #fff7ed 0%, #fdf2f8 45%, #ecfeff 100%)",
  "linear-gradient(135deg, #e0f2fe 0%, #f0fdf4 48%, #fef9c3 100%)",
  "linear-gradient(135deg, #111827 0%, #312e81 52%, #0f766e 100%)",
  "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
  "#fffaf0",
  "#10131f",
];
