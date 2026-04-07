'use client';

import { useCallback, useEffect, useState } from "react";
import { Location, ApiError } from "../types";
import { ApiClient } from "../api/client";

export function useLocations() {
    const [locations, setLocations] = useState<Location[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<ApiError | null>(null);

    const fetchLocations = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await ApiClient.getLocations();
            setLocations(data);
        } catch (err) {
            setError({
                message: err instanceof Error ? err.message : 'Failed to load locations',
                details: err,
            });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLocations();
    }, [fetchLocations]);

    return { locations, loading, error, refetch: fetchLocations };
}