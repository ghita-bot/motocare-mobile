import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';

export function useFetch<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const request = useRef(0);
  const token = useAuthStore(s => s.token);
  const callback = useRef(fn);
  useEffect(() => { callback.current = fn; }, [fn]);
  const queryKey = JSON.stringify(deps);
  const run = useCallback(async (mode: 'initial' | 'silent' | 'pull' = 'initial') => {
    const current = ++request.current;
    if (mode === 'initial') setLoading(true);
    if (mode === 'pull') setRefreshing(true);
    setError(null);
    try {
      const result = await callback.current();
      if (current === request.current) setData(result);
    } catch (e) {
      if (current === request.current) setError(e instanceof Error ? e.message : 'Gagal memuat data');
    } finally {
      if (current === request.current) { setLoading(false); setRefreshing(false); }
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      void queryKey;
      setData(null);
      if (token) void run();
      else setLoading(false);
      return () => { request.current++; };
    }, [run, token, queryKey]),
  );
  return { data, loading, refreshing, error, refetch: () => run('pull'), reload: () => run('initial'), setData };
}
