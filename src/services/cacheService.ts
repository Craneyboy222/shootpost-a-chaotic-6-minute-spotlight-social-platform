import Redis from 'ioredis';

class CacheService {
  private static instance: CacheService;
  private client: Redis.Redis;

  private constructor() {
    this.client = new Redis();
  }

  public static getInstance(): CacheService {
    if (!CacheService.instance) {
      CacheService.instance = new CacheService();
    }
    return CacheService.instance;
  }

  public async set(key: string, value: string, ttl: number): Promise<void> {
    await this.client.set(key, value, 'EX', ttl);
  }

  public async get(key: string): Promise<string | null> {
    return await this.client.get(key);
  }
}

export default CacheService.getInstance();