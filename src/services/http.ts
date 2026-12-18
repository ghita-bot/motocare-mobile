import { API_BASE_URL } from './config';
import { useAuthStore } from '@/store/authStore';

export class ApiError extends Error {
  constructor(message: string, public status = 500, public errors: Record<string, string[]> = {}) {
    super(message);
  }
}
type Opts = {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  token?: string;
  query?: Record<string, string | number | undefined>;
};
export async function http<T>(path: string, { method = 'GET', body, query, token: overrideToken }: Opts = {}): Promise<T> {
  const token = overrideToken ?? useAuthStore.getState().token;
  const qs = new URLSearchParams();
  Object.entries(query ?? {}).forEach(([k, v]) => { if (v !== undefined && v !== '') qs.set(k, String(v)); });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(`${API_BASE_URL}${path}${qs.size ? `?${qs}` : ''}`, {
      method,
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
    const result = await res.json().catch(() => null);
    if (res.status === 401 && token === useAuthStore.getState().token) useAuthStore.getState().logout();
    if (!res.ok || result?.success === false) {
      const errors = result?.errors ?? {};
      const detail = Object.values(errors).flat().join('\n');
      throw new ApiError(detail || result?.message || 'Terjadi kesalahan pada server', res.status, errors);
    }
    if (res.status === 204) return undefined as T;
    if (!result || !('data' in result)) throw new ApiError('Respons API tidak valid. Periksa alamat backend.', 502);
    return result.data as T;
  } catch (e) {
    if (e instanceof ApiError) throw e;
    throw new ApiError(`Tidak dapat menghubungi backend (${API_BASE_URL}). Pastikan server aktif dan perangkat berada di jaringan yang sama.`, 0);
  } finally { clearTimeout(timer); }
}
// Fetch every page; customer lists must not silently stop at Laravel's first 20 rows.
export async function list<T>(path: string, query: Opts['query'] = {}): Promise<T[]> {
  const rows: T[] = [];
  for (let page = 1; ; page++) {
    const result = await http<T[] | { data: T[]; current_page: number; last_page: number }>(path, { query: { ...query, per_page: 100, page } });
    if (Array.isArray(result)) return result;
    rows.push(...result.data);
    if (result.current_page >= result.last_page) return rows;
  }
}
