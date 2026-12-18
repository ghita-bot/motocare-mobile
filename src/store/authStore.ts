import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User } from '@/types';
import { useBookingDraft } from './bookingDraftStore';

interface AuthState {
  user: User | null;
  token: string | null;
  hydrated: boolean;
  setHydrated: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (p: { name: string; email: string; phone: string; password: string }) => Promise<void>;
  updateUser: (u: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      login: async (email, password) => {
        const { authService } = await import('@/services/authService');
        const { user, token } = await authService.login(email, password);
        set({ user, token });
      },
      register: async (p) => {
        const { authService } = await import('@/services/authService');
        const { user, token } = await authService.register(p);
        set({ user, token });
      },
      updateUser: (user) => set({ user }),
      logout: () => { useBookingDraft.getState().reset(); set({ user: null, token: null }); },
    }),
    {
      name: 'motocare-auth',
      version: 1,
      migrate: () => ({ user: null, token: null }),
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ user: s.user, token: s.token }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
