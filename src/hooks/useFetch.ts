import { useCallback, useEffect, useRef, useState, type SetStateAction } from 'react';
import { useFocusEffect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';

type QueryState<T> = { scope: string; data: T | null; loading: boolean; refreshing: boolean; error: string | null };

export function useFetch<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const token = useAuthStore(s => s.token);
  const scope = JSON.stringify([token, deps]);
  const [state, setState] = useState<QueryState<T>>({ scope, data: null, loading: !!token, refreshing: false, error: null });
  const request = useRef(0);
  const callback = useRef(fn);
  useEffect(() => { callback.current = fn; }, [fn]);

  const run = useCallback(async (mode: 'initial' | 'silent' | 'pull' = 'initial') => {
    const current = ++request.current;
    if (!token) { setState({ scope, data: null, loading: false, refreshing: false, error: null }); return; }
    setState(previous => {
      const data = previous.scope === scope ? previous.data : null;
      return { scope, data, loading: mode === 'initial' || data === null, refreshing: mode === 'pull', error: null };
    });
    try {
      const data = await callback.current();
      if (current === request.current && useAuthStore.getState().token === token) {
        setState({ scope, data, loading: false, refreshing: false, error: null });
      }
    } catch (e) {
      if (current === request.current && useAuthStore.getState().token === token) {
        setState(previous => ({ scope, data: previous.scope === scope ? previous.data : null, loading: false, refreshing: false, error: e instanceof Error ? e.message : 'Gagal memuat data' }));
      }
    }
  }, [scope, token]);

  useFocusEffect(useCallback(() => {
    // Keep loaded cards when returning to the same screen; refresh them in the background.
    void run('silent');
    return () => { request.current++; };
  }, [run]));

  const setData = useCallback((next: SetStateAction<T | null>) => {
    request.current++;
    setState(previous => ({ scope, data: typeof next === 'function' ? (next as (value: T | null) => T | null)(previous.scope === scope ? previous.data : null) : next, loading: false, refreshing: false, error: null }));
  }, [scope]);
  // Never show the previous account or previous query while its focus effect is pending.
  const visible = state.scope === scope ? state : { data: null, loading: !!token, refreshing: false, error: null };
  return { data: visible.data, loading: visible.loading, refreshing: visible.refreshing, error: visible.error, refetch: () => run('pull'), reload: () => run('initial'), setData };
}
