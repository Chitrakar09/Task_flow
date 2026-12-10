import { CalendarDays, CheckCircle2, Circle, Clock, MoreHorizontal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { formatDueDate } from "../../lib/format";
import { cn } from "../../lib/cn";
import type { Task,TaskStatus } from "../../utils/types/taskTypes";
import { PriorityBadge, StatusBadge } from "./Badges";

const statusIcons: Record<TaskStatus, { icon: LucideIcon; color: string }> = {
  todo: { icon: Circle, color: "text-todo" },
  ongoing: { icon: Clock, color: "text-ongoing" },
  completed: { icon: CheckCircle2, color: "text-done" },
};

interface TaskCardProps {
  task: Task;
  showDueDate?: boolean;
  /** Called when the "more" button is pressed. Wire this to your edit flow. */
  onEdit?: (task: Task) => void;
}

export function TaskCard({ task, showDueDate = true, onEdit }: TaskCardProps) {
  const { icon: StatusIcon, color } = statusIcons[task.status];
  const isCompleted = task.status === "completed";

  return (
    <article className="flex items-start gap-3 rounded-xl border border-line bg-white p-4 shadow-card transition-colors hover:bg-tint/50">
      <StatusIcon className={cn("mt-0.5 h-5 w-5 shrink-0", color)} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3 className={cn("truncate text-sm font-semibold", isCompleted ? "text-muted line-through" : "text-ink")}>
          {task.title}
        </h3>
        {task.description && <p className="mt-0.5 line-clamp-1 text-sm text-muted">{task.description}</p>}
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <PriorityBadge priority={task.priority} />
          <StatusBadge status={task.status} />
          {showDueDate && task.dueDate && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {formatDueDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onEdit?.(task)}
        aria-label={`Edit ${task.title}`}
        className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-tint hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}
