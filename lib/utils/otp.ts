import getRedisClient from "../redis/client";
import { otpConfig, redisKeys } from "../redis/config";

export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export async function storeOTP(email: string, otp: string): Promise<boolean> {
  try {
    const redis = getRedisClient();
    const key = redisKeys.otp(email);
    
    // Store OTP with expiration time (5 minutes)
    await redis.setex(key, otpConfig.expirationTime, otp);
    
    // Reset attempts counter
    await redis.del(redisKeys.attempts(email));
    
    console.log(`✅ OTP stored for ${email}`);
    return true;
  } catch (error) {
    console.error('Error storing OTP:', error);
    return false;
  }
}

export async function verifyOTP(email: string, otp: string): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    const redis = getRedisClient();
    
    // Check if account is locked out
    const lockoutKey = redisKeys.lockout(email);
    const isLockedOut = await redis.exists(lockoutKey);
    
    if (isLockedOut) {
      const ttl = await redis.ttl(lockoutKey);
      return {
        success: false,
        message: `Account locked. Try again in ${Math.ceil(ttl / 60)} minutes.`
      };
    }
    
    // Get stored OTP
    const otpKey = redisKeys.otp(email);
    const storedOTP = await redis.get(otpKey);
    
    if (!storedOTP) {
      return {
        success: false,
        message: 'OTP expired or not found. Please request a new one.'
      };
    }
    
    // Check if OTP matches
    if (storedOTP === otp) {
      // Success - delete OTP and attempts
      await redis.del(otpKey);
      await redis.del(redisKeys.attempts(email));
      
      console.log(`✅ OTP verified successfully for ${email}`);
      return {
        success: true,
        message: 'OTP verified successfully'
      };
    } else {
      // Failed attempt - increment counter
      const attemptsKey = redisKeys.attempts(email);
      const attempts = await redis.incr(attemptsKey);
      
      // Set expiration on attempts counter (same as OTP)
      await redis.expire(attemptsKey, otpConfig.expirationTime);
      
      // Check if max attempts reached
      if (attempts >= otpConfig.maxAttempts) {
        // Lock out the account
        await redis.setex(lockoutKey, otpConfig.lockoutDuration, '1');
        
        // Delete OTP
        await redis.del(otpKey);
        
        console.log(`🔒 Account locked for ${email} due to too many attempts`);
        return {
          success: false,
          message: `Too many failed attempts. Account locked for ${otpConfig.lockoutDuration / 60} minutes.`
        };
      }
      
      const remainingAttempts = otpConfig.maxAttempts - attempts;
      console.log(`❌ Invalid OTP for ${email}. ${remainingAttempts} attempts remaining`);
      
      return {
        success: false,
        message: `Invalid OTP. ${remainingAttempts} attempts remaining.`
      };
    }
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return {
      success: false,
      message: 'An error occurred while verifying OTP. Please try again.'
    };
  }
}

/**
 * Check rate limiting for OTP requests
 */
export async function checkRateLimit(email: string): Promise<{
  allowed: boolean;
  message: string;
}> {
  try {
    const redis = getRedisClient();
    const rateLimitKey = redisKeys.rateLimit(email);
    
    // Get current request count
    const requests = await redis.incr(rateLimitKey);
    
    // Set expiration on first request (1 hour)
    if (requests === 1) {
      await redis.expire(rateLimitKey, 3600);
    }
    
    // Check if limit exceeded
    if (requests > otpConfig.maxRequestsPerHour) {
      const ttl = await redis.ttl(rateLimitKey);
      return {
        allowed: false,
        message: `Too many OTP requests. Try again in ${Math.ceil(ttl / 60)} minutes.`
      };
    }
    
    return {
      allowed: true,
      message: `${otpConfig.maxRequestsPerHour - requests + 1} requests remaining`
    };
  } catch (error) {
    console.error('Error checking rate limit:', error);
    // Allow request on error (fail open)
    return {
      allowed: true,
      message: 'Rate limit check failed, allowing request'
    };
  }
}

/**
 * Delete OTP from Redis
 */
export async function deleteOTP(email: string): Promise<void> {
  try {
    const redis = getRedisClient();
    await redis.del(redisKeys.otp(email));
    console.log(`🗑️ OTP deleted for ${email}`);
  } catch (error) {
    console.error('Error deleting OTP:', error);
  }
}

/**
 * Get remaining OTP expiration time
 */
export async function getOTPExpiration(email: string): Promise<number> {
  try {
    const redis = getRedisClient();
    const key = redisKeys.otp(email);
    const ttl = await redis.ttl(key);
    return ttl > 0 ? ttl : 0;
  } catch (error) {
    console.error('Error getting OTP expiration:', error);
    return 0;
  }
}