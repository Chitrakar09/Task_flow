import type { Task } from "../utils/types/taskTypes";
import type { TaskPageMock, TaskPageType } from "../utils/types/taskListTypes";

// Mock data for TaskListPage. It is only used to demonstrate the five views.
// Replace `taskListMock[page]` in TaskListPage.tsx with your real data.

function dateFromToday(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

type MockTaskInput = Pick<Task, "id" | "title" | "priority" | "status"> & {
  description?: string;
  due?: number; // days from today
  created: number; // days from today (negative = in the past)
  updated?: number;
};

function makeTask({ due, created, updated, ...rest }: MockTaskInput): Task {
  return {
    ...rest,
    dueDate: due === undefined ? "" : dateFromToday(due),
    createdAt: dateFromToday(created),
    updatedAt: dateFromToday(updated ?? created),
    completedAt:dateFromToday(-7)
  };
}

const allTasks = [
  { id: "a1", title: "Plan next week's study schedule", description: "Block time for TypeScript and React practice.", priority: "medium", status: "todo", due: 2, created: 0 },
  { id: "a2", title: "Complete TypeScript notes", description: "Finish the chapter on generics and interfaces.", priority: "high", status: "ongoing", due: 0, created: -1 },
  { id: "a3", title: "Fix navigation active state", priority: "low", status: "completed", due: -1, created: -2, updated: -1 },
  { id: "a4", title: "Write README for TaskFlow", description: "Setup steps and a short feature list.", priority: "medium", status: "todo", due: 5, created: -3 },
  { id: "a5", title: "Review pull request feedback", priority: "high", status: "ongoing", due: -2, created: -4 },
  { id: "a6", title: "Organise project folders", description: "Group components by feature.", priority: "low", status: "todo", created: -6 },
  { id: "a7", title: "Deploy application", priority: "high", status: "todo", due: 7, created: -8 },
  { id: "a8", title: "Practice utility types", description: "Partial, Pick, Omit and Record.", priority: "low", status: "completed", due: -5, created: -10, updated: -6 },
] satisfies MockTaskInput[];

const todayTasks = [
  { id: "t1", title: "Complete TypeScript notes", description: "Finish the chapter on generics and interfaces.", priority: "high", status: "ongoing", due: 0, created: -1 },
  { id: "t2", title: "Reply to project feedback", priority: "high", status: "todo", due: 0, created: -2 },
  { id: "t3", title: "Build TaskFlow task list pages", description: "Shared layout for all five views.", priority: "medium", status: "ongoing", due: 0, created: -3 },
  { id: "t4", title: "Review project structure", priority: "low", status: "todo", due: 0, created: -3 },
  { id: "t5", title: "Send weekly update", description: "Short summary for the study group.", priority: "low", status: "completed", due: 0, created: -4, updated: 0 },
] satisfies MockTaskInput[];

const upcomingTasks = [
  { id: "u1", title: "Finish project README", description: "Setup steps and a short feature list.", priority: "medium", status: "todo", due: 1, created: -2 },
  { id: "u2", title: "Prepare demo walkthrough", priority: "high", status: "ongoing", due: 2, created: -3 },
  { id: "u3", title: "Deploy application", priority: "high", status: "todo", due: 3, created: -5 },
  { id: "u4", title: "Practice utility types", description: "Partial, Pick, Omit and Record.", priority: "low", status: "todo", due: 4, created: -4 },
  { id: "u5", title: "Refactor task helpers", priority: "medium", status: "todo", due: 6, created: -6 },
  { id: "u6", title: "Read about React context patterns", priority: "low", status: "todo", due: 9, created: -7 },
  { id: "u7", title: "Add form validation notes", description: "Collect edge cases for the Add Task form.", priority: "medium", status: "todo", due: 12, created: -7 },
  { id: "u8", title: "Plan month-end review", priority: "low", status: "todo", due: 18, created: -9 },
] satisfies MockTaskInput[];

const overdueTasks = [
  { id: "o1", title: "Submit practice exercises", description: "Arrays and objects worksheet.", priority: "high", status: "todo", due: -9, created: -14 },
  { id: "o2", title: "Review pull request feedback", priority: "high", status: "ongoing", due: -6, created: -10 },
  { id: "o3", title: "Update project dependencies", priority: "medium", status: "todo", due: -3, created: -8 },
  { id: "o4", title: "Clean up unused components", priority: "low", status: "todo", due: -1, created: -5 },
] satisfies MockTaskInput[];

const completedTasks = [
  { id: "c1", title: "Fix navigation active state", priority: "low", status: "completed", due: -1, created: -4, updated: 0 },
  { id: "c2", title: "Set up Tailwind theme colors", description: "Brand, status and neutral palette.", priority: "medium", status: "completed", due: 0, created: -5, updated: 0 },
  { id: "c3", title: "Practice utility types", description: "Partial, Pick, Omit and Record.", priority: "low", status: "completed", due: -5, created: -10, updated: -1 },
  { id: "c4", title: "Build Add/Edit Task modal", priority: "high", status: "completed", due: -2, created: -9, updated: -2 },
  { id: "c5", title: "Learn about interfaces vs type aliases", priority: "medium", status: "completed", due: -3, created: -10, updated: -3 },
  { id: "c6", title: "Create project folder structure", priority: "low", status: "completed", created: -12, updated: -4 },
  { id: "c7", title: "Write first custom hook", description: "Simple useLocalStorage practice.", priority: "medium", status: "completed", due: -6, created: -13, updated: -6 },
  { id: "c8", title: "Install and configure Vite project", priority: "high", status: "completed", due: -8, created: -14, updated: -8 },
] satisfies MockTaskInput[];

export const taskListMock: Record<TaskPageType, TaskPageMock> = {
  all: {
    tasks: allTasks.map(makeTask),
    totalCount: 30,
    stats: { total: 30, todo: 11, ongoing: 5, completed: 14 },
  },
  today: {
    tasks: todayTasks.map(makeTask),
    totalCount: 5,
    stats: { dueToday: 5, completed: 1, remaining: 4 },
  },
  upcoming: {
    tasks: upcomingTasks.map(makeTask),
    totalCount: 11,
    stats: { upcoming: 11, highPriority: 3, dueThisWeek: 6 },
  },
  overdue: {
    tasks: overdueTasks.map(makeTask),
    totalCount: 4,
    stats: { overdue: 4, highPriority: 2, ongoing: 1 },
  },
  completed: {
    tasks: completedTasks.map(makeTask),
    totalCount: 14,
    stats: { completed: 14, completedToday: 2 },
  },
};
