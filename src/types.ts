import type { JournalCanvasData } from "../lib/localStorage";

export type Route = "/" | "/sign-in" | "/profile";
export type AuthMode = "sign-in" | "sign-up";
export type ProfileTab = "jots" | "journal";
export type Draft = {
  title: string;
  body: string;
  images: string[];
  shared: boolean;
  locked: boolean;
  password: string;
};

export type JournalDraft = {
  title: string;
  canvas: JournalCanvasData;
};

export type DragState = {
  id: string;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
};
