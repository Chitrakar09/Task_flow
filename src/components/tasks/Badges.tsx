import { Flag } from "lucide-react";
import { priorityConfig, statusConfig } from "../../lib/taskConfig";
import { cn } from "../../lib/cn";
import type { TaskPriority, TaskStatus } from "../../types/task";

const base = "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium";

export function StatusBadge({ status }: { status: TaskStatus }) {
  const { label, badge } = statusConfig[status];
  return <span className={cn(base, badge)}>{label}</span>;
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const { label, badge } = priorityConfig[priority];
  return (
    <span className={cn(base, badge)}>
      <Flag className="h-3 w-3" aria-hidden="true" />
      {label}
    </span>
  );
}
