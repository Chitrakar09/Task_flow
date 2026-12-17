import { createContext, useContext } from "react";
import type { Task, UpdatedTask } from "../utils/types/taskTypes";

interface taskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (updatedTask: UpdatedTask,id: string,) => void;
  deleteTask: (id: string) => void;
  deleteAllTasks:()=>void;
}

const taskContext = createContext<taskContextType | null>(null);

export const TaskProvider = taskContext.Provider;

export const useTask = () => {
  const context = useContext(taskContext);
  // Runtime safety check:
  // Ensures the hook is used within its corresponding Provider.
  // If no Provider exists, useContext returns null and throws a descriptive error.
  // After this check, TypeScript safely infers that context is non-null.
  if (!context) throw new Error("useTask must be used within TaskProvider");
  return context;
};
