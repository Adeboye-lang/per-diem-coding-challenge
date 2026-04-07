"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const locationService_1 = require("../src/services/locationService");
const squareClient_1 = require("../src/services/squareClient");
const redis_1 = require("../src/utils/redis");
jest.mock('../src/services/squareClient', () => ({
    squareClient: {
        locations: {
            list: jest.fn()
        }
    }
}));
jest.mock('../src/utils/redis');
describe('LocationService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('filters OUT INACTIVE locations and maps properly', async () => {
        // Mock the Square API Response
        const mockSquareResponse = {
            locations: [
                {
                    id: 'L1',
                    name: 'Main St',
                    status: 'ACTIVE',
                    timezone: 'America/New_York',
                    address: {
                        addressLine1: '123 Main St',
                        locality: 'Boston'
                    }
                },
                {
                    id: 'L2',
                    name: 'Closed Branch',
                    status: 'INACTIVE',
                    timezone: 'America/New_York'
                }
            ]
        };
        squareClient_1.squareClient.locations.list.mockResolvedValue(mockSquareResponse);
        redis_1.cacheGet.mockResolvedValue(null); // Simulate cache miss
        const result = await (0, locationService_1.getLocations)();
        expect(squareClient_1.squareClient.locations.list).toHaveBeenCalledTimes(1);
        expect(redis_1.cacheSet).toHaveBeenCalledTimes(1);
        // Assert INACTIVE is filtered
        expect(result.length).toBe(1);
        // Assert exact mapping format matches frontend interface
        expect(result[0]).toEqual({
            id: 'L1',
            name: 'Main St',
            address: '123 Main St Boston',
            timezone: 'America/New_York',
            status: 'ACTIVE'
        });
    });
    it('returns cached data immediately if available', async () => {
        const cachedData = [{ id: 'L1', name: 'Cache Town', address: '123', timezone: 'UTC', status: 'ACTIVE' }];
        redis_1.cacheGet.mockResolvedValue(cachedData);
        const result = await (0, locationService_1.getLocations)();
        expect(result).toEqual(cachedData);
        expect(squareClient_1.squareClient.locations.list).not.toHaveBeenCalled();
    });
});
//# sourceMappingURL=locationService.test.js.map