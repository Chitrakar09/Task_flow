import type { Task } from "../utils/types/taskTypes";
import type { TaskStats } from "../utils/types/uiTypes";

// Mock data only. Replace with your own state / data source later.

function dateFromToday(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export const currentUser = { name: "Alex", email: "alex@example.com" };

export const taskStats: TaskStats = { total: 24, todo: 10, ongoing: 8, completed: 6 };

export const todayTasks: Omit<Task,"createdAt"|"updatedAt">[] = [
  {
    id: "t1",
    title: "Complete TypeScript notes",
    description: "Finish the chapter on generics and interfaces.",
    priority: "high",
    status: "ongoing",
    dueDate: dateFromToday(0),
  },
  {
    id: "t2",
    title: "Build TaskFlow UI",
    description: "Homepage layout and the Add/Edit Task modal.",
    priority: "medium",
    status: "ongoing",
    dueDate: dateFromToday(0),
  },
  {
    id: "t3",
    title: "Review project structure",
    priority: "low",
    status: "todo",
    dueDate: dateFromToday(0),
  },
  {
    id: "t4",
    title: "Send weekly update",
    description: "Short summary for the study group.",
    priority: "low",
    status: "completed",
    dueDate: dateFromToday(0),
  },
];

export const upcomingTasks: Omit<Task,"createdAt"|"updatedAt">[] = [
  {
    id: "u1",
    title: "Finish project README",
    description: "Setup steps and a short feature list.",
    priority: "medium",
    status: "todo",
    dueDate: dateFromToday(1),
  },
  {
    id: "u2",
    title: "Deploy application",
    priority: "high",
    status: "todo",
    dueDate: dateFromToday(3),
  },
  {
    id: "u3",
    title: "Practice utility types",
    description: "Partial, Pick, Omit and Record.",
    priority: "low",
    status: "todo",
    dueDate: dateFromToday(6),
  },
];
