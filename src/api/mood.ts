// src/api/mood.ts
// Mood logging API routes

import { Router, Request, Response } from 'express';
import { authenticate } from '../middleware/auth';
import { moodService } from '../services/moodService';
import { Logger } from '../utils/logger';

const router = Router();
const logger = new Logger('MoodAPI');

/**
 * POST /api/mood
 * Log a mood snapshot (stress, motivation, energy, sleep quality).
 */
router.post('/', authenticate, (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { mood_dimensions, context, note } = req.body;

    if (!mood_dimensions) {
      res.status(400).json({
        success: false,
        error: 'VALIDATION_ERROR',
        message: 'mood_dimensions is required',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const moodLog = moodService.createMoodLog(userId, mood_dimensions, context, note);

    res.status(201).json({
      success: true,
      data: moodLog,
      message: 'Mood logged successfully.',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error logging mood', error);
    const message = error instanceof Error ? error.message : 'Failed to log mood';
    res.status(400).json({
      success: false,
      error: 'MOOD_LOG_FAILED',
      message,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/mood
 * Get mood history (default: last 30 days).
 */
router.get('/', authenticate, (req: Request, res: Response) => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const moods = moodService.getMoodHistory(req.user!.id, days);

    res.json({
      success: true,
      data: moods,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching mood history', error);
    res.status(500).json({
      success: false,
      error: 'FETCH_FAILED',
      message: 'Failed to fetch mood history.',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/mood/summary
 * Get mood summary statistics.
 */
router.get('/summary', authenticate, (req: Request, res: Response) => {
  try {
    const days = parseInt(req.query.days as string) || 7;
    const summary = moodService.getMoodSummary(req.user!.id, days);

    res.json({
      success: true,
      data: summary,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching mood summary', error);
    res.status(500).json({
      success: false,
      error: 'FETCH_FAILED',
      message: 'Failed to fetch mood summary.',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;
