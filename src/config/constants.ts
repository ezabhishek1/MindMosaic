// src/config/constants.ts
// Application-wide constants and configuration values
// Centralizing these makes the codebase easier to tune and review

import dotenv from 'dotenv';
dotenv.config();

export const APP_CONFIG = {
  PORT: parseInt(process.env.PORT || '3001', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  IS_PRODUCTION: process.env.NODE_ENV === 'production',
} as const;

export const DB_CONFIG = {
  DATABASE_PATH: process.env.DATABASE_PATH || (process.env.VERCEL ? '/tmp/wellness.db' : './data/wellness.db'),
} as const;

export const AUTH_CONFIG = {
  JWT_SECRET: process.env.JWT_SECRET || 'dev-secret-change-in-production',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  BCRYPT_ROUNDS: 12,
} as const;

export const LLM_CONFIG = {
  MODE: (process.env.LLM_MODE || 'mock') as 'mock' | 'anthropic' | 'openai',
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || '',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  MAX_TOKENS: 1024,
  TEMPERATURE: 0.7,
} as const;

export const RATE_LIMIT_CONFIG = {
  WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
  MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
} as const;

// Safety thresholds — tuned conservatively (over-flag is safer than under-flag)
export const SAFETY_CONFIG = {
  // Confidence thresholds for escalation tier determination
  TIER_3_KEYWORD_THRESHOLD: 0.4,
  TIER_2_CONCERN_THRESHOLD: 0.3,
  ENSEMBLE_ESCALATION_THRESHOLD: 0.6,

  // If classification fails, default to this tier (conservative)
  FALLBACK_TIER: 2 as const,

  // Max characters to store from trigger content (privacy)
  MAX_TRIGGER_CONTENT_LENGTH: 500,

  // Crisis helpline numbers (India)
  CRISIS_HELPLINES: {
    AASRA: process.env.CRISIS_HELPLINE_AASRA || '9820466726',
    ICALL: process.env.CRISIS_HELPLINE_ICALL || '9152987821',
  },
} as const;

// Journal constraints
export const JOURNAL_CONFIG = {
  MIN_LENGTH: 10,
  MAX_LENGTH: 5000,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

// Mood dimensions constraints
export const MOOD_CONFIG = {
  MIN_SCORE: 1,
  MAX_SCORE: 10,
  DIMENSIONS: ['stress', 'motivation', 'energy', 'sleep_quality'] as const,
} as const;
