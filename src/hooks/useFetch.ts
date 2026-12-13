import { useCallback, useRef, useState } from 'react';
import { useFocusEffect } from 'expo-router';

/**
 * Hook fetch sederhana: load saat layar fokus, expose loading/error/refetch.
 * Bisa diganti React Query / SWR nanti tanpa mengubah service layer.
 */
export function useFetch<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const first = useRef(true);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(async (mode: 'initial' | 'silent' | 'pull' = 'initial') => {
    try {
      if (mode === 'initial') setLoading(true);
      if (mode === 'pull') setRefreshing(true);
      setError(null);
      setData(await fn());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, deps);

  useFocusEffect(
    useCallback(() => {
      run(first.current ? 'initial' : 'silent');
      first.current = false;
    }, [run]),
  );

  return { data, loading, refreshing, error, refetch: () => run('pull'), reload: () => run('initial'), setData };
}
