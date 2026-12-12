import { Plus } from "lucide-react";
import { formatLongDate, getGreeting } from "../../lib/format";
import { Button } from "../customUi/Button";
import { useUser } from "../../contexts/userContext";

interface DashboardHeaderProps {
  todayCount: number;
  onAddTask: () => void;
}

// the onAddTask comes Homepage.tsx

export function DashboardHeader({ todayCount, onAddTask }: DashboardHeaderProps) {
  const now = new Date();
  const message =
    todayCount === 0
      ? "Nothing is due today."
      : `You have ${todayCount} ${todayCount === 1 ? "task" : "tasks"} due today.`;
  const{userName}=useUser()
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-muted">{formatLongDate(now)}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {getGreeting(now)}, {userName}!
        </h1>
        <p className="mt-1 text-muted">{message}</p>
      </div>
      <Button onClick={onAddTask} className="w-full sm:w-auto">
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add Task
      </Button>
    </header>
  );
}
