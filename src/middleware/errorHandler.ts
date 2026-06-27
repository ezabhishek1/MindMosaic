// src/middleware/errorHandler.ts
// Centralized error handling middleware
// Ensures no silent failures and consistent error responses

import { Request, Response, NextFunction } from 'express';
import { Logger } from '../utils/logger';

const logger = new Logger('ErrorHandler');

/**
 * Global error handling middleware.
 * Catches all unhandled errors and returns a consistent JSON response.
 *
 * WHY: Silent failures in a mental health app are unacceptable.
 * Every error must be logged and communicated clearly.
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  logger.error('Unhandled error', err, {
    path: req.path,
    method: req.method,
    userId: req.user?.id,
  });

  // Don't leak internal error details in production
  const isProduction = process.env.NODE_ENV === 'production';

  res.status(500).json({
    success: false,
    error: 'INTERNAL_ERROR',
    message: isProduction
      ? 'An unexpected error occurred. Please try again.'
      : err.message,
    timestamp: new Date().toISOString(),
  });
}

/**
 * 404 handler for undefined routes.
 */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: 'NOT_FOUND',
    message: `Route ${req.method} ${req.path} not found`,
    timestamp: new Date().toISOString(),
  });
}
