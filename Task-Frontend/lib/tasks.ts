import api from './api';
import { Task } from '@/types';

export interface CreateTaskPayload {
  title: string;
}

export interface UpdateTaskPayload {
  title?: string;
  completed?: boolean;
}

export const taskService = {
  async getTasks(): Promise<Task[]> {
    const { data } = await api.get<Task[]>('/tasks');
    return data;
  },

  async getTask(id: number): Promise<Task> {
    const { data } = await api.get<Task>(`/tasks/${id}`);
    return data;
  },

  async createTask(payload: CreateTaskPayload): Promise<Task> {
    const { data } = await api.post<Task>('/tasks', payload);
    return data;
  },

  // Backend uses PATCH, not PUT
  async updateTask(id: number, payload: UpdateTaskPayload): Promise<Task> {
    const { data } = await api.patch<Task>(`/tasks/${id}`, payload);
    return data;
  },

  async deleteTask(id: number): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },

  // Backend has dedicated toggle endpoint
  async toggleTask(id: number): Promise<Task> {
    const { data } = await api.patch<Task>(`/tasks/${id}/toggle`);
    return data;
  },
};
