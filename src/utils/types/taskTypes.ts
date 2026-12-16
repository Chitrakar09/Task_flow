export type TaskStatus = "todo" | "ongoing" | "completed";
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  completedAt:string;
};

export type UpdatedTask=Partial<Task>

