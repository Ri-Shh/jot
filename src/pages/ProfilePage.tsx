import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Flame,
  Globe2,
  ImagePlus,
  KeyRound,
  Lock,
  Maximize2,
  Minimize2,
  Moon,
  Pencil,
  Plus,
  Send,
  Share2,
  Sun,
  Trash2,
  X
} from "lucide-react";
import {
  deleteJot,
  getJots,
  getJournalForDate,
  getUser,
  saveJot,
  saveUser,
  updateJot,
  type JotEntry,
  type UserProfile,
} from "../../lib/localStorage";
import { backgroundOptions, emptyCanvas, emptyDraft, emptyJournalDraft, todayKey } from "../constants";
import type { Draft, JournalDraft, ProfileTab, Route } from "../types";
import { canvasText, getJournalStreak, getMonthlyActivity } from "../utils/jotMetrics";
import { readImageFiles } from "../utils/readImageFiles";
import { JournalCanvasEditor } from "../components/JournalCanvasEditor";
import { Modal } from "../components/Modal";
import { NavLink } from "../components/NavLink";

export function ProfilePage({ navigate, theme, toggleTheme }: { navigate: (route: Route) => void; theme: "light" | "dark"; toggleTheme: () => void }) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("jots");
  const [jotView, setJotView] = useState<"public" | "private">("public");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [profileDraft, setProfileDraft] = useState({ name: "", bio: "" });
  const [entries, setEntries] = useState<JotEntry[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingJotId, setEditingJotId] = useState<string | null>(null);
  const [journalDraft, setJournalDraft] = useState<JournalDraft>(emptyJournalDraft);
  const [editingJournalId, setEditingJournalId] = useState<string | null>(null);
  const [journalShareOnSave, setJournalShareOnSave] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [journalModalOpen, setJournalModalOpen] = useState(false);
  const [sharedJournalsOpen, setSharedJournalsOpen] = useState(false);
  const [expandedPanel, setExpandedPanel] = useState<"composer" | "feed" | null>(null);
  const [unlockTarget, setUnlockTarget] = useState<JotEntry | null>(null);
  const [unlockPassword, setUnlockPassword] = useState("");
  const [unlockError, setUnlockError] = useState("");
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());

  useEffect(() => {
    const savedUser = getUser();
    const savedEntries = getJots();
    const existingToday = getJournalForDate(todayKey());
    setUser(savedUser);
    setProfileDraft({ name: savedUser.name, bio: savedUser.bio });
    setEntries(savedEntries);
    if (existingToday) {
      setJournalDraft({
        title: existingToday.title,
        canvas: existingToday.canvas ?? {
          ...emptyCanvas(),
          items: existingToday.body
            ? [
                {
                  id: crypto.randomUUID(),
                  type: "text",
                  x: 12,
                  y: 16,
                  width: 46,
                  height: 22,
                  content: existingToday.body,
                  color: "#111827",
                  fontSize: 22,
                },
              ]
            : [],
        },
      });
    }
  }, []);

  const jots = useMemo(() => entries.filter((entry) => entry.kind === "jot"), [entries]);
  const journals = useMemo(() => entries.filter((entry) => entry.kind === "journal"), [entries]);
  const todayJournal = useMemo(() => journals.find((entry) => entry.journalDate === todayKey()), [journals]);
  const privateJots = useMemo(() => jots.filter((entry) => entry.visibility === "private"), [jots]);
  const publicJots = useMemo(() => jots.filter((entry) => entry.visibility === "public"), [jots]);
  const displayedJots = jotView === "public" ? publicJots : privateJots;
  const sharedJournals = useMemo(() => journals.filter((entry) => entry.visibility === "public"), [journals]);
  const editingJournal = useMemo(() => journals.find((entry) => entry.id === editingJournalId), [editingJournalId, journals]);
  const streak = useMemo(() => getJournalStreak(journals), [journals]);
  const monthlyActivity = useMemo(() => getMonthlyActivity(entries), [entries]);

  const updateUser = (updates: Partial<UserProfile>) => {
    if (!user) return;
    const next = { ...user, ...updates };
    setUser(next);
    saveUser(next);
  };

  const openProfileEditor = () => {
    if (!user) return;
    setProfileDraft({ name: user.name, bio: user.bio });
    setProfileModalOpen(true);
  };

  const saveProfileEditor = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateUser({ name: profileDraft.name.trim() || user?.name || "Guest User", bio: profileDraft.bio });
    setProfileModalOpen(false);
  };

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    readImageFiles(event.target.files, ([avatar]) => {
      if (avatar) updateUser({ avatar });
    });
  };

  const handleDraftImages = (event: ChangeEvent<HTMLInputElement>) => {
    readImageFiles(event.target.files, (images) => {
      setDraft((current) => ({ ...current, images: [...current.images, ...images].slice(0, 4) }));
    });
  };

  const resetJotDraft = () => {
    setDraft(emptyDraft);
    setEditingJotId(null);
  };

  const editPrivateJot = (entry: JotEntry) => {
    if (entry.visibility === "public") return;
    setJotView("private");
    setDraft({
      title: entry.title,
      body: entry.body,
      images: entry.images,
      shared: false,
      locked: entry.locked,
      password: entry.password ?? "",
    });
    setEditingJotId(entry.id);
  };

  const saveQuickJot = () => {
    if (!draft.title.trim() && !draft.body.trim() && draft.images.length === 0) return;

    if (editingJotId) {
      updateJot(editingJotId, {
        title: draft.title || "Jot",
        body: draft.body,
        images: draft.images,
        category: "thought",
        mood: "steady",
        visibility: draft.shared ? "public" : "private",
        locked: draft.shared ? false : draft.locked && draft.password.trim().length > 0,
        password: draft.shared || !draft.locked ? undefined : draft.password.trim(),
      });
      setEntries((current) =>
        current.map((entry) =>
          entry.id === editingJotId
            ? {
                ...entry,
                title: draft.title || "Jot",
                body: draft.body,
                images: draft.images,
                category: "thought",
                mood: "steady",
                visibility: draft.shared ? "public" : "private",
                locked: draft.shared ? false : draft.locked && draft.password.trim().length > 0,
                password: draft.shared || !draft.locked ? undefined : draft.password.trim(),
                updatedAt: new Date().toISOString(),
              }
            : entry
        )
      );
      resetJotDraft();
      return;
    }

    const entry = saveJot({
      title: draft.title || "Jot",
      body: draft.body,
      images: draft.images,
      kind: "jot",
      category: "thought",
      mood: "steady",
      visibility: draft.shared ? "public" : "private",
      locked: draft.locked && draft.password.trim().length > 0,
      password: draft.locked ? draft.password.trim() : undefined,
    });
    setEntries((current) => [entry, ...current]);
    resetJotDraft();
  };

  const shareJot = (entry: JotEntry) => {
    if (entry.visibility === "public") return;
    updateJot(entry.id, { visibility: "public", locked: false, password: undefined });
    setEntries((current) =>
      current.map((item) =>
        item.id === entry.id
          ? { ...item, visibility: "public", locked: false, password: undefined, updatedAt: new Date().toISOString() }
          : item
      )
    );
    if (editingJotId === entry.id) resetJotDraft();
  };

  const openJournalCanvas = (entry?: JotEntry) => {
    const target = entry ?? todayJournal;

    if (target?.visibility === "public") return;

    if (target) {
      setJournalDraft({
        title: target.title,
        canvas: target.canvas ?? {
          ...emptyCanvas(),
          items: target.body
            ? [
                {
                  id: crypto.randomUUID(),
                  type: "text",
                  x: 12,
                  y: 16,
                  width: 46,
                  height: 22,
                  content: target.body,
                  color: "#111827",
                  fontSize: 22,
                },
              ]
            : [],
        },
      });
      setEditingJournalId(target.id);
    } else {
      setJournalDraft(emptyJournalDraft());
      setEditingJournalId(null);
    }
    setJournalShareOnSave(false);
    setJournalModalOpen(true);
  };

  const saveJournal = () => {
    const body = canvasText(journalDraft.canvas);
    const target = editingJournal ?? todayJournal;
    const date = target?.journalDate ?? todayKey();

    if (target) {
      if (target.visibility === "public") {
        setJournalModalOpen(false);
        return;
      }

      updateJot(target.id, {
        title: journalDraft.title || "Today's journal",
        body,
        images: journalDraft.canvas.items.filter((item) => item.type === "image").map((item) => item.content),
        mood: "steady",
        category: "journal",
        visibility: journalShareOnSave ? "public" : "private",
        kind: "journal",
        journalDate: date,
        canvas: journalDraft.canvas,
      });
      setEntries((current) =>
        current.map((entry) =>
          entry.id === target.id
            ? {
                ...entry,
                title: journalDraft.title || "Today's journal",
                body,
                images: journalDraft.canvas.items.filter((item) => item.type === "image").map((item) => item.content),
                mood: "steady",
                category: "journal",
                kind: "journal",
                visibility: journalShareOnSave ? "public" : "private",
                journalDate: date,
                canvas: journalDraft.canvas,
                updatedAt: new Date().toISOString(),
              }
            : entry
        )
      );
      setJournalModalOpen(false);
      setEditingJournalId(null);
      setJournalShareOnSave(false);
      return;
    }

    const entry = saveJot({
      title: journalDraft.title || "Today's journal",
      body,
      images: journalDraft.canvas.items.filter((item) => item.type === "image").map((item) => item.content),
      kind: "journal",
      category: "journal",
      mood: "steady",
      visibility: journalShareOnSave ? "public" : "private",
      locked: false,
      journalDate: date,
      canvas: journalDraft.canvas,
    });
    setEntries((current) => [entry, ...current]);
    setJournalModalOpen(false);
    setJournalShareOnSave(false);
  };

  const removeEntry = (id: string) => {
    deleteJot(id);
    setEntries((current) => current.filter((entry) => entry.id !== id));
    setUnlocked((current) => {
      const next = new Set(current);
      next.delete(id);
      return next;
    });
  };

  const shareJournal = (entry: JotEntry) => {
    if (entry.kind !== "journal" || entry.visibility === "public") return;
    updateJot(entry.id, { visibility: "public" });
    setEntries((current) =>
      current.map((item) =>
        item.id === entry.id ? { ...item, visibility: "public", updatedAt: new Date().toISOString() } : item
      )
    );
    if (editingJournalId === entry.id || todayJournal?.id === entry.id) {
      setJournalModalOpen(false);
      setEditingJournalId(null);
    }
  };

  const tryUnlock = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!unlockTarget) return;
    if (unlockPassword !== unlockTarget.password) {
      setUnlockError("That password did not match.");
      return;
    }
    setUnlocked((current) => new Set(current).add(unlockTarget.id));
    setUnlockTarget(null);
    setUnlockPassword("");
    setUnlockError("");
  };

  if (!user) return <main className="app-shell" />;

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="app-shell px-4 py-5 sm:px-6 lg:px-8">
      <nav className="glass-nav sticky top-5 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <NavLink to="/" navigate={navigate} className="flex items-center gap-2 text-sm font-medium">
          <ArrowLeft className="size-4" />
          Home
        </NavLink>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="glass-button flex size-11 items-center justify-center" aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <NavLink to="/sign-in" navigate={navigate} className="glass-button px-5 py-3 text-sm font-medium">
            Create Jot Account
          </NavLink>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 py-8 lg:grid-cols-[380px_1fr]">
        <aside className="glass-panel h-fit p-5">
          <div className="relative mx-auto size-36">
            <button
              type="button"
              onClick={() => sharedJournals.length > 0 && setSharedJournalsOpen(true)}
              className={`profile-avatar-button flex size-36 overflow-hidden rounded-full border border-white/50 bg-[color:var(--accent)] text-4xl font-semibold text-white shadow-2xl dark:border-white/10 ${sharedJournals.length > 0 ? "profile-avatar-shared" : ""}`}
              aria-label="Open shared journals"
            >
              {user.avatar ? <img src={user.avatar} alt="" className="h-full w-full object-cover" /> : <span className="m-auto">{initials}</span>}
            </button>
            <label className="glass-button absolute bottom-1 right-1 flex size-11 items-center justify-center">
              <Camera className="size-5" />
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
            </label>
          </div>

          <div className="mt-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[color:var(--muted)]">User name</p>
                <h2 className="mt-1 text-3xl font-semibold">{user.name}</h2>
              </div>
              <button onClick={openProfileEditor} className="glass-button flex size-10 items-center justify-center" aria-label="Edit profile">
                <Pencil className="size-4" />
              </button>
            </div>
            <div>
              <p className="text-sm font-medium text-[color:var(--muted)]">About</p>
              <p className="mt-2 rounded-[18px] border border-white/30 bg-white/10 px-4 py-4 leading-7 dark:border-white/10 dark:bg-white/5">{user.bio}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="glass-card p-4">
              <div className="text-2xl font-semibold">{publicJots.length}</div>
              <div className="text-xs text-[color:var(--muted)]">Jots shared</div>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-2xl font-semibold">
                {streak} <Flame className="size-5 text-[color:var(--gold)]" />
              </div>
              <div className="text-xs text-[color:var(--muted)]">Journal streak</div>
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-[color:var(--muted)]">Activity</p>
                <h3 className="text-xl font-semibold">Track your jots</h3>
              </div>
              <div className="activity-mini-scale" />
            </div>
            <div className="monthly-carousel">
              {monthlyActivity.map((month) => (
                <div key={month.key} className="month-card">
                  <div className="mb-3 text-sm font-semibold">{month.label}</div>
                  <div className="month-grid">
                    {month.cells.map((day) => (
                      <span key={day.key} title={day.empty ? "" : `${day.label}: ${day.count} shared jots`} className={`month-cell activity-level-${day.empty ? "empty" : day.level}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <section className="glass-panel p-4 sm:p-5">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-[color:var(--muted)]">Hola!</p>
              <h1 className="text-3xl font-semibold">Capture your thought before it fades</h1>
            </div>
            <div className="glass-card grid grid-cols-2 gap-1 p-1">
              {(["jots", "journal"] as ProfileTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setExpandedPanel(null);
                  }}
                  className={`rounded-full px-4 py-3 text-sm font-semibold ${activeTab === tab ? "bg-foreground text-background" : "text-[color:var(--muted)]"}`}
                >
                  {tab === "jots" ? "Jots" : "Journals"}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "jots" && (
            <div className={`jot-workspace ${expandedPanel ? "jot-workspace-expanded" : ""}`}>
              {expandedPanel !== "feed" && (
                <div className={`glass-card jot-panel p-4 ${expandedPanel === "composer" ? "jot-panel-full" : ""}`}>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[color:var(--muted)]">{editingJotId ? "Editing private jot" : "Editor"}</p>
                      <h2 className="text-xl font-semibold">{editingJotId ? "Refine before sharing" : "Create a jot"}</h2>
                    </div>
                    <button type="button" onClick={() => setExpandedPanel(expandedPanel === "composer" ? null : "composer")} className="glass-button flex size-10 items-center justify-center" aria-label="Toggle editor full view">
                      {expandedPanel === "composer" ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
                    </button>
                  </div>
                  <input value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} className="mb-3 w-full bg-transparent text-3xl font-semibold outline-none placeholder:text-[color:var(--muted)]" placeholder="Jot title" />
                  <textarea value={draft.body} onChange={(event) => setDraft((current) => ({ ...current, body: event.target.value }))} className="editor-surface glass-input focus-ring w-full px-4 py-4 leading-7" placeholder="What's on your mind?" />
                  {draft.images.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {draft.images.map((image) => (
                        <img key={image} src={image} alt="" className="h-36 w-full rounded-2xl object-cover" />
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex flex-col gap-3">
                    <label className="flex items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={draft.shared}
                        onChange={(event) => setDraft((current) => ({ ...current, shared: event.target.checked, locked: event.target.checked ? false : current.locked }))}
                        className="size-4 accent-[color:var(--accent)]"
                      />
                      Share publicly now
                    </label>
                    <label className="flex items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={draft.locked}
                        onChange={(event) => setDraft((current) => ({ ...current, locked: event.target.checked, shared: event.target.checked ? false : current.shared }))}
                        className="size-4 accent-[color:var(--accent)]"
                      />
                      Password protect this jot
                    </label>
                    {draft.locked && <input value={draft.password} onChange={(event) => setDraft((current) => ({ ...current, password: event.target.value }))} type="password" className="glass-input focus-ring w-full px-4 py-3" placeholder="Password required to reveal it later" />}
                  </div>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <label className="glass-button inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold">
                      <ImagePlus className="size-4" />
                      Add images
                      <input multiple type="file" accept="image/*" onChange={handleDraftImages} className="hidden" />
                    </label>
                    <button onClick={saveQuickJot} className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-5 py-3 font-semibold text-white">
                      {editingJotId ? "Save changes" : "Save jot"} <Plus className="size-4" />
                    </button>
                    {editingJotId && (
                      <button type="button" onClick={resetJotDraft} className="glass-button inline-flex items-center justify-center px-5 py-3 text-sm font-semibold">
                            <X size={18} />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {expandedPanel !== "composer" && (
                <div className={`glass-card jot-panel p-4 ${expandedPanel === "feed" ? "jot-panel-full" : ""}`}>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[color:var(--muted)]">Jots</p>
                      <h2 className="text-xl font-semibold">{jotView === "public" ? "Main feed" : "Private jots"}</h2>
                    </div>
                    <button type="button" onClick={() => setExpandedPanel(expandedPanel === "feed" ? null : "feed")} className="glass-button flex size-10 items-center justify-center" aria-label="Toggle jots list full view">
                      {expandedPanel === "feed" ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
                    </button>
                  </div>
                  <div className="mb-4 glass-card grid grid-cols-2 gap-1 p-1">
                    {[
                      { value: "public", label: "Main feed" },
                      { value: "private", label: "Private" },
                    ].map((tab) => (
                      <button
                        key={tab.value}
                        type="button"
                        onClick={() => setJotView(tab.value as "public" | "private")}
                        className={`rounded-full px-4 py-2.5 text-sm font-semibold ${jotView === tab.value ? "bg-foreground text-background" : "text-[color:var(--muted)]"}`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <div className="jot-scroll-list space-y-3">
                    {displayedJots.map((entry) => {
                      const lockedEntry = entry.visibility === "private" && entry.locked && !unlocked.has(entry.id);
                      return (
                        <article key={entry.id} onClick={() => lockedEntry && setUnlockTarget(entry)} className={`glass-card p-4 ${lockedEntry ? "locked-jot-card cursor-pointer" : ""}`}>
                          <div className={lockedEntry ? "locked-jot-content" : ""}>
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h2 className="text-lg font-semibold">{entry.title}</h2>
                                <p className="mt-1 text-xs text-[color:var(--muted)]">{new Date(entry.updatedAt).toLocaleString()}</p>
                              </div>
                              <button
                                onClick={(event) => {
                                  event.stopPropagation();
                                  removeEntry(entry.id);
                                }}
                                className="glass-button flex size-9 items-center justify-center"
                                aria-label="Delete jot"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </div>
                            <p className={`${entry.visibility === "public" ? "" : "line-clamp-4"} mt-3 leading-7 text-[color:var(--muted)]`}>{entry.body}</p>
                            {entry.images.length > 0 && (
                              <div className={entry.visibility === "public" ? "mt-3 grid grid-cols-2 gap-2" : "mt-3 flex gap-2 overflow-hidden"}>
                                {entry.images.slice(0, entry.visibility === "public" ? 4 : 3).map((image) => (
                                  <img key={image} src={image} alt="" className={entry.visibility === "public" ? "h-28 w-full rounded-xl object-cover" : "size-16 rounded-xl object-cover"} />
                                ))}
                              </div>
                            )}
                            {entry.visibility === "private" && (
                              <div className="mt-4 flex flex-wrap gap-2">
                                <button type="button" onClick={() => editPrivateJot(entry)} className="glass-button inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold">
                                  <Pencil className="size-3.5" />
                                </button>
                                <button type="button" onClick={() => shareJot(entry)} className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-4 py-2 text-xs font-semibold text-white">
                                  <Send className="size-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                          {lockedEntry && (
                            <div className="locked-jot-overlay">
                              <Lock className="size-8" />
                              <span>Unlock jot</span>
                            </div>
                          )}
                        </article>
                      );
                    })}
                    {displayedJots.length === 0 && (
                      <div className="glass-card p-8 text-center text-[color:var(--muted)]">
                        {jotView === "public" ? "No shared jots yet. Shared jots appear here." : "No private jots yet. Draft the first one."}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "journal" && (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.9fr_1fr]">
              <div className="journal-launch-panel">
                <div>
                  <h2 className="mt-5 max-w-md text-4xl font-semibold leading-tight">{todayJournal ? "Your journal is ready to refine." : "Let's journal today's highlights"}</h2>
                  <p className="mt-4 max-w-md leading-7 text-[color:var(--muted)]">Add movable text blocks, images, and a background. You still get one private journal per day.</p>
                </div>
                <button disabled={todayJournal?.visibility === "public"} onClick={() => openJournalCanvas()} className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-6 py-4 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
                  {todayJournal?.visibility === "public" ? "Today's journal is shared" : todayJournal ? "Open journal" : "Create journal"}
                  <ArrowRight className="size-4" />
                </button>
              </div>

              <div className="journal-timeline">
                {journals.map((entry) => (
                  <article key={entry.id} className="journal-timeline-item glass-card overflow-hidden p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-foreground/10 px-3 py-1 text-xs font-semibold text-[color:var(--muted)] dark:bg-white/10">
                          {entry.visibility === "public" ? <Globe2 className="size-3" /> : <Lock className="size-3" />}
                          {entry.journalDate}
                        </div>
                        <h2 className="text-lg font-semibold">{entry.title}</h2>
                        <p className="mt-1 text-xs text-[color:var(--muted)]">{new Date(entry.updatedAt).toLocaleString()}</p>
                      </div>
                      <div className="flex gap-2">
                        {entry.visibility === "private" && (
                          <>
                            <button onClick={() => shareJournal(entry)} className="glass-button flex size-9 items-center justify-center" aria-label="Share journal">
                              <Share2 className="size-4" />
                            </button>
                            <button onClick={() => openJournalCanvas(entry)} className="glass-button flex size-9 items-center justify-center" aria-label="Edit journal">
                              <Pencil className="size-4" />
                            </button>
                          </>
                        )}
                        <button onClick={() => removeEntry(entry.id)} className="glass-button flex size-9 items-center justify-center" aria-label="Delete entry">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                    <div className="journal-preview mt-4" style={{ background: entry.canvas?.background ?? backgroundOptions[0] }}>
                      {(entry.canvas?.items ?? []).slice(0, 3).map((item) =>
                        item.type === "image" ? (
                          <img key={item.id} src={item.content} alt="" className="journal-preview-image" style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.width}%`, height: `${item.height}%` }} />
                        ) : (
                          <span key={item.id} className="journal-preview-text" style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.width}%`, color: item.color }}>
                            {item.content}
                          </span>
                        )
                      )}
                    </div>
                  </article>
                ))}
                {journals.length === 0 && <div className="glass-card p-8 text-center text-[color:var(--muted)]">No journals yet. Create one today to start a streak.</div>}
              </div>
            </div>
          )}
        </section>
      </section>

      {profileModalOpen && (
        <Modal onClose={() => setProfileModalOpen(false)}>
          <form onSubmit={saveProfileEditor} className="p-6 sm:p-8">
            <p className="text-sm text-[color:var(--muted)]">Profile</p>
            <h2 className="mt-1 text-3xl font-semibold">Edit profile</h2>
            <label className="mt-6 block">
              <span className="mb-2 block text-sm font-medium">User name</span>
              <input value={profileDraft.name} onChange={(event) => setProfileDraft((current) => ({ ...current, name: event.target.value }))} className="glass-input focus-ring w-full px-4 py-3" />
            </label>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium">About</span>
              <textarea value={profileDraft.bio} onChange={(event) => setProfileDraft((current) => ({ ...current, bio: event.target.value }))} className="glass-input focus-ring min-h-36 w-full resize-none px-4 py-3 leading-7" />
            </label>
            <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-5 py-3 font-semibold text-white">
              Save changes <CheckCircle2 className="size-4" />
            </button>
          </form>
        </Modal>
      )}

      {unlockTarget && (
        <Modal
          onClose={() => {
            setUnlockTarget(null);
            setUnlockPassword("");
            setUnlockError("");
          }}
        >
          <form onSubmit={tryUnlock} className="p-6 sm:p-8">
            <div className="flex size-14 items-center justify-center rounded-full bg-foreground text-background">
              <Lock className="size-6" />
            </div>
            <h2 className="mt-5 text-3xl font-semibold">Unlock jot</h2>
            <p className="mt-2 text-[color:var(--muted)]">Enter the password to reveal this protected jot.</p>
            <input autoFocus type="password" value={unlockPassword} onChange={(event) => setUnlockPassword(event.target.value)} className="glass-input focus-ring mt-5 w-full px-4 py-3" placeholder="Password" />
            {unlockError && <p className="mt-3 text-sm text-rose-400">{unlockError}</p>}
            <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-5 py-3 font-semibold text-white">
              Unlock <KeyRound className="size-4" />
            </button>
          </form>
        </Modal>
      )}

      {journalModalOpen && (
        <Modal
          wide
          onClose={() => {
            setJournalModalOpen(false);
            setEditingJournalId(null);
            setJournalShareOnSave(false);
          }}
        >
          <div className="p-4 sm:p-6">
            <div className="mb-4 flex flex-col gap-4 pr-12 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm text-[color:var(--muted)]">Journal canvas</p>
                <input value={journalDraft.title} onChange={(event) => setJournalDraft((current) => ({ ...current, title: event.target.value }))} className="mt-1 w-full bg-transparent text-3xl font-semibold outline-none placeholder:text-[color:var(--muted)]" placeholder="Today's journal" />
              </div>
            </div>
            <JournalCanvasEditor draft={journalDraft} setDraft={setJournalDraft} />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex items-center gap-3 text-sm">
                <input type="checkbox" checked={journalShareOnSave} onChange={(event) => setJournalShareOnSave(event.target.checked)} className="size-4 accent-[color:var(--accent)]" />
                Share publicly after saving
              </label>
              <button onClick={saveJournal} className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-6 py-4 font-semibold text-white">
                Save journal <Send className="size-4" />
              </button>
            </div>
          </div>
        </Modal>
      )}

      {sharedJournalsOpen && (
        <Modal wide onClose={() => setSharedJournalsOpen(false)}>
          <div className="p-6 sm:p-8">
            <p className="text-sm text-[color:var(--muted)]">Shared journals</p>
            <h2 className="mt-1 text-3xl font-semibold">Journal timeline</h2>
            <div className="journal-timeline mt-6">
              {sharedJournals.map((entry) => (
                <article key={entry.id} className="journal-timeline-item glass-card overflow-hidden p-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-foreground/10 px-3 py-1 text-xs font-semibold text-[color:var(--muted)] dark:bg-white/10">
                        <Globe2 className="size-3" />
                        {entry.journalDate}
                      </div>
                      <h3 className="text-xl font-semibold">{entry.title}</h3>
                    </div>
                    <button onClick={() => removeEntry(entry.id)} className="glass-button flex size-9 items-center justify-center" aria-label="Delete shared journal">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  <div className="journal-preview" style={{ background: entry.canvas?.background ?? backgroundOptions[0] }}>
                    {(entry.canvas?.items ?? []).slice(0, 4).map((item) =>
                      item.type === "image" ? (
                        <img key={item.id} src={item.content} alt="" className="journal-preview-image" style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.width}%`, height: `${item.height}%` }} />
                      ) : (
                        <span key={item.id} className="journal-preview-text" style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.width}%`, color: item.color }}>
                          {item.content}
                        </span>
                      )
                    )}
                  </div>
                </article>
              ))}
              {sharedJournals.length === 0 && <div className="glass-card p-8 text-center text-[color:var(--muted)]">No shared journals yet.</div>}
            </div>
          </div>
        </Modal>
      )}
    </main>
  );
}
