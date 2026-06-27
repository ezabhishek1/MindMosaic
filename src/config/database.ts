// src/config/database.ts
// SQLite database setup with better-sqlite3
// Using SQLite for zero-config setup — judges can run immediately without Docker

import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { DB_CONFIG } from './constants';
import { logger } from '../utils/logger';

let db: Database.Database;

/**
 * Initialize the SQLite database and create tables if they don't exist.
 * Uses WAL mode for better concurrent read performance.
 */
export function initializeDatabase(): Database.Database {
  const dbPath = path.resolve(DB_CONFIG.DATABASE_PATH);
  const dbDir = path.dirname(dbPath);

  // Ensure the data directory exists
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  db = new Database(dbPath);

  // Enable WAL mode for better performance with concurrent reads
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  createTables();

  logger.info('Database initialized', { path: dbPath });
  return db;
}

/**
 * Create all required tables.
 * Idempotent — safe to call on every startup.
 */
function createTables(): void {
  db.exec(`
    -- Users table
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      exam_type TEXT NOT NULL DEFAULT 'OTHER',
      exam_date TEXT,
      language_preference TEXT NOT NULL DEFAULT 'en',
      guardian_notifications INTEGER NOT NULL DEFAULT 0,
      institution_dashboard INTEGER NOT NULL DEFAULT 0,
      safety_escalation_override INTEGER NOT NULL DEFAULT 1,
      data_retention_days INTEGER NOT NULL DEFAULT 365,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Journal entries
    CREATE TABLE IF NOT EXISTS journal_entries (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      text TEXT NOT NULL,
      timestamp TEXT NOT NULL DEFAULT (datetime('now')),
      status TEXT NOT NULL DEFAULT 'pending_analysis',
      sentiment_score REAL,
      detected_themes TEXT,        -- JSON array
      stress_triggers TEXT,        -- JSON array
      emotional_tone TEXT,
      language_patterns TEXT,      -- JSON object
      safety_flags TEXT,           -- JSON array
      safety_tier INTEGER NOT NULL DEFAULT 1,
      ai_response TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- Mood logs
    CREATE TABLE IF NOT EXISTS mood_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      timestamp TEXT NOT NULL DEFAULT (datetime('now')),
      stress INTEGER NOT NULL,
      motivation INTEGER NOT NULL,
      energy INTEGER NOT NULL,
      sleep_quality INTEGER NOT NULL,
      context TEXT,
      note TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- Chat conversations
    CREATE TABLE IF NOT EXISTS conversations (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      started_at TEXT NOT NULL DEFAULT (datetime('now')),
      ended_at TEXT,
      messages TEXT NOT NULL DEFAULT '[]',    -- JSON array of ChatMessage
      mood_before TEXT,                       -- JSON object
      mood_after TEXT,                        -- JSON object
      safety_tier INTEGER NOT NULL DEFAULT 1,
      flagged INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- Escalation events (audit trail — required for safety compliance)
    CREATE TABLE IF NOT EXISTS escalation_events (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      tier INTEGER NOT NULL,
      trigger_content TEXT,
      detected_at TEXT NOT NULL DEFAULT (datetime('now')),
      confidence_score REAL,
      flags TEXT,                             -- JSON array
      action_taken TEXT,
      student_response TEXT,
      status TEXT NOT NULL DEFAULT 'pending_review',
      notes TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    -- Performance indexes
    CREATE INDEX IF NOT EXISTS idx_journal_user_id ON journal_entries(user_id);
    CREATE INDEX IF NOT EXISTS idx_journal_timestamp ON journal_entries(user_id, timestamp);
    CREATE INDEX IF NOT EXISTS idx_mood_user_id ON mood_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_mood_timestamp ON mood_logs(user_id, timestamp);
    CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON conversations(user_id);
    CREATE INDEX IF NOT EXISTS idx_escalation_user_id ON escalation_events(user_id);
    CREATE INDEX IF NOT EXISTS idx_escalation_tier ON escalation_events(tier);
  `);

  logger.info('Database tables created/verified');
}

/**
 * Get the database instance. Must call initializeDatabase() first.
 */
export function getDb(): Database.Database {
  if (!db) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  return db;
}

/**
 * Close the database connection gracefully.
 */
export function closeDatabase(): void {
  if (db) {
    db.close();
    logger.info('Database connection closed');
  }
}
