import { FormEvent, useState } from "react";
import { Plus, Send, X } from "lucide-react";
import { saveJot, type JotEntry } from "../../lib/localStorage";
import { emptyDraft } from "../constants";
import type { Draft } from "../types";

export function FloatingJotComposer({ onSaved }: { onSaved?: (entry: JotEntry) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft);

  const submitJot = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (!draft.body.trim() && !draft.title.trim()) return;

    const entry = saveJot({
      title: draft.title || "Jot",
      body: draft.body,
      images: [],
      kind: "jot",
      category: "thought",
      mood: "steady",
      visibility: draft.shared ? "public" : "private",
      locked: draft.locked && draft.password.trim().length > 0,
      password: draft.locked ? draft.password.trim() : undefined,
    });

    setDraft(emptyDraft);
    setOpen(false);
    onSaved?.(entry);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex w-[calc(100vw-40px)] max-w-md flex-col items-end gap-3">
      {open && (
        <form onSubmit={submitJot} className="glass-panel w-full p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--accent)]">Jot</p>
              <h2 className="text-xl font-semibold">What's on your mind?</h2>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="glass-button flex size-9 items-center justify-center">
              <X className="size-4" />
            </button>
          </div>
          <input value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} className="glass-input focus-ring mt-3 w-full px-4 py-3" placeholder="Jot title" />
          <textarea
            autoFocus
            value={draft.body}
            onChange={(event) => setDraft((current) => ({ ...current, body: event.target.value }))}
            className="glass-input focus-ring mt-3 min-h-28 w-full resize-none px-4 py-3 leading-7"
            placeholder="Thought, idea, link, reminder, emotion..."
          />
          <label className="mt-3 flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={draft.shared}
              onChange={(event) => setDraft((current) => ({ ...current, shared: event.target.checked, locked: event.target.checked ? false : current.locked }))}
              className="size-4 accent-[color:var(--accent)]"
            />
            Share this jot publicly
          </label>
          <label className="mt-3 flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={draft.locked}
              onChange={(event) => setDraft((current) => ({ ...current, locked: event.target.checked, shared: event.target.checked ? false : current.shared }))}
              className="size-4 accent-[color:var(--accent)]"
            />
            Password protect this jot
          </label>
          {draft.locked && <input required type="password" value={draft.password} onChange={(event) => setDraft((current) => ({ ...current, password: event.target.value }))} className="glass-input focus-ring mt-3 w-full px-4 py-3" placeholder="Jot password" />}
          <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--accent)] px-5 py-3 font-semibold text-white">
            Save jot <Send className="size-4" />
          </button>
        </form>
      )}
      <button onClick={() => setOpen((current) => !current)} className="floating-capture flex items-center gap-3 px-5 py-4 font-semibold text-white shadow-2xl">
        <Plus className="size-5" />
        Jot what's on your mind?
      </button>
    </div>
  );
}
