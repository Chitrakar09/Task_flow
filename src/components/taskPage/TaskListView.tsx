import { useEffect, useState } from "react";
import type {
  PageConfig,
  TaskFilters,
  TaskListPageProps,
} from "../../utils/types/taskListTypes";
import { EmptyState } from "../common/EmptyState";
import { taskListMock } from "../../data/taskListMock";
import PageHeader from "./PageHeader";
import TaskList from "./TaskList";
import Pagination from "./Pagination";
import TaskStats from "./TaskStats";
import TaskToolbar from "./TaskToolbar";
import { PAGE_CONFIG } from "../../utils/pageConfig";
import type { ModalState } from "../../pages/HomePage";
import type { Task } from "../../utils/types/taskTypes";
import { getFilteredTasks } from "../../utils/taskFilterHelpers";
import { useTask } from "../../contexts/taskContext";
import { TaskModal } from "../dashboard/tasks/TaskModal";
import { getPageStats } from "../../utils/pageStatHelper";

// Page config holds configurations such as what statuses, priorities or sorting orders a page should have . it does not assign the values to the filters. It also holds the title and descriptions the taskList pages should have for eg ALL Task, Manage and organize all your tasks in one place.
function TaskEmptyState({ config }: { config: PageConfig }) {
  return (
    <EmptyState
      icon={config.empty.icon}
      title={config.empty.title}
      description={config.empty.description}
    />
  );
}

const PAGE_SIZE = 8;

const emptyFilters: Omit<TaskFilters, "sort"> = {
  search: "",
  status: "all",
  priority: "all",
  dueDate: "any",
};

export default function TaskListView({ page }: TaskListPageProps) {
  const {tasks}=useTask()

  const config = PAGE_CONFIG[page];
  const [modal, setModal] = useState<ModalState | null>(null);
  const [filteredTask, setFilteredTask] = useState<Task[]>(tasks);

  // Stats and DATA
  const stats= getPageStats(tasks,page)
  
  // Filters
  const [filters,setFilters] = useState<TaskFilters>({
    ...emptyFilters,
    sort: config.defaultSort,
  });

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.dueDate !== "any";

  const updateFilters = (patch: Partial<TaskFilters>) =>
    setFilters((prev) => ({ ...prev, ...patch }));
  const clearFilters = () =>
    setFilters((prev) => ({ ...emptyFilters, sort: prev.sort }));

  // taskList after filter
  useEffect(
    () => setFilteredTask(getFilteredTasks(tasks, filters, page)),
    [tasks, filters, page],
  );

  // Pagination
  const totalCount = tasks.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const [currentPage, setCurrentPage] = useState(1);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedTasks = filteredTask.slice(startIndex, startIndex + PAGE_SIZE);

  useEffect(() => {
  setCurrentPage(1);
}, [filters, page]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);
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
            tasks={paginatedTasks}
            page={page}
            onEditTask={(task) => setModal({ mode: "edit", task })}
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

      {modal && (
        <TaskModal
          mode={modal.mode}
          task={modal.task}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
