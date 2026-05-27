import { PointerEvent, useState, type Dispatch, type SetStateAction } from "react";
import { ImagePlus, Move, Palette, Type, X } from "lucide-react";
import type { JournalCanvasItem } from "../../lib/localStorage";
import { backgroundOptions } from "../constants";
import type { DragState, JournalDraft } from "../types";
import { readImageFiles } from "../utils/readImageFiles";

export function JournalCanvasEditor({
  draft,
  setDraft,
}: {
  draft: JournalDraft;
  setDraft: Dispatch<SetStateAction<JournalDraft>>;
}) {
  const [drag, setDrag] = useState<DragState | null>(null);

  const addText = () => {
    const item: JournalCanvasItem = {
      id: crypto.randomUUID(),
      type: "text",
      x: 16,
      y: 18,
      width: 32,
      height: 16,
      content: "Write here",
      color: "#111827",
      fontSize: 24,
    };
    setDraft((current) => ({ ...current, canvas: { ...current.canvas, items: [...current.canvas.items, item] } }));
  };

  const addImages = (files: FileList | null) => {
    readImageFiles(files, (images) => {
      const items: JournalCanvasItem[] = images.map((image, index) => ({
        id: crypto.randomUUID(),
        type: "image",
        x: 12 + index * 5,
        y: 20 + index * 5,
        width: 34,
        height: 26,
        content: image,
      }));
      setDraft((current) => ({ ...current, canvas: { ...current.canvas, items: [...current.canvas.items, ...items] } }));
    });
  };

  const updateItem = (id: string, updates: Partial<JournalCanvasItem>) => {
    setDraft((current) => ({
      ...current,
      canvas: {
        ...current.canvas,
        items: current.canvas.items.map((item) => (item.id === id ? { ...item, ...updates } : item)),
      },
    }));
  };

  const removeItem = (id: string) => {
    setDraft((current) => ({
      ...current,
      canvas: {
        ...current.canvas,
        items: current.canvas.items.filter((item) => item.id !== id),
      },
    }));
  };

  const startDrag = (event: PointerEvent<HTMLButtonElement>, item: JournalCanvasItem) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({
      id: item.id,
      startX: event.clientX,
      startY: event.clientY,
      originX: item.x,
      originY: item.y,
    });
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(88, Math.max(0, drag.originX + ((event.clientX - drag.startX) / rect.width) * 100));
    const y = Math.min(88, Math.max(0, drag.originY + ((event.clientY - drag.startY) / rect.height) * 100));
    updateItem(drag.id, { x, y });
  };

  return (
    <div className="journal-builder">
      <div className="journal-toolbar">
        <button type="button" onClick={addText} className="glass-button inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold">
          <Type className="size-4" />
          Text
        </button>
        <label className="glass-button inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold">
          <ImagePlus className="size-4" />
          Image
          <input multiple type="file" accept="image/*" onChange={(event) => addImages(event.target.files)} className="hidden" />
        </label>
        <div className="flex items-center gap-2">
          <Palette className="size-4 text-[color:var(--muted)]" />
          {backgroundOptions.map((background) => (
            <button
              type="button"
              key={background}
              onClick={() => setDraft((current) => ({ ...current, canvas: { ...current.canvas, background } }))}
              className={`background-swatch ${draft.canvas.background === background ? "background-swatch-active" : ""}`}
              style={{ background }}
              aria-label="Set journal background"
            />
          ))}
        </div>
      </div>

      <div className="journal-canvas" style={{ background: draft.canvas.background }} onPointerMove={moveDrag} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)}>
        {draft.canvas.items.map((item) => (
          <div
            key={item.id}
            className="journal-canvas-item"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              width: `${item.width}%`,
              height: `${item.height}%`,
            }}
          >
            <div className="journal-item-controls">
              <button type="button" onPointerDown={(event) => startDrag(event, item)} className="journal-item-button" aria-label="Move block">
                <Move className="size-3.5" />
              </button>
              <button type="button" onClick={() => removeItem(item.id)} className="journal-item-button" aria-label="Remove block">
                <X className="size-3.5" />
              </button>
            </div>
            {item.type === "text" ? (
              <textarea
                value={item.content}
                onChange={(event) => updateItem(item.id, { content: event.target.value })}
                className="journal-text-box"
                style={{ color: item.color, fontSize: item.fontSize }}
              />
            ) : (
              <img src={item.content} alt="" className="journal-image-box" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
