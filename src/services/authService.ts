import type { User } from '@/types';
import { http, ApiError } from './http';
import { mapUser, type Row } from './adapters';
export interface AuthResult { user: User; token: string }
const customerAuth = async (result: Row): Promise<AuthResult> => {
  if (!result.user.roles?.includes('customer')) {
    await http('/auth/logout', { method: 'POST', token: result.token }).catch(() => undefined);
    throw new ApiError('Akun admin menggunakan dashboard web. Masuk dengan akun customer di aplikasi ini.', 403);
  }
  return { token: result.token, user: mapUser(result.user) };
};
export const authService = {
  login: async (email: string, password: string): Promise<AuthResult> => customerAuth(await http<Row>('/auth/login', { method: 'POST', body: { email: email.trim(), password, device_name: 'MotoCare Mobile' } })),
  register: async (p: { name: string; email: string; phone: string; password: string }): Promise<AuthResult> => customerAuth(await http<Row>('/auth/register', { method: 'POST', body: { ...p, email: p.email.trim(), password_confirmation: p.password, device_name: 'MotoCare Mobile' } })),
  logout: (): Promise<void> => http('/auth/logout', { method: 'POST' }),
  forgotPassword: (email: string): Promise<void> => http('/auth/forgot-password', { method: 'POST', body: { email: email.trim() } }),
  resetPassword: (p: { email: string; token: string; password: string }): Promise<void> => http('/auth/reset-password', { method: 'POST', body: { ...p, password_confirmation: p.password } }),
  me: async (): Promise<User> => mapUser(await http<Row>('/auth/me')),
  updateProfile: async (p: Partial<Pick<User, 'name' | 'phone' | 'email' | 'defaultBranchId'>>): Promise<User> => mapUser(await http<Row>('/auth/me', { method: 'PATCH', body: { name: p.name, email: p.email, phone: p.phone, default_branch_id: p.defaultBranchId } })),
  changePassword: (p: { oldPassword: string; newPassword: string }): Promise<void> => http('/auth/change-password', { method: 'POST', body: { current_password: p.oldPassword, password: p.newPassword, password_confirmation: p.newPassword } }),
};
