import type { Task } from "../utils/types/taskTypes";
import type { TaskPageType } from "../utils/types/taskListTypes";

import {
  getTodayTasks,
  getUpcomingTasks,
  getOverDueTask,
  getCompletedTask,
} from "./taskHelpers";

import type { PageStats } from "../utils/types/taskListTypes";

const getLocalDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const isCompletedToday = (task: Task): boolean => {
  if (!task.completedAt) return false;

  return getLocalDate(new Date(task.completedAt)) === getLocalDate(new Date());
};

const isDueThisWeek = (task: Task): boolean => {
  if (!task.dueDate) return false;

  const today = new Date();
  const day = today.getDay();

  const weekEnd = new Date(today);
  weekEnd.setDate(today.getDate() + (6 - day));

  const todayString = getLocalDate(today);
  const weekEndString = getLocalDate(weekEnd);

  return task.dueDate > todayString && task.dueDate <= weekEndString;
};

export function getPageStats(
  tasks: Task[],
  page: TaskPageType
): PageStats {
  switch (page) {
    case "all": {
      return {
        total: tasks.length,
        todo: tasks.filter((task) => task.status === "todo").length,
        ongoing: tasks.filter((task) => task.status === "ongoing").length,
        completed: getCompletedTask(tasks).length,
      };
    }

    case "today": {
      const todayTasks = getTodayTasks(tasks);
      const completed = todayTasks.filter(
        (task) => task.status === "completed"
      ).length;

      return {
        dueToday: todayTasks.length,
        completed,
        remaining: todayTasks.length - completed,
      };
    }

    case "upcoming": {
      const upcomingTasks = getUpcomingTasks(tasks);

      return {
        upcoming: upcomingTasks.length,
        highPriority: upcomingTasks.filter(
          (task) => task.priority === "high"
        ).length,
        dueThisWeek: upcomingTasks.filter(isDueThisWeek).length,
      };
    }

    case "overdue": {
      const overdueTasks = getOverDueTask(tasks);

      return {
        overdue: overdueTasks.length,
        highPriority: overdueTasks.filter(
          (task) => task.priority === "high"
        ).length,
        ongoing: overdueTasks.filter(
          (task) => task.status === "ongoing"
        ).length,
      };
    }

    case "completed": {
      const completedTasks = getCompletedTask(tasks);

      return {
        completed: completedTasks.length,
        completedToday: completedTasks.filter(isCompletedToday).length,
      };
    }
  }
}