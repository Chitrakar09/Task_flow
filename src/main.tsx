import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router";
import { RouterProvider } from "react-router/dom";
import { HomePage } from "./pages/HomePage.tsx";
import TaskListPage from "./pages/TaskListPage.tsx";
import SettingsPage from "./pages/SettingsPage.tsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<HomePage />} />
      <Route path="all" element={<TaskListPage page={"all"} />} />
      <Route path="today" element={<TaskListPage page={"today"} />} />
      <Route path="upcoming" element={<TaskListPage page={"upcoming"} />} />
      <Route path="overdue" element={<TaskListPage page={"overdue"} />} />
      <Route path="completed" element={<TaskListPage page={"completed"} />} />
      <Route path="settings" element={<SettingsPage />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
