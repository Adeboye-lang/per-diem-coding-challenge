import { getLocations } from '../src/services/locationService';
import { squareClient } from '../src/services/squareClient';
import { cacheGet, cacheSet } from '../src/utils/redis';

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

    (squareClient.locations.list as jest.Mock).mockResolvedValue(mockSquareResponse);
    (cacheGet as jest.Mock).mockResolvedValue(null); // Simulate cache miss

    const result = await getLocations();

    expect(squareClient.locations.list).toHaveBeenCalledTimes(1);
    expect(cacheSet).toHaveBeenCalledTimes(1);
    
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
    (cacheGet as jest.Mock).mockResolvedValue(cachedData);

    const result = await getLocations();

    expect(result).toEqual(cachedData);
    expect(squareClient.locations.list).not.toHaveBeenCalled();
  });
});
