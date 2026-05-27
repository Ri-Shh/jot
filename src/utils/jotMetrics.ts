import type { JournalCanvasData, JotEntry } from "../../lib/localStorage";
import { todayKey } from "../constants";

export function dateKeyFromIso(iso: string) {
  return new Date(iso).toISOString().slice(0, 10);
}

export function canvasText(canvas?: JournalCanvasData) {
  return (
    canvas?.items
    .filter((item) => item.type === "text")
    .map((item) => item.content)
    .join(" ")
      .trim() ?? ""
  );
}

export function getJournalStreak(journals: JotEntry[]) {
  const dates = new Set(journals.map((entry) => entry.journalDate ?? dateKeyFromIso(entry.createdAt)));
  let cursor = new Date(todayKey());
  let streak = 0;

  while (dates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

const getActivityLevel = (count: number) => {
  if (count >= 6) return 4;
  if (count >= 4) return 3;
  if (count >= 2) return 2;
  if (count === 1) return 1;
  return 0;
};

export function getMonthlyActivity(entries: JotEntry[]) {
  const monthMap = new Map<string, Map<string, number>>();

  entries.forEach((entry) => {
    if (entry.kind !== "jot" || entry.visibility !== "public") return;

    const dateKey = dateKeyFromIso(entry.createdAt);
    const monthKey = dateKey.slice(0, 7);
    const month = monthMap.get(monthKey) ?? new Map<string, number>();
    month.set(dateKey, (month.get(dateKey) ?? 0) + 1);
    monthMap.set(monthKey, month);
  });

  const start = new Date(todayKey());
  start.setMonth(start.getMonth() - 5, 1);

  return Array.from({ length: 6 }, (_, index) => {
    const monthDate = new Date(start);
    monthDate.setMonth(start.getMonth() + index, 1);
    const monthKey = monthDate.toISOString().slice(0, 7);
    const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
    const firstWeekday = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).getDay();
    const month = monthMap.get(monthKey);

    const cells: Array<{ key: string; label: string; level: number; count: number; empty?: boolean }> = [];
    for (let gap = 0; gap < firstWeekday; gap += 1) {
      cells.push({ key: `${monthKey}-gap-${gap}`, label: "", level: 0, count: 0, empty: true });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = `${monthKey}-${String(day).padStart(2, "0")}`;
      const count = month?.get(dateKey) ?? 0;
      cells.push({
        key: dateKey,
        label: monthDate.toLocaleDateString(undefined, { month: "short" }) + ` ${day}`,
        level: getActivityLevel(count),
        count,
      });
    }

    return {
      key: monthKey,
      label: monthDate.toLocaleDateString(undefined, { month: "long" }),
      cells,
    };
  }).reverse();
}
