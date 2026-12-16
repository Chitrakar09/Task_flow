import type { Task } from "./types/taskTypes";
import type {
  TaskFilters,
  TaskPageType,
  DueDateFilter,
  SortOption,
} from "./types/taskListTypes";

import { PAGE_CONFIG } from "./pageConfig";

import {
  getTodayTasks,
  getUpcomingTasks,
  getCompletedTask,
  getOverDueTask,
} from "./taskHelpers";

// ---------------------------------------------
// Date Helpers
// ---------------------------------------------

const getLocalDate = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getWeekStart = (date: Date): Date => {
  const result = new Date(date);
  const day = result.getDay();

  result.setDate(result.getDate() -day);
  return result;
};

const getWeekEnd = (date: Date): Date => {
  const result = getWeekStart(date);
  result.setDate(result.getDate() + 6);

  return result;
};

// ---------------------------------------------
// Page Filtering
// ---------------------------------------------

const getPageTasks = (tasks: Task[], page: TaskPageType): Task[] => {
  switch (page) {
    case "all":
      return tasks;

    case "today":
      return getTodayTasks(tasks);

    case "upcoming":
      return getUpcomingTasks(tasks);

    case "overdue":
      return getOverDueTask(tasks);

    case "completed":
      return getCompletedTask(tasks);

    default:
      return tasks;
  }
};

// ---------------------------------------------
// Individual Filter Helpers
// ---------------------------------------------

const matchesSearch = (task: Task, search: string): boolean => {
  const query = search.trim().toLowerCase();

  if (!query) return true;

  return (
    task.title.toLowerCase().includes(query) ||
    (task.description ?? "").toLowerCase().includes(query)
  );
};

const isValidDateOnly = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00`);

  return getLocalDate(date) === value;
};

const matchesDueDate = (dueDate: string, filter: DueDateFilter): boolean => {
  if (filter === "no-date") {
    return !dueDate;
  }
  if (!isValidDateOnly(dueDate)) return false;

  if (!dueDate) return false;

  const today = new Date();
  const todayDate = getLocalDate(today);

  switch (filter) {
    case "today":
      return dueDate === todayDate;

    case "tomorrow": {
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      return dueDate === getLocalDate(tomorrow);
    }

    case "this-week": {
      const weekStart = getLocalDate(getWeekStart(today));
      const weekEnd = getLocalDate(getWeekEnd(today));

      return dueDate >= weekStart && dueDate <= weekEnd;
    }

    case "this-month": {
      const currentMonth = todayDate.slice(0, 7);

      return dueDate.startsWith(`${currentMonth}-`);
    }

    default:
      return true;
  }
};

// ---------------------------------------------
// Sorting
// ---------------------------------------------

const priorityOrder: Record<Task["priority"], number> = {
  high: 1,
  medium: 2,
  low: 3,
};

const getTimestamp = (value: string): number => {
  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp) ? 0 : timestamp;
};

const sortTasks = (tasks: Task[], sort: SortOption): Task[] => {
  return [...tasks].sort((a, b) => {
    switch (sort) {
      case "newest":
        return getTimestamp(b.createdAt) - getTimestamp(a.createdAt);

      case "oldest":
        return getTimestamp(a.createdAt) - getTimestamp(b.createdAt);

      case "due-earliest":
      case "overdue-oldest": {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return a.dueDate.localeCompare(b.dueDate);
      }

      case "due-latest": {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return b.dueDate.localeCompare(a.dueDate);
      }

      case "priority-high":
        return priorityOrder[a.priority] - priorityOrder[b.priority];

      case "priority-low":
        return priorityOrder[b.priority] - priorityOrder[a.priority];

      case "recently-completed":
        return getTimestamp(b.completedAt) - getTimestamp(a.completedAt);

      default:
        return 0;
    }
  });
};

// ---------------------------------------------
// Main Filter Function
// ---------------------------------------------

export const getFilteredTasks = (
  tasks: Task[],
  filters: TaskFilters,
  page: TaskPageType,
): Task[] => {
  const pageConfig = PAGE_CONFIG[page];

  // 1. Get tasks belonging to the selected page.
  const pageTasks = getPageTasks(tasks, page);

  // 2. Apply search, status, priority and due-date filters.
  const filteredTasks = pageTasks.filter((task) => {
    const matchesStatus =
      !pageConfig.filters.status ||
      filters.status === "all" ||
      task.status === filters.status;

    const matchesPriority =
      filters.priority === "all" || task.priority === filters.priority;

    const matchesDate =
      !pageConfig.filters.dueDate ||
      filters.dueDate === "any" ||
      matchesDueDate(task.dueDate, filters.dueDate);

    return (
      matchesSearch(task, filters.search) &&
      matchesStatus &&
      matchesPriority &&
      matchesDate
    );
  });

  // 3. Sort the filtered tasks.
  return sortTasks(filteredTasks, filters.sort);
};

