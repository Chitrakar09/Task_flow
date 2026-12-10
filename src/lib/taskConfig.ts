import type { TaskPriority, TaskStatus } from "../types/task";

export interface OptionConfig {
  label: string;
  /** Tailwind classes for badges / pills */
  badge: string;
}

export const statusConfig: Record<TaskStatus, OptionConfig> = {
  todo: { label: "Todo", badge: "bg-todo/10 text-todo" },
  ongoing: { label: "Ongoing", badge: "bg-ongoing/10 text-ongoing" },
  completed: { label: "Completed", badge: "bg-done/10 text-done" },
};

export const priorityConfig: Record<TaskPriority, OptionConfig> = {
  low: { label: "Low", badge: "bg-done/10 text-done" },
  medium: { label: "Medium", badge: "bg-ongoing/10 text-ongoing" },
  high: { label: "High", badge: "bg-danger/10 text-danger" },
};

export const statusOptions: TaskStatus[] = ["todo", "ongoing", "completed"];
export const priorityOptions: TaskPriority[] = ["low", "medium", "high"];
