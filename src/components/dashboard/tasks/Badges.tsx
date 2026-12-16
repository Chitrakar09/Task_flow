import { Flag } from "lucide-react";
import { priorityConfig, statusConfig } from "../../../lib/taskConfig";
import type { Task, TaskPriority, TaskStatus } from "../../../utils/types/taskTypes";
import { cn } from "../../../lib/cn";
import { useTask } from "../../../contexts/taskContext";

const base = "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium";

interface StatusBadgeProps {
  status: TaskStatus;
  task:Task
}

export function StatusBadge({
  status,task
}: StatusBadgeProps) {
  const {updateTask}=useTask()
  const { label, badge } = statusConfig[status];

  const isChangeable = status !== "completed"

  const handleClick = () => {
    if (!isChangeable) return;
    updateTask(
      {
        ...task,
        status: status==="todo" ?"ongoing"  : "todo",
        updatedAt: new Date().toISOString(),
      },
      task.id,
    )
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!isChangeable}
      className={cn(
        base,
        badge,
        isChangeable && "cursor-pointer hover:opacity-80 transition-opacity"
      )}
      aria-label={
        isChangeable
          ? `Change status from ${label} to ${status === "todo" ? "Ongoing" : "Todo"}`
          : label
      }
    >
      {label}
    </button>
  );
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
