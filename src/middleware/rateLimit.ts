// src/middleware/rateLimit.ts
// Rate limiting middleware to prevent abuse
// Important for a mental health app — protect against brute force and spam

import rateLimit from 'express-rate-limit';
import { RATE_LIMIT_CONFIG } from '../config/constants';

/**
 * General API rate limiter.
 * 100 requests per 15 minutes per IP.
 */
export const apiLimiter = rateLimit({
  windowMs: RATE_LIMIT_CONFIG.WINDOW_MS,
  max: RATE_LIMIT_CONFIG.MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'RATE_LIMITED',
    message: 'Too many requests. Please try again later.',
    timestamp: new Date().toISOString(),
  },
});

/**
 * Stricter rate limiter for auth endpoints.
 * 20 attempts per 15 minutes to prevent brute force.
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'RATE_LIMITED',
    message: 'Too many authentication attempts. Please try again later.',
    timestamp: new Date().toISOString(),
  },
});
