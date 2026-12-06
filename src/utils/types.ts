export type Task = {
  id: string;
  title: string;
  description?: string;
  status: "Todo" | "Ongoing" | "Completed";
  priority: "Low" | "Medium" | "High";
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type UpdatedTask=Partial<Task>