import { TaskProvider } from "./contexts/taskContext.ts";
import type { Task, UpdatedTask } from "./utils/types/taskTypes.ts";
import { useEffect, useState } from "react";
import type { NavItemId } from "./utils/types/uiTypes.ts";
import { MobileNav } from "./components/layout/MobileNav";
import { Sidebar } from "./components/layout/Sidebar";
import { HomePage } from "./pages/HomePage";
import TaskListPage from "./pages/TaskListPage";
import type { TaskPageType } from "./utils/types/taskListTypes.ts";
import { UserProvider } from "./contexts/userContext.ts";
import { UsernameModal } from "./components/layout/UsernameModal.tsx";
// Sidebar / bottom nav ids that show the shared task list page.
const taskListPages: Partial<Record<NavItemId, TaskPageType>> = {
  "all-tasks": "all",
  today: "today",
  upcoming: "upcoming",
  overdue: "overdue",
  completed: "completed",
};

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const storedTasks = localStorage.getItem("tasks");

    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  const [userName, setUserName] = useState<string>(() => {
    const storedUsername = localStorage.getItem("userName");

    return storedUsername ? JSON.parse(storedUsername) : "";
  });
  

  // Active nav item is local UI state only; there is no routing yet.
  const [activeNav, setActiveNav] = useState<NavItemId>("dashboard");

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

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  //functionality for username

  const setUsername=(userName:string):void=>{
    setUserName(userName);
  }

  const taskListPage = taskListPages[activeNav];

  return (
    <UserProvider value={{userName,setUsername}}>
      <TaskProvider value={{ tasks, addTask, updateTask, deleteTask }}>
        <div className="min-h-screen">
          {!userName&&<UsernameModal/>}
          <Sidebar activeId={activeNav} onSelect={setActiveNav} />
          <MobileNav activeId={activeNav} onSelect={setActiveNav} />
          <main className="lg:pl-64">
            {taskListPage ? <TaskListPage page={taskListPage} /> : <HomePage />}
          </main>
        </div>
      </TaskProvider>
      </UserProvider>
  );
}

export default App;
