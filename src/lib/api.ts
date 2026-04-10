import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    // Attach JWT Authorization payloads locally from Zustand persistence
    if (typeof window !== 'undefined') {
      const authStorage = localStorage.getItem('auth-storage');
      if (authStorage) {
        try {
          const { state } = JSON.parse(authStorage);
          if (state?.user?.token) {
            config.headers.Authorization = `Bearer ${state.user.token}`;
          }
        } catch (e) {
          console.error("Failed to parse auth storage for interceptor", e);
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
