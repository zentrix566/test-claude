import { useState, useCallback } from 'react';

export interface Task {
  id: string;
  title: string;
  createdAt: number;
}

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const addTask = useCallback((title: string) => {
    if (!title.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      createdAt: Date.now(),
    };
    setTasks((prev) => [...prev, newTask]);
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (selectedTaskId === id) {
      setSelectedTaskId(null);
    }
  }, [selectedTaskId]);

  const selectTask = useCallback((id: string | null) => {
    setSelectedTaskId(id);
  }, []);

  const selectedTask = tasks.find((task) => task.id === selectedTaskId) || null;

  return {
    tasks,
    selectedTask,
    selectedTaskId,
    addTask,
    deleteTask,
    selectTask,
  };
};
