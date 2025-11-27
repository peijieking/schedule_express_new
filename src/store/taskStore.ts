import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, TaskState, FilterStatus } from '../types/task';

const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      filter: 'all',

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: Date.now() }
              : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      setFilter: (filter) => {
        set(() => ({ filter }));
      },

      reorderTasks: (sourceIndex: number, destinationIndex: number) => {
        set((state) => {
          const newTasks = Array.from(state.tasks);
          const [movedTask] = newTasks.splice(sourceIndex, 1);
          newTasks.splice(destinationIndex, 0, movedTask);
          return { tasks: newTasks };
        });
      },
    }),
    {
      name: 'task-storage',
    }
  )
);

export default useTaskStore;
