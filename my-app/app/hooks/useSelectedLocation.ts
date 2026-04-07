'use client';

import { useEffect, useState } from 'react';

const LOCATION_KEY = 'selectedLocationId';

export function useSelectedLocation() {
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(LOCATION_KEY);
    if (stored) {
      setSelectedLocationId(stored);
    }
    setIsHydrated(true);
  }, []);

  const selectLocation = (locationId: string) => {
    setSelectedLocationId(locationId || null);
    if (locationId) {
      localStorage.setItem(LOCATION_KEY, locationId);
    } else {
      localStorage.removeItem(LOCATION_KEY);
    }
  };

  return {
    selectedLocationId,
    selectLocation,
    isHydrated,
  };
}