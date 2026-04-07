import { squareClient } from './squareClient';
import { Location } from '../types';
import { cacheGet, cacheSet } from '../utils/redis';

export const getLocations = async (): Promise<Location[]> => {
    const cacheKey = 'square:locations';
    const cached = await cacheGet(cacheKey);
    if (cached) {
        return cached as Location[];
    }

    const result: any = await squareClient.locations.list();
    
    if (!result.locations) {
        return [];
    }

    const locations: Location[] = result.locations
        .filter((loc: any) => loc.status === 'ACTIVE')
        .map((loc: any) => ({
            id: loc.id || '',
            name: loc.name || '',
            address: loc.address ? `${loc.address.addressLine1 || ''} ${loc.address.locality || ''}`.trim() : '',
            timezone: loc.timezone || '',
            status: loc.status === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE'
        }));

    await cacheSet(cacheKey, locations, 3600); // cache for 1 hour
    return locations;
};
