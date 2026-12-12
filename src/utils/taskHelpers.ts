import type { Task } from "./types/taskTypes";
import type { TaskPriority } from "./types/taskTypes";

const getTodayDate = (): string => {
  const today = new Date();
  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

export const getTodayTasks = (tasks: Task[]): Task[] => {
  const todayDate = getTodayDate();

 const priorityOrder: Record<TaskPriority, number> = {
    high: 1,
    medium: 2,
    low: 3,
  };

  return tasks
    .filter(
      (task) =>
        task.dueDate === todayDate
    )
    .sort((a, b) => {
      // Prioritize ongoing tasks
      if (a.status !== b.status) {
        return a.status === "ongoing" ? -1 : 1;
      }

      // Prioritize higher-priority tasks
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    })
};

export const getUpcomingTasks = (tasks: Task[]): Task[] => {
  const todayDate = getTodayDate();

   return tasks
    .filter(
      (task) =>
        task.dueDate &&
        task.dueDate > todayDate &&
        task.status !== "completed"
    )
    .sort((a, b) => a.dueDate!.localeCompare(b.dueDate!))
};

export const getCompletedTask = (tasks: Task[]):Task[] => {
     return tasks.filter((task) => task.status === "completed");
};

export const getOverDueTask = (tasks: Task[]):Task[] => {
    const todayDate=getTodayDate();
    return tasks
    .filter(
      (task) =>
        task.dueDate &&
        task.dueDate < todayDate &&
        task.status !== "completed"
    )
    .sort((a, b) => a.dueDate!.localeCompare(b.dueDate!))
};

export const getTotalTaskNumbers = (tasks: Task[]): number => {
  return tasks.length;
};

export const getTotalTodoNumbers = (tasks: Task[]): number => {
  return tasks.filter((task) => task.status === "todo").length;
};

export const getTotalOngoingNumbers = (tasks: Task[]): number => {
  return tasks.filter((task) => task.status === "ongoing").length;
};

export const getTotalCompletedNumbers = (tasks: Task[]): number => {
  return tasks.filter((task) => task.status === "completed").length;
};