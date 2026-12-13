import type { Task, TaskPriority, TaskStatus } from "./taskTypes";

/** Which of the five task list views to render. */
export type TaskPageType = "all" | "today" | "upcoming" | "overdue" | "completed";

export type SortOption =
  | "newest"
  | "oldest"
  | "due-earliest"
  | "due-latest"
  | "priority-high"
  | "priority-low"
  // Page-specific defaults
  | "overdue-oldest"
  | "recently-completed";

export type DueDateFilter = "today" | "tomorrow" | "this-week" | "this-month" | "no-date";

/** Identifies a statistic card. Each page picks which ones it shows. */
export type StatKey =
  | "total"
  | "todo"
  | "ongoing"
  | "completed"
  | "dueToday"
  | "remaining"
  | "upcoming"
  | "highPriority"
  | "dueThisWeek"
  | "overdue"
  | "completedToday";

/** Current values of the search box, filter dropdowns and sort dropdown. */
export interface TaskFilters {
  search: string;
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  dueDate: DueDateFilter | "any";
  sort: SortOption;
}

/** Mock content for one page view. Replace with your real data later. */
export interface TaskPageMock {
  /** Rows shown on the current page, already in the page's default order. */
  tasks: Task[];
  /** Total number of matching tasks across all pagination pages. */
  totalCount: number;
  stats: Partial<Record<StatKey, number>>;
}
