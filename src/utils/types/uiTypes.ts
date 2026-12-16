import type { LucideIcon } from "lucide-react";
import type { TaskStatus,TaskPriority } from "./taskTypes";

export type NavItemId =
  | "dashboard"
  | "all-tasks"
  | "today"
  | "upcoming"
  | "overdue"
  | "completed"
  | "settings";

 export type routeType =
  | ""
  | "all"
  | "today"
  | "upcoming"
  | "overdue"
  | "completed"
  | "settings";


export interface NavItem {
  id: NavItemId;
  label: string;
  icon: LucideIcon;
  route:routeType
}

/** Shape of the Add / Edit Task form. Dates and text are plain strings. */
export interface TaskFormValues {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
}

export interface TaskStats {
  total: number;
  todo: number;
  ongoing: number;
  completed: number;
}
