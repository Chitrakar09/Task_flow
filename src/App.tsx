import { TaskProvider } from "./contexts/taskContext.ts";
import type { Task, UpdatedTask } from "./utils/types/taskTypes.ts";
import { useEffect, useState } from "react";
import type { NavItemId, routeType } from "./utils/types/uiTypes.ts";
import { MobileNav } from "./components/layout/MobileNav";
import { Sidebar } from "./components/layout/Sidebar";
import { UserProvider } from "./contexts/userContext.ts";
import { UsernameModal } from "./components/layout/UsernameModal.tsx";
import { Outlet, useLocation } from "react-router";

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const storedTasks = localStorage.getItem("tasks");

    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  const [userName, setUserName] = useState<string>(() => {
    const storedUsername = localStorage.getItem("userName");

    return storedUsername ? JSON.parse(storedUsername) : "";
  });

  let location = useLocation();
  const pathname: routeType = location.pathname.replace("/", "") as routeType;
  const routeToNav: Record<routeType, NavItemId> = {
    "": "dashboard",
    all: "all-tasks",
    today: "today",
    upcoming: "upcoming",
    overdue: "overdue",
    completed: "completed",
    settings: "settings",
  };

  const currentPage = routeToNav[pathname];

  const [activeNav, setActiveNav] = useState<NavItemId>(currentPage);

  //add Task
  const addTask = (newTask: Task): void => {
    setTasks((prev) => [newTask, ...prev]);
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

  /* if want to use useEffect for fetching
 method 1:
    useEffect(() => {
  const tasks: Task[] = JSON.parse(
    localStorage.getItem("tasks") ?? "[]"
  );
}, []);

 method 2:
 useEffect(() => {
  const storedTasks = localStorage.getItem("tasks");

  const tasks: Task[] = storedTasks
    ? JSON.parse(storedTasks)
    : [];
}, []);
 */

  const deleteAllTasks = (): void => {
    setTasks([]);
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //functionality for username

  const setUsername = (userName: string): void => {
    setUserName(userName);
  };

  useEffect(() => {
    localStorage.setItem("userName", JSON.stringify(userName));
  }, [userName]);

  return (
    <UserProvider value={{ userName, setUsername }}>
      <TaskProvider
        value={{ tasks, addTask, updateTask, deleteTask, deleteAllTasks }}
      >
        <div className="min-h-screen">
          {!userName && <UsernameModal />}
          <Sidebar activeId={activeNav} onSelect={setActiveNav} />
          <MobileNav activeId={activeNav} onSelect={setActiveNav} />
          <main className="lg:pl-64">
            <Outlet />
          </main>
        </div>
      </TaskProvider>
    </UserProvider>
  );
}

export default App;
