import { AlertCircle, CalendarCheck, CalendarClock, CalendarDays, CalendarX, CheckCircle2, CircleDot, Clock, Flag, ListChecks } from "lucide-react";
import type { PageConfig, TaskPageType } from "./types/taskListTypes";

export const PAGE_CONFIG: Record<TaskPageType, PageConfig> = {
  all: {
    title: "All Tasks",
    description: "Manage and organize all your tasks in one place.",
    stats: [
      { key: "total", label: "Total Tasks", icon: ListChecks, tone: "brand" },
      { key: "todo", label: "Todo", icon: CircleDot, tone: "todo" },
      { key: "ongoing", label: "Ongoing", icon: Clock, tone: "ongoing" },
      { key: "completed", label: "Completed", icon: CheckCircle2, tone: "completed" },
    ],
    defaultSort: "newest",
    filters: {
      status: ["todo", "ongoing", "completed"],
      priority: true,
      dueDate: ["today", "this-week", "this-month", "no-date"],
    },
    empty: {
      icon: ListChecks,
      title: "No tasks yet",
      description: "Add your first task and start organizing your day.",
    },
  },
  today: {
    title: "Today's Tasks",
    description: "Focus on what needs to get done today.",
    stats: [
      { key: "dueToday", label: "Due Today", icon: CalendarDays, tone: "brand" },
      { key: "completed", label: "Completed", icon: CheckCircle2, tone: "completed" },
      { key: "remaining", label: "Remaining", icon: CircleDot, tone: "todo" },
    ],
    defaultSort: "priority-high",
    // Every task is due today, so a Due Date filter would be pointless.
    filters: { status: ["todo", "ongoing", "completed"], priority: true },
    empty: {
      icon: CalendarCheck,
      title: "You're all caught up!",
      description: "Nothing else needs your attention today.",
    },
  },
  upcoming: {
    title: "Upcoming Tasks",
    description: "Stay ahead by planning your upcoming work.",
    stats: [
      { key: "upcoming", label: "Upcoming Tasks", icon: CalendarClock, tone: "brand" },
      { key: "highPriority", label: "High Priority", icon: Flag, tone: "brand" },
      { key: "dueThisWeek", label: "Due This Week", icon: CalendarDays, tone: "brand" },
    ],
    defaultSort: "due-earliest",
    filters: {
      status: ["todo", "ongoing"],
      priority: true,
      dueDate: ["tomorrow", "this-week", "this-month"],
    },
    empty: {
      icon: CalendarClock,
      title: "Nothing scheduled",
      description: "Tasks with future due dates will appear here.",
    },
  },
  overdue: {
    title: "Overdue Tasks",
    description: "Catch up on tasks that missed their deadlines.",
    stats: [
      { key: "overdue", label: "Total Overdue", icon: AlertCircle, tone: "brand" },
      { key: "highPriority", label: "High Priority", icon: Flag, tone: "brand" },
      { key: "ongoing", label: "Ongoing", icon: Clock, tone: "ongoing" },
    ],
    defaultSort: "overdue-oldest",
    extraSort: "overdue-oldest",
    // Everything here is already overdue, so no Due Date filter.
    filters: { status: ["todo", "ongoing"], priority: true },
    empty: {
      icon: CalendarX,
      title: "Nothing overdue",
      description: "You're on top of your deadlines. Keep it that way!",
    },
  },
  completed: {
    title: "Completed Tasks",
    description: "Look back at everything you've accomplished.",
    stats: [
      { key: "completed", label: "Total Completed", icon: CheckCircle2, tone: "completed" },
      { key: "completedToday", label: "Completed Today", icon: CalendarCheck, tone: "completed" },
    ],
    defaultSort: "recently-completed",
    extraSort: "recently-completed",
    // Everything here is completed, so no Status filter.
    filters: { priority: true, dueDate: ["today", "this-week", "this-month", "no-date"] },
    empty: {
      icon: CheckCircle2,
      title: "No completed tasks yet",
      description: "Finished tasks will find their place here.",
    },
  },
};