import { useCallback, useEffect, useState } from 'react';
import type { Category } from '@/types/catalog';
import {
  enrichCategoryList,
  fetchCategoryNavList,
  invalidateSiteCache,
} from '@/services/hollygrafApi';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [enriching, setEnriching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const reload = useCallback((hardRefresh = false) => {
    if (hardRefresh) invalidateSiteCache();
    setTick((n) => n + 1);
  }, []);

  useEffect(() => {
    let active = true;

    async function run() {
      setLoading(true);
      setError(null);
      try {
        const nav = await fetchCategoryNavList();
        if (!active) return;
        setCategories(nav);
        setLoading(false);
        setEnriching(true);

        const full = await enrichCategoryList(nav);
        if (!active) return;
        setCategories(full);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'error');
      } finally {
        if (active) {
          setLoading(false);
          setEnriching(false);
        }
      }
    }

    void run();
    return () => {
      active = false;
    };
  }, [tick]);

  const refresh = useCallback(() => reload(true), [reload]);

  return { categories, loading, enriching, error, reload, refresh };
}