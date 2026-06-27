// src/api/journal.ts
// Journal entry API routes
// Demonstrates: input validation, auth, async processing, pagination

import { Router, Request, Response } from 'express';
import { authenticate } from '../middleware/auth';
import { journalService } from '../services/journalService';
import { Logger } from '../utils/logger';

const router = Router();
const logger = new Logger('JournalAPI');

/**
 * POST /api/journal
 * Create a new journal entry and trigger AI analysis.
 *
 * SECURITY: Requires authentication (JWT)
 * EFFICIENCY: Analysis runs inline but is structured for async queuing
 */
router.post('/', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { text } = req.body;

    logger.info('Journal submission', { userId, textLength: text?.length });

    const result = await journalService.createEntry(userId, text);

    res.status(201).json({
      success: true,
      data: {
        entry_id: result.entry_id,
        status: result.status,
        analysis: result.analysis,
        ai_response: result.ai_response,
      },
      message: result.status === 'escalation_required'
        ? 'We noticed something important in your entry. Please see the resources below.'
        : 'Journal entry saved and analyzed.',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error submitting journal', error);
    const message = error instanceof Error ? error.message : 'Unknown error';

    res.status(400).json({
      success: false,
      error: 'JOURNAL_SUBMISSION_FAILED',
      message,
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/journal
 * Get user's journal entries with pagination.
 *
 * EFFICIENCY: Pagination prevents loading thousands of entries.
 * SECURITY: User can only access their own entries (auth + user_id filter).
 */
router.get('/', authenticate, (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const page = parseInt(String(req.query.page)) || 1;
    const limit = parseInt(String(req.query.limit)) || 20;
    const sortBy = (req.query.sortBy as 'newest' | 'oldest') || 'newest';

    const result = journalService.getEntries(userId, { page, limit, sortBy });

    res.json({
      success: true,
      data: result.entries,
      pagination: {
        page: result.page,
        pages: result.pages,
        total: result.total,
        limit,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching entries', error);
    res.status(500).json({
      success: false,
      error: 'FETCH_FAILED',
      message: 'Failed to fetch journal entries.',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/journal/:id
 * Get a specific journal entry (with ownership check).
 */
router.get('/:id', authenticate, (req: Request, res: Response) => {
  try {
    const entry = journalService.getEntry(String(req.params.id), req.user!.id);

    if (!entry) {
      res.status(404).json({
        success: false,
        error: 'NOT_FOUND',
        message: 'Journal entry not found.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    res.json({
      success: true,
      data: entry,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching entry', error);
    res.status(500).json({
      success: false,
      error: 'FETCH_FAILED',
      message: 'Failed to fetch journal entry.',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/journal/insights/weekly
 * Get weekly wellness insights.
 */
router.get('/insights/weekly', authenticate, async (req: Request, res: Response) => {
  try {
    const insights = await journalService.generateWeeklyInsights(req.user!.id);

    res.json({
      success: true,
      data: insights,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error generating insights', error);
    res.status(500).json({
      success: false,
      error: 'INSIGHT_FAILED',
      message: 'Failed to generate weekly insights.',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;
