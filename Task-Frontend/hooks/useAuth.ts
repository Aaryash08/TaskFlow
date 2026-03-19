'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authService } from '@/lib/auth';
import { User, LoginCredentials, RegisterCredentials } from '@/types';
import { getErrorMessage } from '@/lib/utils';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const loadUser = useCallback(() => {
    const me = authService.getMe();
    setUser(me);
    setLoading(false);
  }, []);

  useEffect(() => { loadUser(); }, [loadUser]);

  const login = async (credentials: LoginCredentials) => {
    await authService.login(credentials);
    const me = authService.getMe();
    setUser(me);
    toast.success('Welcome back!');
    router.push('/dashboard');
  };

  const register = async (credentials: RegisterCredentials) => {
    await authService.register(credentials);
    toast.success('Account created! Please log in.');
    router.push('/login');
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    toast.success('Logged out successfully');
    router.push('/login');
  };

  return { user, loading, login, register, logout, isAuthenticated: !!user };
}
