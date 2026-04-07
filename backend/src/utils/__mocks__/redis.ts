// Mock implementation of redis client
export const cacheGet = jest.fn();
export const cacheSet = jest.fn();
export const connectRedis = jest.fn();

const redisClient = {
  isOpen: true,
  connect: jest.fn(),
  on: jest.fn(),
  get: jest.fn(),
  setEx: jest.fn(),
  keys: jest.fn(),
  del: jest.fn()
};
export default redisClient;
