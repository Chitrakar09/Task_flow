import { useState } from "react";
import { CalendarCheck, CalendarClock, CalendarX, CheckCircle2, CircleDot, Clock, ListChecks } from "lucide-react";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { ProgressCard } from "../components/dashboard/ProgressCard";
import { StatCard } from "../components/dashboard/StatCard";
import { TaskSection } from "../components/dashboard/TaskSection";
import { TaskModal } from "../components/tasks/TaskModal";
import type { TaskModalMode } from "../components/tasks/TaskModal";
import { currentUser, taskStats, todayTasks, upcomingTasks } from "../data/mockData";
import type { Task } from "../utils/types/taskTypes";
import { useTask } from "../contexts/taskContext";
import { getTodayTasks,getUpcomingTasks,getOverDueTask, getTotalTaskNumbers, getTotalTodoNumbers, getTotalOngoingNumbers, getTotalCompletedNumbers } from "../utils/taskHelpers";

interface ModalState {
  mode: TaskModalMode;
  task?: Task;
}

export function HomePage() {
  // UI-only state: which modal (if any) is open. Replace with your own logic later.
  const [modal, setModal] = useState<ModalState | null>(null);
  const closeModal = () => setModal(null);
  const {tasks}=useTask()

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <DashboardHeader
        userName={currentUser.name}
        todayCount={getTodayTasks(tasks).length}
        // onAddTask is used to indicate to show the taskModal. there is a button in DashboardHeader. onclicking that, it updates the state here.
        onAddTask={() => setModal({ mode: "add" })}
      />

      <section aria-label="Task statistics" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Total Tasks" value={getTotalTaskNumbers(tasks)} icon={ListChecks} tone="brand" />
        <StatCard label="Todo" value={getTotalTodoNumbers(tasks)} icon={CircleDot} tone="todo" />
        <StatCard label="Ongoing" value={getTotalOngoingNumbers(tasks)} icon={Clock} tone="ongoing" />
        <StatCard label="Completed" value={getTotalCompletedNumbers(tasks)} icon={CheckCircle2} tone="completed" />
      </section>

      <ProgressCard completed={getTotalCompletedNumbers(tasks)} total={getTotalTaskNumbers(tasks)} />

      <div className="grid gap-8 xl:grid-cols-3 xl:items-start">
        <TaskSection
          title="Today's Tasks"
          tasks={getTodayTasks(tasks)}
          showDueDate={false}
          emptyIcon={CalendarCheck}
          emptyTitle="Nothing due today"
          emptyDescription="Enjoy the breathing room, or add a task to get ahead."
          onEditTask={(task) => setModal({ mode: "edit", task })}
        />
        <TaskSection
          title="Upcoming Tasks"
          tasks={getUpcomingTasks(tasks)}
          emptyIcon={CalendarClock}
          emptyTitle="No upcoming deadlines"
          emptyDescription="Tasks with a future due date will show up here."
          onEditTask={(task) => setModal({ mode: "edit", task })}
        />

         <TaskSection
          title="OverDue Tasks"
          tasks={getOverDueTask(tasks)}
          isOverdueTask={true}
          emptyIcon={CalendarX}
          emptyTitle="Nothing overdue."
          emptyDescription="Your deadlines are on track. Keep the momentum going!"
          onEditTask={(task) => setModal({ mode: "edit", task })}
        />
      </div>

      {modal && <TaskModal mode={modal.mode} task={modal.task} onClose={closeModal} />}
    </div>
  );
}
