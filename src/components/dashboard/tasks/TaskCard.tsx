import { useEffect, useRef, useState } from "react";

import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { Task, TaskStatus } from "../../../utils/types/taskTypes";
import { useTask } from "../../../contexts/taskContext";
import { daysFromToday } from "../../taskPage/TaskRow";
import { cn } from "../../../lib/cn";
import { PriorityBadge, StatusBadge } from "./Badges";
import { formatDueDate } from "../../../lib/format";


const statusIcons: Record<TaskStatus, { icon: LucideIcon; color: string }> = {
  todo: { icon: Circle, color: "text-todo" },
  ongoing: { icon: Clock, color: "text-ongoing" },
  completed: { icon: CheckCircle2, color: "text-done" },
};

interface TaskCardProps {
  task: Task;
  isOverDueTask: boolean;
  showDueDate?: boolean;
  onEdit?: (task: Task) => void;
}

export function TaskCard({
  task,
  showDueDate = true,
  onEdit,
  isOverDueTask,
}: TaskCardProps) {
  const { icon: StatusIcon, color } = statusIcons[task.status];
  const isCompleted = task.status === "completed"&& task.completedAt!=="";

  const { updateTask, deleteTask } = useTask();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const days = daysFromToday(task.dueDate);
  let overdueDays;
  if (days < 0 && task.status !== "completed") {
    overdueDays = Math.abs(days);
  }

  // Close menu when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleToggleComplete = () => {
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

  const handleEdit = () => {
    setIsMenuOpen(false);
    onEdit?.(task);
  };

  const handleDelete = () => {
    setIsMenuOpen(false);
    deleteTask(task.id);
  };

  return (
    <article className="flex items-start gap-3 rounded-xl border border-line bg-white p-4 shadow-card transition-colors hover:bg-tint/50">
      {/* Quick Complete Button */}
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

      {/* Task Details */}
      <div className="min-w-0 flex-1">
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

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <PriorityBadge priority={task.priority} />
          <StatusBadge task={task} status={task.status} />

          {showDueDate && task.dueDate && (
            <span
              className={`inline-flex items-center gap-1 text-xs font-medium ${isOverDueTask ? "text-danger" : "text-muted"}`}
            >
              {isOverDueTask ? (
                <>
                  <AlertCircle
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {formatDueDate(task.dueDate)} · {overdueDays}d overdue
                </>
              ) : (
                <>
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDueDate(task.dueDate)}
                </>
              )}
            </span>
          )}
        </div>
      </div>

      {/* More Options Dropdown */}
      <div className="relative -mr-1 -mt-1 shrink-0" ref={menuRef}>
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={`More options for ${task.title}`}
          aria-expanded={isMenuOpen}
          aria-haspopup="menu"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-tint hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>

        {isMenuOpen && (
          <div
            role="menu"
            className="absolute right-0 top-full z-20 mt-1 w-36 overflow-hidden rounded-lg border border-line bg-white p-1 shadow-lg"
          >
            {/* Edit */}
            <button
              type="button"
              role="menuitem"
              onClick={handleEdit}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-ink transition-colors hover:bg-tint"
            >
              <Pencil className="h-4 w-4 text-muted" />
              Edit task
            </button>

            {/* Delete */}
            <button
              type="button"
              role="menuitem"
              onClick={handleDelete}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              Delete task
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
