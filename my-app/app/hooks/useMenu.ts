'use client';

import { useEffect, useState } from 'react';
import { MenuData, ApiError } from '@/app/types';
import { ApiClient } from '@/app/api/client';

export function useMenu(locationId: string | null, enabled = true) {
  const [data, setData] = useState<MenuData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!locationId || !enabled) {
      setData(null);
      setLoading(false);
      return;
    }

    const fetchMenu = async () => {
      try {
        setLoading(true);
        setError(null);
        const menuData = await ApiClient.getCatalog(locationId);
        setData(menuData);
      } catch (err) {
        setError({
          message: err instanceof Error ? err.message : 'Failed to load menu',
          details: err,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [locationId, enabled]);

  const retry = () => {
    if (locationId && enabled) {
      setLoading(true);
      setError(null);
      ApiClient.getCatalog(locationId)
        .then(setData)
        .catch((err) => {
          setError({
            message: err instanceof Error ? err.message : 'Failed to load menu',
            details: err,
          });
        })
        .finally(() => setLoading(false));
    }
  };

  return { data, loading, error, retry };
}