import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  MoreHorizontal,
  Pencil,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../lib/cn";
import type { TaskPageType } from "../../utils/types/taskListTypes";
import type { Task, TaskStatus } from "../../utils/types/taskTypes";
import { useEffect, useRef, useState } from "react";
import { formatDueDate } from "../../lib/format";
import { useTask } from "../../contexts/taskContext";
import { PriorityBadge, StatusBadge } from "../dashboard/tasks/Badges";

interface TaskDueDateProps {
  task: Task;
  page: TaskPageType;
}

/** Whole days between today and an ISO date. Negative = in the past. */
export function daysFromToday(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round(
    (new Date(y, m - 1, d).getTime() - today.getTime()) / 86_400_000,
  );
}

/** "Dec 8" */
export function formatShortDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

const statusIcons: Record<TaskStatus, { icon: LucideIcon; color: string }> = {
  todo: { icon: Circle, color: "text-todo" },
  ongoing: { icon: Clock, color: "text-ongoing" },
  completed: { icon: CheckCircle2, color: "text-done" },
};

/** Due date text. Overdue gets a subtle warning, today is highlighted. */
function TaskDueDate({ task, page }: TaskDueDateProps) {
  const base = "inline-flex items-center gap-1.5 text-xs font-medium";

  // Completed page: show when it was finished (updatedAt stands in for that).
  if (task.status === "completed") {
    return (
      <span
        className={cn(base, "text-done")}
        title={
          task.dueDate ? `Due ${formatShortDate(task.dueDate)}` : "No due date"
        }
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Completed {formatDueDate(task.completedAt)}
      </span>
    );
  }

  if (!task.dueDate) {
    return (
      <span className={cn(base, "text-muted")}>
        <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        No due date
      </span>
    );
  }

  const days = daysFromToday(task.dueDate);
// why (&& task.status !== "completed") not required in if statement? because we already mentioned in line 55 if task.status===completed then do that. so no point to check if status is not completed. it can only be todo or ongoing.
  if (days < 0) {
    const overdueDays = Math.abs(days);
    return (
      <span className={cn(base, "text-danger")}>
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {formatShortDate(task.dueDate)} · {overdueDays}d overdue
      </span>
    );
  }

  return (
    <span className={cn(base, days === 0 ? "text-brand" : "text-muted")}>
      <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {formatDueDate(task.dueDate)}
    </span>
  );
}

interface TaskRowProps {
  task: Task;
  page: TaskPageType;
  onEdit: (task: Task) => void;
}

export default function TaskRow({ task, page, onEdit }: TaskRowProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { icon: StatusIcon, color } = statusIcons[task.status];
  const isCompleted = task.status === "completed";
  const { deleteTask,updateTask } = useTask();

  // Close the menu on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const handleToggleComplete = () => {
    if(page==="completed") return
    updateTask(
      {
        ...task,
        status: isCompleted ? "todo" : "completed",
        updatedAt: new Date().toISOString(),
        completedAt:isCompleted?"":new Date().toISOString()
      },
      task.id,
    );
  };

  return (
    <>
    <li className="flex items-start gap-3 px-4 py-3.5 transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-tint/50 md:items-center">
      
     <button
        type="button"
        onClick={handleToggleComplete}
        aria-label={isCompleted ? "Mark as incomplete" : "Mark as completed"}
        title={isCompleted ? "Mark as incomplete" : "Mark as completed"}
        className={cn(
          "mt-0.5 shrink-0 rounded-full transition-colors",
          isCompleted ? "text-done" : "text-muted hover:text-done",
        )}
      >
        <StatusIcon className={cn("h-5 w-5", color)} aria-hidden="true" />
      </button>

      <div className="min-w-0 flex-1 md:flex md:items-center md:gap-4">
        <div className="min-w-0 md:flex-1">
          <h3
            className={cn(
              "truncate text-sm font-semibold",
              isCompleted ? "text-muted line-through" : "text-ink",
            )}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-0.5 line-clamp-1 text-sm text-muted">
              {task.description}
            </p>
          )}
        </div>

        {/* Mobile: due date first, then badges. Desktop: aligned columns. */}
        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 md:mt-0 md:flex-nowrap md:gap-3">
          <div className="order-first md:order-last md:w-40">
            <TaskDueDate task={task} page={page} />
          </div>
          <div className="md:w-24">
            <PriorityBadge priority={task.priority} />
          </div>
          <div className="md:w-24">
            <StatusBadge status={task.status} task={task}/>
          </div>
        </div>
      </div>

      <div className="relative -mr-1 shrink-0" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={`More options for ${task.title}`}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-tint hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>

        {menuOpen && (
          <div
            role="menu"
            className="absolute right-0 top-full z-20 mt-1 w-40 rounded-lg border border-line bg-white p-1 shadow-lg"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onEdit(task);
              }}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-ink transition-colors hover:bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <Pencil className="h-4 w-4 text-muted" aria-hidden="true" />
              Edit task
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                deleteTask(task.id);
              }}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-danger transition-colors hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/40"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Delete task
            </button>
          </div>
        )}
      </div>
    </li>
  </>
  );
}
