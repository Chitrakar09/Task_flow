import type { LucideIcon } from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "./taskTypes";
import type { StatTone } from "../../components/dashboard/StatCard";

/** Which of the five task list views to render. */
export type TaskPageType =
  | "all"
  | "today"
  | "upcoming"
  | "overdue"
  | "completed";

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

export type DueDateFilter =
  | "today"
  | "tomorrow"
  | "this-week"
  | "this-month"
  | "no-date";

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

export interface TaskListPageProps {
  page: TaskPageType;
  /**
   * Optional. Pass your own tasks to replace the mock rows
   * (for example `tasks={[]}` to preview the empty state).
   * Statistics are not calculated here, so they show 0 when this is used.
   */
}

export interface StatDefinition {
  key: StatKey;
  label: string;
  icon: LucideIcon;
  tone: StatTone;
}

export interface PageConfig {
  title: string;
  description: string;
  stats: StatDefinition[];
  defaultSort: SortOption;
  /** Sort option that only exists on this page (shown first in the sort list). */
  extraSort?: SortOption;
  filters: {
    /** Status options to offer. Leave out to hide the Status filter. */
    status?: TaskStatus[];
    priority: boolean;
    /** Due date options to offer. Leave out to hide the Due Date filter. */
    dueDate?: DueDateFilter[];
  };
  empty: { icon: LucideIcon; title: string; description: string };
}

export type PageStats =
  | {
      total: number;
      todo: number;
      ongoing: number;
      completed: number;
    }
  | {
      dueToday: number;
      completed: number;
      remaining: number;
    }
  | {
      upcoming: number;
      highPriority: number;
      dueThisWeek: number;
    }
  | {
      overdue: number;
      highPriority: number;
      ongoing: number;
    }
  | {
      completed: number;
      completedToday: number;
    };
