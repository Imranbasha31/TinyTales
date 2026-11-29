import { NextRequest, NextResponse } from 'next/server';

// In-memory store for rate limiting (use Redis in production)
interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

// Clean up expired entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetTime < now) {
      rateLimitStore.delete(key);
    }
  }
}, 60000); // Clean every minute

export interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Maximum requests per window
  keyGenerator?: (request: NextRequest) => string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
  message?: string;
  statusCode?: number;
}

export function createRateLimit(config: RateLimitConfig) {
  const {
    windowMs = 60000, // 1 minute default
    maxRequests = 100,
    keyGenerator = (req: NextRequest) => {
      // Default: use IP address
      const forwarded = req.headers.get('x-forwarded-for');
      const ip = forwarded ? forwarded.split(',')[0].trim() : 
                 req.headers.get('x-real-ip') || 
                 'unknown';
      return `ratelimit:${ip}`;
    },
    skipSuccessfulRequests = false,
    skipFailedRequests = false,
    message = 'Too many requests, please try again later.',
    statusCode = 429,
  } = config;

  return async function rateLimit(request: NextRequest): Promise<NextResponse | null> {
    const key = keyGenerator(request);
    const now = Date.now();
    
    let entry = rateLimitStore.get(key);
    
    if (!entry || entry.resetTime < now) {
      // First request or window expired
      entry = {
        count: 0,
        resetTime: now + windowMs,
      };
    }
    
    entry.count++;
    rateLimitStore.set(key, entry);
    
    const remaining = Math.max(0, maxRequests - entry.count);
    const resetTime = new Date(entry.resetTime).toISOString();
    
    // Add rate limit headers
    const headers = new Headers();
    headers.set('X-RateLimit-Limit', maxRequests.toString());
    headers.set('X-RateLimit-Remaining', remaining.toString());
    headers.set('X-RateLimit-Reset', resetTime);
    
    if (entry.count > maxRequests) {
      const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
      headers.set('Retry-After', retryAfter.toString());
      
      return NextResponse.json(
        { error: message },
        { status: statusCode, headers }
      );
    }
    
    // Return null to continue, attach headers to response later
    return null;
  };
}

// Pre-configured rate limiters
export const authRateLimit = createRateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: process.env.NODE_ENV === 'production' ? 10 : 100,
  keyGenerator: (req: NextRequest) => {
    const forwarded = req.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : 
               req.headers.get('x-real-ip') || 'unknown';
    return `auth:${ip}`;
  },
  message: 'Too many login attempts. Please try again in 15 minutes.',
});

export const apiRateLimit = createRateLimit({
  windowMs: 60000, // 1 minute
  maxRequests: 100, // 100 requests per minute
  message: 'Too many requests, please try again later.',
});

export const strictRateLimit = createRateLimit({
  windowMs: 60000, // 1 minute
  maxRequests: process.env.NODE_ENV === 'production' ? 10 : 100,
  message: 'Too many requests, please try again later.',
});

// Rate limiter for specific user actions (e.g., order placement)
export const userActionRateLimit = createRateLimit({
  windowMs: 60000, // 1 minute
  maxRequests: 10,
  keyGenerator: (req: NextRequest) => {
    // Try to get user ID from session/token
    const authHeader = req.headers.get('authorization');
    if (authHeader) {
      return `useraction:${authHeader.substring(0, 20)}`;
    }
    const forwarded = req.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : 
               req.headers.get('x-real-ip') || 'unknown';
    return `useraction:${ip}`;
  },
  message: 'Too many requests, please try again later.',
});

// Helper to apply rate limit headers to a response
export function applyRateLimitHeaders(
  response: NextResponse,
  rateLimitResult: { limit: number; remaining: number; reset: Date } | null
): NextResponse {
  if (!rateLimitResult) return response;
  
  response.headers.set('X-RateLimit-Limit', rateLimitResult.limit.toString());
  response.headers.set('X-RateLimit-Remaining', rateLimitResult.remaining.toString());
  response.headers.set('X-RateLimit-Reset', rateLimitResult.reset.toISOString());
  
  return response;
}

// Middleware wrapper for easy use
export function withRateLimit(
  handler: (req: NextRequest) => Promise<NextResponse>,
  rateLimiter: (req: NextRequest) => Promise<NextResponse | null>
) {
  return async (req: NextRequest): Promise<NextResponse> => {
    const rateLimitResponse = await rateLimiter(req);
    
    if (rateLimitResponse) {
      // Rate limited - return the error response
      return rateLimitResponse;
    }
    
    // Continue with handler
    const response = await handler(req);
    return response;
  };
}