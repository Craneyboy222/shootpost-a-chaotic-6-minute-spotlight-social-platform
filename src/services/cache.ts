import Redis from 'ioredis';

const redisClient = new Redis();

export const cache = {
  get: async (key: string) => {
    try {
      const data = await redisClient.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Redis Get Error:', error);
      return null;
    }
  },

  set: async (key: string, value: any, ttl: number) => {
    try {
      await redisClient.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      console.error('Redis Set Error:', error);
    }
  }
};