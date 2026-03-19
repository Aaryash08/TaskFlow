import api, { clearTokens } from './api';
import Cookies from 'js-cookie';
import { User, LoginCredentials, RegisterCredentials } from '@/types';

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Decode JWT payload without a library
function decodeJwt(token: string): { userId: number; exp: number } | null {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthTokens> {
    const { data } = await api.post<AuthTokens>('/auth/login', credentials);
    Cookies.set('access_token', data.accessToken, { expires: 1 });
    Cookies.set('refresh_token', data.refreshToken, { expires: 7 });
    // Store email so we can show it in the UI (no /me endpoint)
    Cookies.set('user_email', credentials.email, { expires: 7 });
    return data;
  },

  async register(credentials: RegisterCredentials): Promise<User> {
    const { data } = await api.post<User>('/auth/register', credentials);
    return data;
  },

  async logout(): Promise<void> {
    const refreshToken = Cookies.get('refresh_token');
    try {
      if (refreshToken) {
        await api.post('/auth/logout', { refreshToken });
      }
    } catch {
      // ignore errors on logout
    } finally {
      clearTokens();
      Cookies.remove('user_email');
    }
  },

  // No /auth/me endpoint — reconstruct from stored cookie + JWT
  getMe(): User | null {
    const token = Cookies.get('access_token');
    if (!token) return null;
    const decoded = decodeJwt(token);
    if (!decoded) return null;
    const email = Cookies.get('user_email') || '';
    return { id: decoded.userId, email };
  },

  isAuthenticated(): boolean {
    return !!Cookies.get('access_token');
  },
};
