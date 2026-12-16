import type { Task, TaskStatus } from "./types/taskTypes";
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

  const statusOrder: Record<TaskStatus, number> = {
  ongoing: 1,
  todo: 2,
  completed: 3,
};

return tasks
  .filter((task) => task.dueDate === todayDate)
  .sort((a, b) => {
    // First: Status
    const statusDifference =
      statusOrder[a.status] - statusOrder[b.status];

    if (statusDifference !== 0) return statusDifference;

    // Second: Priority
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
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