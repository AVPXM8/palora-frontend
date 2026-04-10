import axios from '../api/axios';
import type { AuthResponse, ApiResponse, User } from '@/types';

class AuthService {
  async register(data: any): Promise<AuthResponse> {
    const response = await axios.post<ApiResponse<AuthResponse>>('/auth/register', data);
    if (response.data.data) {
      if (typeof window !== 'undefined') {
        const { token, user } = response.data.data;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        document.cookie = `token=${token}; path=/; max-age=2592000; SameSite=Lax`;
      }
    }
    return response.data.data!;
  }

  async login(data: any): Promise<AuthResponse> {
    const response = await axios.post<ApiResponse<AuthResponse>>('/auth/login', data);
    if (response.data.data) {
      if (typeof window !== 'undefined') {
        const { token, user } = response.data.data;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        document.cookie = `token=${token}; path=/; max-age=2592000; SameSite=Lax`;
      }
    }
    return response.data.data!;
  }

  async logout(): Promise<void> {
    try {
      await axios.post('/auth/logout');
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
    }
  }

  async getCurrentUser(): Promise<User> {
    const response = await axios.get<ApiResponse<{ user: User }>>('/auth/me');
    return response.data.data!.user;
  }

  getStoredUser(): User | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export const authService = new AuthService();
