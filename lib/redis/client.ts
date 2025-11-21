
import Redis from 'ioredis';
import { redisConfig } from './config';

// Singleton instance
let redisClient: Redis | null = null;
export function getRedisClient(): Redis {
  if (!redisClient) {
    console.log('🔌 Creating Redis client...');
    try {
      redisClient = new Redis(redisConfig.url, redisConfig.options);

      // Handle connection events
      redisClient.on('connect', () => {
        console.log('✅ Redis connected successfully');
      });

      redisClient.on('error', (err) => {
        console.error('❌ Redis connection error:', err);
      });

      redisClient.on('ready', () => {
        console.log('🚀 Redis client ready');
      });

      redisClient.on('close', () => {
        console.log('🔌 Redis connection closed');
      });

      redisClient.on('reconnecting', () => {
        console.log('🔄 Redis reconnecting...');
      });

    } catch (error) {
      console.error('Failed to create Redis client:', error);
      throw error;
    }
  }

  return redisClient;
}

/**
 * Close Redis connection
 */
export async function closeRedisConnection(): Promise<void> {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
    console.log('Redis connection closed');
  }
}

/**
 * Test Redis connection
 */
export async function testRedisConnection(): Promise<boolean> {
  try {
    const client = getRedisClient();
    const pong = await client.ping();
    return pong === 'PONG';
  } catch (error) {
    console.error('Redis connection test failed:', error);
    return false;
  }
}

// Export client getter as default
export default getRedisClient;