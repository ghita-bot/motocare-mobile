import { API_BASE_URL, MOCK_DELAY } from './config';
import { useAuthStore } from '@/store/authStore';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.status = status;
  }
}

type Opts = {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  query?: Record<string, string | number | undefined>;
};

export async function http<T>(path: string, { method = 'GET', body, query }: Opts = {}): Promise<T> {
  const token = useAuthStore.getState().token;
  const qs = query
    ? '?' +
      Object.entries(query)
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join('&')
    : '';

  const res = await fetch(`${API_BASE_URL}${path}${qs}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401) useAuthStore.getState().logout();
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new ApiError(err.message ?? 'Terjadi kesalahan pada server', res.status);
  }
  return (await res.json()) as T;
}

/** Membungkus data dummy menjadi Promise dengan delay (meniru network). */
export const mock = <T>(fn: () => T, ms = MOCK_DELAY): Promise<T> =>
  new Promise((resolve, reject) =>
    setTimeout(() => {
      try {
        resolve(fn());
      } catch (e) {
        reject(e);
      }
    }, ms),
  );
