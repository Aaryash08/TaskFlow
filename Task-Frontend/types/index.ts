// Matches Prisma schema exactly
export interface User {
  id: number;
  email: string;
  createdAt?: string;
}

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
}

export interface TaskFilters {
  search: string;
  status: string; // 'all' | 'active' | 'completed'
}
