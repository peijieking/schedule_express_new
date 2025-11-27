import { useState, useEffect } from 'react';
import { Task, Filter, Tag } from '../types/Task';
import { saveTasks, loadTasks } from '../utils/storage';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    const loadedTasks = loadTasks();
    setTasks(loadedTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'active':
        return !task.completed;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });

  const addTask = (
    title: string,
    description?: string,
    tag: Tag = 'personal'
  ): void => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      tag,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (
    id: string,
    updates: Partial<Omit<Task, 'id' | 'createdAt'>>
  ): void => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  };

  const toggleTask = (id: string): void => {
    updateTask(id, { completed: !tasks.find(t => t.id === id)?.completed });
  };

  const deleteTask = (id: string): void => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const startEditing = (task: Task): void => {
    setEditingTask(task);
  };

  const cancelEditing = (): void => {
    setEditingTask(null);
  };

  const saveEditing = (
    title: string,
    description?: string,
    tag: Tag
  ): void => {
    if (editingTask) {
      updateTask(editingTask.id, { title, description, tag });
      setEditingTask(null);
    }
  };

  const reorderTasks = (startIndex: number, endIndex: number): void => {
    setTasks(prev => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  };

  return {
    tasks: filteredTasks,
    filter,
    editingTask,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    startEditing,
    cancelEditing,
    saveEditing,
    reorderTasks,
  };
};
