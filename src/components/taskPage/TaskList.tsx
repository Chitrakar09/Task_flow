import type { TaskPageType } from "../../utils/types/taskListTypes";
import type { Task } from "../../utils/types/taskTypes";
import TaskRow from "./TaskRow";

interface TaskListProps {
  tasks: Task[];
  page: TaskPageType;
  onEditTask: (task: Task) => void;
  onDeleteTask?: (task: Task) => void;
}

export default function TaskList({ tasks, page, onEditTask, onDeleteTask }: TaskListProps) {
  return (
    <ul className="divide-y divide-line rounded-xl border border-line bg-white shadow-card">
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} page={page} onEdit={onEditTask} onDelete={onDeleteTask} />
      ))}
    </ul>
  );
}
