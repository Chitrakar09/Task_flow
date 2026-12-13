import { useEffect, useState } from "react";
import type { DueDateFilter, SortOption, StatKey, TaskFilters, TaskPageType } from "../../utils/types/taskListTypes";
import type { Task, TaskStatus } from "../../utils/types/taskTypes";
import { EmptyState } from "../common/EmptyState";
import { TaskModal, type TaskModalMode } from "../tasks/TaskModal";
import { taskListMock } from "../../data/taskListMock";
import PageHeader from "./PageHeader";
import TaskList from "./TaskList";
import Pagination from "./Pagination";
import TaskStats from "./TaskStats";
import TaskToolbar from "./TaskToolbar";
import { AlertCircle, CalendarCheck, CalendarClock, CalendarDays, CalendarX, CheckCircle2, CircleDot, Clock, Flag, ListChecks, type LucideIcon } from "lucide-react";
import type { StatTone } from "../dashboard/StatCard";

interface TaskListPageProps {
  page: TaskPageType;
  /**
   * Optional. Pass your own tasks to replace the mock rows
   * (for example `tasks={[]}` to preview the empty state).
   * Statistics are not calculated here, so they show 0 when this is used.
   */
  tasks?: Task[];
}

interface ModalState {
  mode: TaskModalMode;
  task?: Task;
}

interface StatDefinition {
  key: StatKey;
  label: string;
  icon: LucideIcon;
  tone: StatTone;
}

interface PageConfig {
  title: string;
  description: string;
  stats: StatDefinition[];
  defaultSort: SortOption;
  /** Sort option that only exists on this page (shown first in the sort list). */
  extraSort?: SortOption;
  filters: {
    /** Status options to offer. Leave out to hide the Status filter. */
    status?: TaskStatus[];
    priority: boolean;
    /** Due date options to offer. Leave out to hide the Due Date filter. */
    dueDate?: DueDateFilter[];
  };
  empty: { icon: LucideIcon; title: string; description: string };
}

const PAGE_CONFIG: Record<TaskPageType, PageConfig> = {
  all: {
    title: "All Tasks",
    description: "Manage and organize all your tasks in one place.",
    stats: [
      { key: "total", label: "Total Tasks", icon: ListChecks, tone: "brand" },
      { key: "todo", label: "Todo", icon: CircleDot, tone: "todo" },
      { key: "ongoing", label: "Ongoing", icon: Clock, tone: "ongoing" },
      { key: "completed", label: "Completed", icon: CheckCircle2, tone: "completed" },
    ],
    defaultSort: "newest",
    filters: {
      status: ["todo", "ongoing", "completed"],
      priority: true,
      dueDate: ["today", "this-week", "this-month", "no-date"],
    },
    empty: {
      icon: ListChecks,
      title: "No tasks yet",
      description: "Add your first task and start organizing your day.",
    },
  },
  today: {
    title: "Today's Tasks",
    description: "Focus on what needs to get done today.",
    stats: [
      { key: "dueToday", label: "Due Today", icon: CalendarDays, tone: "brand" },
      { key: "completed", label: "Completed", icon: CheckCircle2, tone: "completed" },
      { key: "remaining", label: "Remaining", icon: CircleDot, tone: "todo" },
    ],
    defaultSort: "priority-high",
    // Every task is due today, so a Due Date filter would be pointless.
    filters: { status: ["todo", "ongoing", "completed"], priority: true },
    empty: {
      icon: CalendarCheck,
      title: "You're all caught up!",
      description: "Nothing else needs your attention today.",
    },
  },
  upcoming: {
    title: "Upcoming Tasks",
    description: "Stay ahead by planning your upcoming work.",
    stats: [
      { key: "upcoming", label: "Upcoming Tasks", icon: CalendarClock, tone: "brand" },
      { key: "highPriority", label: "High Priority", icon: Flag, tone: "brand" },
      { key: "dueThisWeek", label: "Due This Week", icon: CalendarDays, tone: "brand" },
    ],
    defaultSort: "due-earliest",
    filters: {
      status: ["todo", "ongoing"],
      priority: true,
      dueDate: ["tomorrow", "this-week", "this-month"],
    },
    empty: {
      icon: CalendarClock,
      title: "Nothing scheduled",
      description: "Tasks with future due dates will appear here.",
    },
  },
  overdue: {
    title: "Overdue Tasks",
    description: "Catch up on tasks that missed their deadlines.",
    stats: [
      { key: "overdue", label: "Total Overdue", icon: AlertCircle, tone: "brand" },
      { key: "highPriority", label: "High Priority", icon: Flag, tone: "brand" },
      { key: "ongoing", label: "Ongoing", icon: Clock, tone: "ongoing" },
    ],
    defaultSort: "overdue-oldest",
    extraSort: "overdue-oldest",
    // Everything here is already overdue, so no Due Date filter.
    filters: { status: ["todo", "ongoing"], priority: true },
    empty: {
      icon: CalendarX,
      title: "Nothing overdue",
      description: "You're on top of your deadlines. Keep it that way!",
    },
  },
  completed: {
    title: "Completed Tasks",
    description: "Look back at everything you've accomplished.",
    stats: [
      { key: "completed", label: "Total Completed", icon: CheckCircle2, tone: "completed" },
      { key: "completedToday", label: "Completed Today", icon: CalendarCheck, tone: "completed" },
    ],
    defaultSort: "recently-completed",
    extraSort: "recently-completed",
    // Everything here is completed, so no Status filter.
    filters: { priority: true, dueDate: ["today", "this-week", "this-month", "no-date"] },
    empty: {
      icon: CheckCircle2,
      title: "No completed tasks yet",
      description: "Finished tasks will find their place here.",
    },
  },
};


function TaskEmptyState({ config }: { config: PageConfig }) {
  return <EmptyState icon={config.empty.icon} title={config.empty.title} description={config.empty.description} />;
}

const PAGE_SIZE = 8;

const emptyFilters: Omit<TaskFilters, "sort"> = {
  search: "",
  status: "all",
  priority: "all",
  dueDate: "any",
};


export default function TaskListView({ page, tasks: tasksOverride }: TaskListPageProps) {
  const config = PAGE_CONFIG[page];

  // MOCK DATA: replace this block with your real tasks and statistics.
  const mock = taskListMock[page];
  const tasks = tasksOverride ?? mock.tasks;
  const totalCount = tasksOverride ? tasksOverride.length : mock.totalCount;
  const stats = tasksOverride ? {} : mock.stats;

  const [filters, setFilters] = useState<TaskFilters>({ ...emptyFilters, sort: config.defaultSort });
  const [currentPage, setCurrentPage] = useState(1);
  const [modal, setModal] = useState<ModalState | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.dueDate !== "any";

  const updateFilters = (patch: Partial<TaskFilters>) => setFilters((prev) => ({ ...prev, ...patch }));
  const clearFilters = () => setFilters((prev) => ({ ...emptyFilters, sort: prev.sort }));

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-8 lg:pt-8">
      <PageHeader
        title={config.title}
        description={config.description}
        onAddTask={() => setModal({ mode: "add" })}
      />

      <TaskStats definitions={config.stats} values={stats} />

      <TaskToolbar
        config={config}
        filters={filters}
        hasActiveFilters={hasActiveFilters}
        onChange={updateFilters}
        onClear={clearFilters}
      />

      {tasks.length === 0 ? (
        <TaskEmptyState config={config} />
      ) : (
        <>
          <TaskList
            tasks={tasks}
            page={page}
            onEditTask={(task) => setModal({ mode: "edit", task })}
            // TODO: pass onDeleteTask={...} once you write your delete logic.
          />
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalCount={totalCount}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}

      {modal && <TaskModal mode={modal.mode} task={modal.task} onClose={() => setModal(null)} />}
    </div>
  );
}
