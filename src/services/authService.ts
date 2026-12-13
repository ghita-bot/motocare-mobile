import type { User } from '@/types';
import { USE_MOCK } from './config';
import { db } from '@/data/db';
import { http, mock, ApiError } from './http';

export interface AuthResult { user: User; token: string }

export const authService = {
  /** POST /auth/login */
  login: (email: string, password: string): Promise<AuthResult> =>
    USE_MOCK
      ? mock(() => {
          if (!email.includes('@') || password.length < 6) throw new ApiError('Email atau password salah', 401);
          return { user: { ...db.user, email }, token: 'mock-token-123' };
        })
      : http('/auth/login', { method: 'POST', body: { email, password } }),

  /** POST /auth/register */
  register: (p: { name: string; email: string; phone: string; password: string }): Promise<AuthResult> =>
    USE_MOCK
      ? mock(() => {
          db.user = { ...db.user, name: p.name, email: p.email, phone: p.phone };
          return { user: db.user, token: 'mock-token-123' };
        })
      : http('/auth/register', { method: 'POST', body: p }),

  /** POST /auth/logout */
  logout: (): Promise<void> =>
    USE_MOCK ? mock(() => undefined, 200) : http('/auth/logout', { method: 'POST' }),

  /** POST /auth/forgot-password */
  forgotPassword: (email: string): Promise<{ message: string }> =>
    USE_MOCK ? mock(() => ({ message: 'Kode reset dikirim ke ' + email })) : http('/auth/forgot-password', { method: 'POST', body: { email } }),

  /** POST /auth/reset-password */
  resetPassword: (p: { email: string; code: string; password: string }): Promise<{ message: string }> =>
    USE_MOCK
      ? mock(() => {
          if (p.code !== '123456') throw new ApiError('Kode verifikasi salah (demo: 123456)', 400);
          return { message: 'Password berhasil diubah' };
        })
      : http('/auth/reset-password', { method: 'POST', body: p }),

  /** GET /auth/me */
  me: (): Promise<User> => (USE_MOCK ? mock(() => db.user, 300) : http('/auth/me')),

  /** PATCH /auth/me  (endpoint tambahan, belum ada di PRD) */
  updateProfile: (p: Partial<Pick<User, 'name' | 'phone' | 'email' | 'defaultBranchId'>>): Promise<User> =>
    USE_MOCK
      ? mock(() => {
          db.user = { ...db.user, ...p };
          return db.user;
        })
      : http('/auth/me', { method: 'PATCH', body: p }),

  /** POST /auth/change-password  (endpoint tambahan, belum ada di PRD) */
  changePassword: (p: { oldPassword: string; newPassword: string }): Promise<void> =>
    USE_MOCK
      ? mock(() => {
          if (p.oldPassword.length < 6) throw new ApiError('Password lama salah', 400);
        })
      : http('/auth/change-password', { method: 'POST', body: p }),
};
