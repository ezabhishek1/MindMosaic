// src/index.ts
// Mental Wellness Tracker — Server Entry Point
//
// Express server with all middleware, routes, and security headers.
// Serves the React frontend in production mode.

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import path from 'path';
import { APP_CONFIG } from './config/constants';
import { initializeDatabase, closeDatabase } from './config/database';
import { apiLimiter } from './middleware/rateLimit';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { Logger } from './utils/logger';

// Route imports
import authRoutes from './api/auth';
import journalRoutes from './api/journal';
import chatRoutes from './api/chat';
import moodRoutes from './api/mood';

const logger = new Logger('Server');
const app = express();

// ─── Security Middleware ─────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: APP_CONFIG.IS_PRODUCTION ? undefined : false,
}));
app.use(cors({
  origin: APP_CONFIG.IS_PRODUCTION
    ? ['https://your-domain.com']
    : ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
}));

// ─── Performance Middleware ──────────────────────────────────
app.use(compression());
app.use(express.json({ limit: '10kb' })); // Limit body size for security
app.use(express.urlencoded({ extended: true }));

// ─── Rate Limiting ───────────────────────────────────────────
app.use('/api/', apiLimiter);

// ─── Request Logging ─────────────────────────────────────────
app.use((req, _res, next) => {
  if (req.path.startsWith('/api/')) {
    logger.debug(`${req.method} ${req.path}`, {
      ip: req.ip,
      userAgent: req.get('user-agent')?.substring(0, 50),
    });
  }
  next();
});

// ─── API Routes ──────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/mood', moodRoutes);

// ─── Health Check ────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'healthy',
      version: '1.0.0',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

// ─── Serve Frontend (Production) ─────────────────────────────
const frontendPath = path.join(__dirname, '../dist/client');
app.use(express.static(frontendPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }
  res.sendFile(path.join(frontendPath, 'index.html'), (err) => {
    if (err) next();
  });
});

// ─── Error Handling ──────────────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

// ─── Start Server ────────────────────────────────────────────
// Initialize database eagerly for serverless environments
initializeDatabase();

function start(): void {
  app.listen(APP_CONFIG.PORT, () => {
    logger.info(`🚀 Mental Wellness Tracker server running`, {
      port: APP_CONFIG.PORT,
      mode: APP_CONFIG.NODE_ENV,
      url: `http://localhost:${APP_CONFIG.PORT}`,
    });
    logger.info('API endpoints:');
    logger.info('  POST /api/auth/register  — Create account');
    logger.info('  POST /api/auth/login     — Login');
    logger.info('  GET  /api/auth/profile   — Get profile');
    logger.info('  POST /api/journal        — Submit journal entry');
    logger.info('  GET  /api/journal        — Get journal entries');
    logger.info('  POST /api/chat           — Send chat message');
    logger.info('  POST /api/mood           — Log mood');
    logger.info('  GET  /api/mood           — Get mood history');
    logger.info('  GET  /api/health         — Health check');
  });
}

// Graceful shutdown
process.on('SIGINT', () => {
  logger.info('Shutting down gracefully...');
  closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', () => {
  logger.info('Shutting down gracefully...');
  closeDatabase();
  process.exit(0);
});

// Only start the server listening if not in Vercel environment
if (!process.env.VERCEL) {
  start();
}

export default app;
