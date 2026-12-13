import { Plus } from "lucide-react";
import { Button } from "../customUi/Button";

interface PageHeaderProps {
  title: string;
  description: string;
  onAddTask: () => void;
}

export default function PageHeader({ title, description, onAddTask }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h1>
        <p className="mt-1 text-muted">{description}</p>
      </div>
      <Button onClick={onAddTask} className="w-full sm:w-auto">
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add Task
      </Button>
    </header>
  );
}