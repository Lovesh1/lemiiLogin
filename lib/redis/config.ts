
export const redisConfig = {

  url: process.env.REDIS_URL || 'redis://localhost:6379',

  options: {
    retryStrategy: (times: number) => {
      const delay = Math.min(times * 2, 2000);
      return delay;
    },
    
    connectTimeout: 10000,

    enableOfflineQueue: true,

    maxRetriesPerRequest: 3,
  },
};


export const otpConfig = {
  // OTP expiration time in seconds (5 minutes)
  expirationTime: 300,
  maxAttempts: 3,
  lockoutDuration: 900,
  maxRequestsPerHour: 5,
};

// Key prefixes for different data types
export const redisKeys = {
  otp: (email: string) => `otp:${email}`,
  attempts: (email: string) => `attempts:${email}`,
  rateLimit: (email: string) => `ratelimit:${email}`,
  lockout: (email: string) => `lockout:${email}`,
};