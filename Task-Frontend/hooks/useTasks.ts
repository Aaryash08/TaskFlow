'use client';

import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { taskService, CreateTaskPayload, UpdateTaskPayload } from '@/lib/tasks';
import { Task, TaskFilters } from '@/types';
import { getErrorMessage } from '@/lib/utils';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<TaskFilters>({ search: '', status: '' });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (payload: CreateTaskPayload) => {
    const task = await taskService.createTask(payload);
    setTasks((prev) => [task, ...prev]);
    toast.success('Task created!');
    return task;
  };

  const updateTask = async (id: number, payload: UpdateTaskPayload) => {
    const updated = await taskService.updateTask(id, payload);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    toast.success('Task updated!');
    return updated;
  };

  const deleteTask = async (id: number) => {
    await taskService.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.success('Task deleted!');
  };

  const toggleTask = async (task: Task) => {
    const updated = await taskService.toggleTask(task.id);
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    toast.success(updated.completed ? 'Marked complete!' : 'Marked incomplete!');
    return updated;
  };

  const filteredTasks = tasks.filter((task) => {
    const matchSearch =
      !filters.search ||
      task.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchStatus =
      !filters.status ||
      (filters.status === 'completed' && task.completed) ||
      (filters.status === 'active' && !task.completed);
    return matchSearch && matchStatus;
  });

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    loading,
    filters,
    setFilters,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTask,
  };
}
