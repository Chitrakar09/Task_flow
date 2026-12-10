import type { LucideIcon } from "lucide-react";
import { EmptyState } from "../common/EmptyState";
import { TaskCard } from "../tasks/TaskCard";
import type { Task } from "../../utils/types/taskTypes";

interface TaskSectionProps {
  title: string;
  tasks: Omit<Task,"createdAt"|"updatedAt">[];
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
  emptyIcon,
  emptyTitle,
  emptyDescription,
  showDueDate = true,
  onEditTask,
  onViewAll,
}: TaskSectionProps) {
  return (
    <section aria-labelledby={`${title}-heading`} className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 id={`${title}-heading`} className="text-base font-semibold text-ink">
          {title}
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="rounded-md px-2 py-1 text-sm font-medium text-brand hover:bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          View all
        </button>
      </div>
      {tasks.length === 0 ? (
        <EmptyState icon={emptyIcon} title={emptyTitle} description={emptyDescription} />
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} showDueDate={showDueDate} onEdit={onEditTask} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
