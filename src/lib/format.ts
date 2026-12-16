/** "Monday, December 8" */
export function formatLongDate(date: Date): string {
  return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

export function getGreeting(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** Turns "2026-12-08" into "Today", "Tomorrow" or "Thu, Dec 10". */
/** Accepts "2026-12-08" or "2026-12-08T10:30:00.000Z". */
export function formatDueDate(iso: string): string {
  if (!iso) return "";

  const datePart = iso.split("T")[0];
  const [y, m, d] = datePart.split("-").map(Number);

  const due = new Date(y, m - 1, d);

  if (
    Number.isNaN(due.getTime()) ||
    due.getFullYear() !== y ||
    due.getMonth() !== m - 1 ||
    due.getDate() !== d
  ) {
    return "";
  }

  const now = new Date();
  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const diff = Math.round(
    (due.getTime() - today.getTime()) / 86_400_000
  );

  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";

  return due.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
