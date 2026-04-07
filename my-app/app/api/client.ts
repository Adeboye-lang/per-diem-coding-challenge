import { Location, MenuData, Category } from '@/app/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || 'http://localhost:3000';

export class ApiClient {
    private static async request<T>(
        endpoint: string,
        options?: RequestInit
    ): Promise<T> {
        const url = `${API_BASE_URL}${endpoint}`;

        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options?.headers,
                },
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || `API Error: ${response.status}`);
            }

            return (await response.json()) as T;
        } catch (error) {
            console.error(`API call failed for ${endpoint}:`, error);
            throw error;
        }
}

static async getLocations(): Promise<Location[]> {
    return this.request('/api/locations');
}

static async getCategories(locationId: string): Promise<Category[]> {
    return this.request(`/api/catalog/categories?location_id=${locationId}`);
}

static async getCatalog(locationId: string): Promise<MenuData> {
    return this.request(`/api/catalog?location_id=${locationId}`);
}
}