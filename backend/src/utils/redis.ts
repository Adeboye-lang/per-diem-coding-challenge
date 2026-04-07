import { createClient } from 'redis';
import dotenv from 'dotenv';
dotenv.config();

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

const redisClient = createClient({
  url: redisUrl,
  socket: {
    reconnectStrategy: false,
    connectTimeout: 5000,
  }
});

redisClient.on('error', (err: Error) => console.error('Redis Client Error', err));

let isConnected = false;

export const connectRedis = async () => {
    if (!isConnected) {
        try {
            await redisClient.connect();
            isConnected = true;
            console.log('Redis connected successfully.');
        } catch (error) {
            console.error('Failed to connect to Redis', error);
        }
    }
};

export const cacheGet = async (key: string) => {
    if (!isConnected) return null;
    try {
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    } catch(err) {
        console.error('Redis Get Error:', err);
        return null;
    }
};

export const cacheSet = async (key: string, value: any, ttlInSeconds: number = 300) => {
    if (!isConnected) return;
    try {
        await redisClient.setEx(key, ttlInSeconds, JSON.stringify(value));
    } catch(err) {
        console.error('Redis Set Error:', err);
    }
};

export default redisClient;
