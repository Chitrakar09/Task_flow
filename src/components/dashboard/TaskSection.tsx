import type { LucideIcon } from "lucide-react";
import { EmptyState } from "../common/EmptyState";
import { TaskCard } from "../tasks/TaskCard";
import type { Task } from "../../utils/types/taskTypes";

interface TaskSectionProps {
  title: string;
  tasks: Task[];
  isOverdueTask?: boolean;
  emptyIcon: LucideIcon;
  emptyTitle: string;
  emptyDescription: string;
  /** Hide the due date when every task shares it (e.g. Today's Tasks). */
  showDueDate?: boolean;
  onEditTask?: (task: Task) => void;
  onViewAll?: () => void;
}

export function TaskSection({
  title,
  tasks,
  isOverdueTask = false,
  emptyIcon,
  emptyTitle,
  emptyDescription,
  showDueDate = true,
  onEditTask,
  onViewAll,
}: TaskSectionProps) {
  let tasksToShow: Task[];
  if (title === "Today's Tasks") tasksToShow = tasks.slice(0, 5);
  else tasksToShow = tasks.slice(0, 4);
  return (
    <section aria-labelledby={`${title}-heading`} className="space-y-3">
      <div className="flex items-center justify-between">
        <h2
          id={`${title}-heading`}
          className="text-base font-semibold text-ink"
        >
          {title}
        </h2>
        {((title === "Today's Tasks" && tasks.length > 5) ||
          (title !== "Today's Tasks" && tasks.length > 4)) && (
          <button
            type="button"
            onClick={onViewAll}
            className="rounded-md px-2 py-1 text-sm font-medium text-brand hover:bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            View all
          </button>
        )}
      </div>
      {tasks.length === 0 ? (
        <EmptyState
          icon={emptyIcon}
          title={emptyTitle}
          description={emptyDescription}
        />
      ) : (
        <ul className="space-y-3">
          {tasksToShow.map((task) => (
            <li key={task.id}>
              <TaskCard
                task={task}
                showDueDate={showDueDate}
                onEdit={onEditTask}
                isOverDueTask={isOverdueTask}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
