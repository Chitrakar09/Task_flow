import { TaskProvider } from "./contexts/taskContext.ts";
import type { Task, UpdatedTask } from "./utils/types/taskTypes.ts";
import { useState } from "react";
import type { NavItemId } from "./utils/types/uiTypes.ts";
import { MobileNav } from "./components/layout/MobileNav";
import { Sidebar } from "./components/layout/Sidebar";
import { HomePage } from "./pages/HomePage";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
// Active nav item is local UI state only; there is no routing yet.
  const [activeNav, setActiveNav] = useState<NavItemId>("dashboard");

  //add Task
  const addTask = (newTask: Task): void => {
    setTasks((prev) => [newTask, ...prev]);
    console.log(tasks)
  };

  //update Task
  const updateTask = (updatedTask: UpdatedTask, id: string): void => {
    setTasks((prev) =>
      prev.map((nonUpdatedTask) =>
        nonUpdatedTask.id === id
          ? { ...nonUpdatedTask, ...updatedTask }
          : nonUpdatedTask,
      ),
    );
  };

  const deleteTask = (taskId: string): void => {
    setTasks((prev) => prev.filter((prevTasks) => prevTasks.id !== taskId));
  };

  return (
      <TaskProvider
        value={{ tasks, addTask, updateTask, deleteTask }}
      >
        <div className="min-h-screen">
      <Sidebar activeId={activeNav} onSelect={setActiveNav} />
      <MobileNav activeId={activeNav} onSelect={setActiveNav} />
      <main className="lg:pl-64">
        <HomePage />
      </main>
    </div>
      </TaskProvider>
  );
}

export default App;
