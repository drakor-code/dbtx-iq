import { create } from 'zustand';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  avatarUrl?: string;
  phone?: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: {
    id: 'user-1',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    role: 'admin',
    createdAt: new Date().toISOString(),
  },
  isAuthenticated: true,
  isLoading: false,
  logout: async () => {
    set({ user: null, isAuthenticated: false });
  },
}));

export const initializeAuth = async () => {
  // Mock implementation, no-op
};
