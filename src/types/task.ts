export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  category?: string;
  createdAt: number;
  updatedAt: number;
}

export type FilterStatus = 'all' | 'active' | 'completed';

export interface TaskState {
  tasks: Task[];
  filter: FilterStatus;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  setFilter: (filter: FilterStatus) => void;
  reorderTasks: (sourceIndex: number, destinationIndex: number) => void;
}
