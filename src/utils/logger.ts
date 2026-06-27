// src/utils/logger.ts
// Structured logging utility
// Uses severity levels and structured data for easy monitoring

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const COLORS: Record<LogLevel, string> = {
  debug: '\x1b[36m', // cyan
  info: '\x1b[32m',  // green
  warn: '\x1b[33m',  // yellow
  error: '\x1b[31m', // red
};

const RESET = '\x1b[0m';

const currentLevel = (process.env.LOG_LEVEL as LogLevel) || 'info';

/**
 * Structured logger with context support.
 * Each service creates its own logger instance with a namespace.
 *
 * Usage:
 *   const logger = new Logger('SafetyService');
 *   logger.info('Classification complete', { tier: 2, confidence: 0.87 });
 */
export class Logger {
  private namespace: string;

  constructor(namespace: string) {
    this.namespace = namespace;
  }

  debug(message: string, data?: Record<string, unknown>): void {
    this.log('debug', message, data);
  }

  info(message: string, data?: Record<string, unknown>): void {
    this.log('info', message, data);
  }

  warn(message: string, data?: Record<string, unknown>): void {
    this.log('warn', message, data);
  }

  error(message: string, error?: unknown, data?: Record<string, unknown>): void {
    const errorData = error instanceof Error
      ? { error_message: error.message, error_stack: error.stack, ...data }
      : { error, ...data };
    this.log('error', message, errorData);
  }

  private log(level: LogLevel, message: string, data?: Record<string, unknown>): void {
    if (LOG_LEVELS[level] < LOG_LEVELS[currentLevel]) return;

    const timestamp = new Date().toISOString();
    const color = COLORS[level];
    const prefix = `${color}[${level.toUpperCase()}]${RESET}`;
    const ns = `\x1b[35m[${this.namespace}]${RESET}`;

    const logLine = `${prefix} ${timestamp} ${ns} ${message}`;

    if (data && Object.keys(data).length > 0) {
      console.log(logLine, JSON.stringify(data, null, 0));
    } else {
      console.log(logLine);
    }
  }
}

// Default logger instance for quick use
export const logger = new Logger('App');
