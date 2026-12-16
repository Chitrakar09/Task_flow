import { useEffect, useState } from "react";
import { Calendar, Flag, Pencil, Plus, X } from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "../../../utils/types/taskTypes";
import type { TaskFormValues } from "../../../utils/types/uiTypes";
import { useTask } from "../../../contexts/taskContext";
import { Field, Input, Select, Textarea } from "../../customUi/Input";
import { priorityConfig, priorityOptions, statusConfig, statusOptions } from "../../../lib/taskConfig";
import { cn } from "../../../lib/cn";
import { Button } from "../../customUi/Button";

export type TaskModalMode = "add" | "edit";

interface TaskModalProps {
  mode: TaskModalMode;
  /** Pre-fills the form in edit mode. */
  task?: Task;
  onClose: () => void;
  /** Called with the form values on submit. Connect your own logic here. */
}

const emptyValues: TaskFormValues = {
  title: "",
  description: "",
  priority: "low",
  status: "todo",
  dueDate: "",
};

function getInitialValues(task?: Task): TaskFormValues {
  if (!task) return emptyValues;
  return {
    title: task.title,
    description: task.description ?? "",
    priority: task.priority,
    status: task.status,
    dueDate: task.dueDate ?? "",
  };
}

// the onClose comes from HomePage as a prop
/** One modal for both Add Task and Edit Task. Only the heading and the button label change. */
export function TaskModal({ mode, task, onClose }: TaskModalProps) {
  const [values, setValues] = useState<TaskFormValues>(() =>
    getInitialValues(task),
  );
  const isEdit = mode === "edit";
  const HeadingIcon = isEdit ? Pencil : Plus;
  const { addTask, updateTask } = useTask();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  const update = <K extends keyof TaskFormValues>(
    key: K,
    value: TaskFormValues[K],
  ) => setValues((prev) => ({ ...prev, [key]: value }));

  const canSave = values.title.trim().length > 0;

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!isEdit) {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: values.title,
        description: values.description,
        priority: values.priority,
        status: values.status,
        dueDate: values.dueDate?values.dueDate:new Date().toISOString().split("T")[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completedAt:values.status==="completed"?new Date().toISOString():""
      };
      addTask(newTask);
    } else {
      if (!task) return;
      const updatedTask: Task = {
        ...task,
        ...values,
        updatedAt: new Date().toISOString(),
        completedAt:(task.completedAt!==""&&values.status!=="completed")||(task.completedAt===""&&values.status!=="completed")?"":new Date().toISOString()
      };
      updateTask(updatedTask, task.id);
    }
    onClose();
  };

  const today= new Date().toLocaleDateString("en-CA");
  const minDueDate=task?.dueDate&&task.dueDate<today?task.dueDate:today;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-line bg-white p-5 shadow-xl sm:max-w-md sm:rounded-2xl sm:p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-tint text-brand">
              <HeadingIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2
              id="task-modal-title"
              className="text-lg font-semibold text-ink"
            >
              {isEdit ? "Edit Task" : "Add New Task"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-tint hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <Field label="Title" htmlFor="task-title" required>
            <Input
              id="task-title"
              autoFocus
              value={values.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Enter task title..."
              required
            />
          </Field>

          <Field label="Description" htmlFor="task-description">
            <Textarea
              id="task-description"
              value={values.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Add more details..."
            />
          </Field>

          <div className="space-y-1.5">
            <p id="priority-label" className="text-sm font-medium text-ink">
              Priority
            </p>
            <div
              role="radiogroup"
              aria-labelledby="priority-label"
              className="flex flex-wrap gap-2"
            >
              {priorityOptions.map((option: TaskPriority) => {
                const selected = values.priority === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => update("priority", option)}
                    className={cn(
                      "inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                      priorityConfig[option].badge,
                      selected
                        ? "border-current"
                        : "border-transparent opacity-70 hover:opacity-100",
                    )}
                  >
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    {priorityConfig[option].label}
                  </button>
                );
              })}
            </div>
          </div>

          <Field label="Status" htmlFor="task-status" required>
            <Select
              id="task-status"
              value={values.status}
              onChange={(e) => update("status", e.target.value as TaskStatus)}
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {statusConfig[option].label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Due Date" htmlFor="task-due-date">
            <div className="relative">
              <Input
                id="task-due-date"
                type="date"
                 min={minDueDate}
                value={values.dueDate}
                onChange={(e) => update("dueDate", e.target.value)}
                className="pr-10 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
              <Calendar
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              />
            </div>
          </Field>

          <div className="flex gap-3 pt-2">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={!canSave} className="flex-1">
              {isEdit ? "Update Task" : "Save Task"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
