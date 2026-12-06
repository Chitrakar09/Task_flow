import { TaskProvider } from "./contexts/taskContext.ts";
import type { Task, UpdatedTask } from "./utils/types.ts";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  //add Task
  const addTask = (newTask: Omit<Task, "id">): void => {
    setTasks((prev) => [{ ...newTask, id: crypto.randomUUID() }, ...prev]);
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
    <>
      <TaskProvider
        value={{ tasks, addTask, updateTask, deleteTask }}
      >
      </TaskProvider>
    </>
  );
}

export default App;
