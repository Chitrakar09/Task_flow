import type { LucideIcon } from "lucide-react";

export type StatTone = "brand" | "todo" | "ongoing" | "completed";

const tones: Record<StatTone, string> = {
  brand: "bg-brand/10 text-brand",
  todo: "bg-todo/10 text-todo",
  ongoing: "bg-ongoing/10 text-ongoing",
  completed: "bg-done/10 text-done",
};

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  tone: StatTone;
}

export function StatCard({ label, value, icon: Icon, tone }: StatCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 shadow-card">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <p className="text-2xl font-semibold leading-none text-ink">{value}</p>
        <p className="mt-1 text-sm text-muted">{label}</p>
      </div>
    </div>
  );
}
