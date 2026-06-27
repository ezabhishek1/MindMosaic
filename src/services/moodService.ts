// src/services/moodService.ts
// Mood logging service — quick emotional check-ins
// Captures multi-dimensional mood (stress, motivation, energy, sleep)

import { v4 as uuidv4 } from 'uuid';
import { Logger } from '../utils/logger';
import { getDb } from '../config/database';
import { validateMoodDimensions } from '../utils/validators';
import type { MoodLog, MoodDimensions } from '../types/api';

const logger = new Logger('MoodService');

export class MoodService {
  /**
   * Log a mood snapshot.
   * Multi-dimensional: stress, motivation, energy, sleep quality (each 1–10).
   */
  createMoodLog(
    userId: string,
    dimensions: MoodDimensions,
    context?: string,
    note?: string
  ): MoodLog {
    logger.info('Creating mood log', { userId });

    const validation = validateMoodDimensions(dimensions);
    if (!validation.valid) {
      throw new Error(`Invalid mood data: ${validation.errors.join(', ')}`);
    }

    const db = getDb();
    const id = uuidv4();

    db.prepare(`
      INSERT INTO mood_logs (id, user_id, timestamp, stress, motivation, energy, sleep_quality, context, note)
      VALUES (?, ?, datetime('now'), ?, ?, ?, ?, ?, ?)
    `).run(
      id, userId,
      dimensions.stress, dimensions.motivation, dimensions.energy, dimensions.sleep_quality,
      context || null, note || null
    );

    logger.info('Mood logged', { id, stress: dimensions.stress });

    return {
      id,
      user_id: userId,
      timestamp: new Date().toISOString(),
      mood_dimensions: dimensions,
      context: context || null,
      note: note || null,
    };
  }

  /**
   * Get mood history for a user (last N days).
   */
  getMoodHistory(
    userId: string,
    days: number = 30,
    limit: number = 100
  ): MoodLog[] {
    const db = getDb();
    const since = new Date();
    since.setDate(since.getDate() - days);

    const rows = db.prepare(`
      SELECT * FROM mood_logs
      WHERE user_id = ? AND timestamp >= ?
      ORDER BY timestamp DESC
      LIMIT ?
    `).all(userId, since.toISOString(), limit) as any[];

    return rows.map(row => ({
      id: row.id,
      user_id: row.user_id,
      timestamp: row.timestamp,
      mood_dimensions: {
        stress: row.stress,
        motivation: row.motivation,
        energy: row.energy,
        sleep_quality: row.sleep_quality,
      },
      context: row.context,
      note: row.note,
    }));
  }

  /**
   * Get recent stress scores for temporal pattern analysis.
   * Used by the safety service to detect escalating stress trends.
   */
  getRecentStressScores(userId: string, days: number = 7): number[] {
    const db = getDb();
    const since = new Date();
    since.setDate(since.getDate() - days);

    const rows = db.prepare(`
      SELECT stress FROM mood_logs
      WHERE user_id = ? AND timestamp >= ?
      ORDER BY timestamp ASC
    `).all(userId, since.toISOString()) as { stress: number }[];

    return rows.map(r => r.stress);
  }

  /**
   * Get mood summary statistics for a time period.
   */
  getMoodSummary(userId: string, days: number = 7): {
    avgStress: number;
    avgMotivation: number;
    avgEnergy: number;
    avgSleep: number;
    totalLogs: number;
    trend: 'improving' | 'stable' | 'declining';
  } {
    const db = getDb();
    const since = new Date();
    since.setDate(since.getDate() - days);

    const result = db.prepare(`
      SELECT
        AVG(stress) as avgStress,
        AVG(motivation) as avgMotivation,
        AVG(energy) as avgEnergy,
        AVG(sleep_quality) as avgSleep,
        COUNT(*) as totalLogs
      FROM mood_logs
      WHERE user_id = ? AND timestamp >= ?
    `).get(userId, since.toISOString()) as any;

    // Calculate trend by comparing first half vs second half
    const midpoint = new Date();
    midpoint.setDate(midpoint.getDate() - Math.floor(days / 2));

    const firstHalf = db.prepare(`
      SELECT AVG(stress) as avgStress FROM mood_logs
      WHERE user_id = ? AND timestamp >= ? AND timestamp < ?
    `).get(userId, since.toISOString(), midpoint.toISOString()) as any;

    const secondHalf = db.prepare(`
      SELECT AVG(stress) as avgStress FROM mood_logs
      WHERE user_id = ? AND timestamp >= ?
    `).get(userId, midpoint.toISOString()) as any;

    let trend: 'improving' | 'stable' | 'declining' = 'stable';
    if (firstHalf?.avgStress && secondHalf?.avgStress) {
      const diff = secondHalf.avgStress - firstHalf.avgStress;
      if (diff > 1) trend = 'declining'; // Stress increasing = declining wellness
      else if (diff < -1) trend = 'improving'; // Stress decreasing = improving
    }

    return {
      avgStress: Math.round((result.avgStress || 0) * 10) / 10,
      avgMotivation: Math.round((result.avgMotivation || 0) * 10) / 10,
      avgEnergy: Math.round((result.avgEnergy || 0) * 10) / 10,
      avgSleep: Math.round((result.avgSleep || 0) * 10) / 10,
      totalLogs: result.totalLogs || 0,
      trend,
    };
  }
}

export const moodService = new MoodService();
