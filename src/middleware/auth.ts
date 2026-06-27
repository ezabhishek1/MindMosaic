// src/middleware/auth.ts
// JWT authentication middleware
// Verifies token and attaches user info to req.user

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AUTH_CONFIG } from '../config/constants';
import { Logger } from '../utils/logger';
import type { AuthTokenPayload } from '../types/user';

const logger = new Logger('AuthMiddleware');

/**
 * Authentication middleware.
 * Verifies the JWT token from the Authorization header.
 * If valid, attaches user info to req.user.
 *
 * Usage: router.get('/protected', authenticate, handler)
 */
export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      error: 'UNAUTHORIZED',
      message: 'Authentication required. Provide a Bearer token.',
      timestamp: new Date().toISOString(),
    });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, AUTH_CONFIG.JWT_SECRET) as AuthTokenPayload;

    req.user = {
      id: decoded.userId,
      email: decoded.email,
    };

    next();
  } catch (error) {
    logger.warn('Invalid token', { error: error instanceof Error ? error.message : 'unknown' });
    res.status(401).json({
      success: false,
      error: 'INVALID_TOKEN',
      message: 'Invalid or expired authentication token.',
      timestamp: new Date().toISOString(),
    });
  }
}

/**
 * Generate a JWT token for a user.
 */
export function generateToken(userId: string, email: string): string {
    const token = jwt.sign(
      { id: userId, email: email },
      process.env.JWT_SECRET!,
      { expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any }
    );
    return token;
}
