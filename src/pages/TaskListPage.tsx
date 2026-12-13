import TaskListView from "../components/taskPage/TaskListView.tsx";
import type { TaskPageType } from "../utils/types/taskListTypes";
import type { Task } from "../utils/types/taskTypes";

interface TaskListPageProps {
  page: TaskPageType;
  /**
   * Optional. Pass your own tasks to replace the mock rows
   * (for example `tasks={[]}` to preview the empty state).
   * Statistics are not calculated here, so they show 0 when this is used.
   */
  tasks?: Task[];
}

/** One component powers All Tasks, Today, Upcoming, Overdue and Completed. */
export default function TaskListPage({ page, tasks }: TaskListPageProps) {
  // `key` gives each page fresh search / filter / pagination state when `page` changes.
  return <TaskListView key={page} page={page} tasks={tasks} />;
}

