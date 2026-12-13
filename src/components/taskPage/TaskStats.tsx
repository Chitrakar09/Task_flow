import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/cn";
import type { StatKey } from "../../utils/types/taskListTypes";
import { StatCard, type StatTone } from "../dashboard/StatCard";

interface StatDefinition {
  key: StatKey;
  label: string;
  icon: LucideIcon;
  tone: StatTone;
}

interface TaskStatsProps {
  definitions: StatDefinition[];
  values: Partial<Record<StatKey, number>>;
}

export default function TaskStats({ definitions, values }: TaskStatsProps) {
  const isOdd = definitions.length % 2 === 1;
  return (
    <section aria-label="Task statistics" className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {definitions.map((stat, index) => (
        <div
          key={stat.key}
          // On phones an odd last card spans both columns so it doesn't sit alone.
          className={cn(isOdd && index === definitions.length - 1 && "col-span-2 md:col-span-1")}
        >
          <StatCard label={stat.label} value={values[stat.key] ?? 0} icon={stat.icon} tone={stat.tone} />
        </div>
      ))}
    </section>
  );
}