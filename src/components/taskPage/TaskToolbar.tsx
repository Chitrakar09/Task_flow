import { ArrowUpDown, Search, SlidersHorizontal, X, type LucideIcon } from "lucide-react";
import type { DueDateFilter, SortOption, StatKey, TaskFilters } from "../../utils/types/taskListTypes";
import { Input, Select } from "../customUi/Input";
import FilterSelect from "./FilterSelect";
import { Button } from "../customUi/Button";
import type { TaskPriority, TaskStatus } from "../../utils/types/taskTypes";
import type { StatTone } from "../dashboard/StatCard";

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

interface TaskToolbarProps {
  config: PageConfig;
  filters: TaskFilters;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<TaskFilters>) => void;
  onClear: () => void;
}

const STANDARD_SORTS: SortOption[] = [
  "newest",
  "oldest",
  "due-earliest",
  "due-latest",
  "priority-high",
  "priority-low",
];

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "Todo",
  ongoing: "Ongoing",
  completed: "Completed",
};

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const DUE_DATE_LABELS: Record<DueDateFilter, string> = {
  today: "Due today",
  tomorrow: "Tomorrow",
  "this-week": "This week",
  "this-month": "This month",
  "no-date": "No due date",
};

const SORT_LABELS: Record<SortOption, string> = {
  newest: "Newest First",
  oldest: "Oldest First",
  "due-earliest": "Due Date (Earliest First)",
  "due-latest": "Due Date (Latest First)",
  "priority-high": "Priority (High to Low)",
  "priority-low": "Priority (Low to High)",
  "overdue-oldest": "Oldest Overdue First",
  "recently-completed": "Recently Completed",
};


export default function TaskToolbar({ config, filters, hasActiveFilters, onChange, onClear }: TaskToolbarProps) {
  const sortOptions = config.extraSort ? [config.extraSort, ...STANDARD_SORTS] : STANDARD_SORTS;
  const { status, priority, dueDate } = config.filters;

  return (
    <section aria-label="Search and filters" className="space-y-3">
      {/* Search sits on its own row, visually apart from the filters. */}
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        />
        <Input
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks by title or description..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          className="pl-10"
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Filters: scroll sideways on phones, wrap on larger screens. */}
        <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 scrollbar-none sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          <SlidersHorizontal className="hidden h-4 w-4 shrink-0 text-muted sm:block" aria-hidden="true" />

          {status && (
            <FilterSelect<TaskStatus | "all">
              label="Filter by status"
              value={filters.status}
              onChange={(value) => onChange({ status: value })}
              options={[
                { value: "all", label: "All statuses" },
                ...status.map((s) => ({ value: s, label: STATUS_LABELS[s] })),
              ]}
            />
          )}

          {priority && (
            <FilterSelect<TaskPriority | "all">
              label="Filter by priority"
              value={filters.priority}
              onChange={(value) => onChange({ priority: value })}
              options={[
                { value: "all", label: "All priorities" },
                ...(Object.keys(PRIORITY_LABELS) as TaskPriority[]).map((p) => ({
                  value: p,
                  label: PRIORITY_LABELS[p],
                })),
              ]}
            />
          )}

          {dueDate && (
            <FilterSelect<DueDateFilter | "any">
              label="Filter by due date"
              value={filters.dueDate}
              onChange={(value) => onChange({ dueDate: value })}
              options={[
                { value: "any", label: "Any date" },
                ...dueDate.map((d) => ({ value: d, label: DUE_DATE_LABELS[d] })),
              ]}
            />
          )}

          {hasActiveFilters && (
            <Button variant="ghost" onClick={onClear} className="shrink-0">
              <X className="h-4 w-4" aria-hidden="true" />
              Clear filters
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="task-sort" className="flex shrink-0 items-center gap-1.5 text-sm text-muted">
            <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
            Sort by
          </label>
          <div className="min-w-0 flex-1 lg:w-64 lg:flex-none">
            <Select
              id="task-sort"
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as SortOption })}
            >
              {sortOptions.map((option) => (
                <option key={option} value={option}>
                  {SORT_LABELS[option]}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>
    </section>
  );
}
