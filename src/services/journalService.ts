// src/services/journalService.ts
// Journal entry CRUD + async AI analysis pipeline
// Demonstrates: input validation, async processing, efficient queries

import { v4 as uuidv4 } from 'uuid';
import { Logger } from '../utils/logger';
import { getDb } from '../config/database';
import { sanitizeInput } from '../utils/sanitizer';
import { validateJournalEntry } from '../utils/validators';
import { aiCompanionService } from './aiCompanionService';
import { safetyService } from './safetyService';
import { JOURNAL_CONFIG } from '../config/constants';
import type { JournalEntry, ParsedMetadata, WeeklyInsight } from '../types/journal';

const logger = new Logger('JournalService');

export class JournalService {
  /**
   * Create a journal entry and immediately trigger AI analysis.
   * In production, analysis would be queued (Bull/Redis). For this demo,
   * we run it inline but structure the code as if it were async.
   */
  async createEntry(
    userId: string,
    text: string
  ): Promise<{ entry_id: string; status: string; analysis: ParsedMetadata | null; ai_response: string | null }> {
    logger.info('Creating journal entry', { userId, textLength: text.length });

    // SECURITY: Validate input
    const validation = validateJournalEntry(text);
    if (!validation.valid) {
      throw new Error(`Invalid entry: ${validation.errors.join(', ')}`);
    }

    // SECURITY: Sanitize input before storing
    const sanitized = sanitizeInput(text);
    const db = getDb();
    const id = uuidv4();

    // Create entry with pending status
    db.prepare(`
      INSERT INTO journal_entries (id, user_id, text, timestamp, status)
      VALUES (?, ?, ?, datetime('now'), 'pending_analysis')
    `).run(id, userId, sanitized);

    logger.info('Entry created', { entryId: id });

    // Run analysis (in production: await analysisQueue.add({ entryId: id }))
    let analysis: ParsedMetadata | null = null;
    let aiResponse: string | null = null;

    try {
      // Step 1: Safety check FIRST (before any other processing)
      const safetyResult = await safetyService.classify(sanitized);

      if (safetyResult.tier >= 3) {
        // Crisis detected — update entry and stop normal processing
        db.prepare(`
          UPDATE journal_entries SET status = 'escalation_required', safety_tier = ?
          WHERE id = ?
        `).run(safetyResult.tier, id);

        logger.warn('Crisis detected in journal', { entryId: id, tier: safetyResult.tier });
        return { entry_id: id, status: 'escalation_required', analysis: null, ai_response: null };
      }

      // Step 2: AI analysis (sentiment, themes, triggers)
      const aiAnalysis = await aiCompanionService.analyzeForPatterns(sanitized);

      analysis = {
        sentiment_score: aiAnalysis.sentiment,
        detected_themes: aiAnalysis.themes,
        stress_triggers: aiAnalysis.triggers,
        emotional_tone: aiAnalysis.tone,
        language_patterns: aiAnalysis.patterns,
        safety_flags: safetyResult.flags,
      };

      // Step 3: Generate personalized AI response
      // Fetch user context for personalization
      const user = db.prepare('SELECT name, exam_type FROM users WHERE id = ?').get(userId) as { name: string; exam_type: string } | undefined;

      // Fetch recent themes for context continuity
      const recentEntries = db.prepare(`
        SELECT detected_themes FROM journal_entries
        WHERE user_id = ? AND status = 'analyzed' AND detected_themes IS NOT NULL
        ORDER BY timestamp DESC LIMIT 5
      `).all(userId) as { detected_themes: string }[];

      const recentThemes = recentEntries
        .flatMap(e => {
          try { return JSON.parse(e.detected_themes); } catch { return []; }
        });

      aiResponse = await aiCompanionService.generateJournalResponse(
        sanitized,
        aiAnalysis,
        {
          name: user?.name,
          examType: user?.exam_type,
          recentThemes,
        }
      );

      // Step 4: Store analysis results
      db.prepare(`
        UPDATE journal_entries
        SET status = 'analyzed',
            sentiment_score = ?,
            detected_themes = ?,
            stress_triggers = ?,
            emotional_tone = ?,
            language_patterns = ?,
            safety_flags = ?,
            safety_tier = ?,
            ai_response = ?
        WHERE id = ?
      `).run(
        analysis.sentiment_score,
        JSON.stringify(analysis.detected_themes),
        JSON.stringify(analysis.stress_triggers),
        analysis.emotional_tone,
        JSON.stringify(analysis.language_patterns),
        JSON.stringify(analysis.safety_flags),
        safetyResult.tier,
        aiResponse,
        id
      );

      logger.info('Entry analyzed successfully', { entryId: id, themes: aiAnalysis.themes });

    } catch (error) {
      logger.error('Error analyzing journal entry', error);
      db.prepare(`UPDATE journal_entries SET status = 'analysis_failed' WHERE id = ?`).run(id);
    }

    return { entry_id: id, status: analysis ? 'analyzed' : 'analysis_failed', analysis, ai_response: aiResponse };
  }

  /**
   * Get user's journal entries with pagination.
   * EFFICIENCY: Pagination prevents loading thousands of entries into memory.
   */
  getEntries(
    userId: string,
    options: { page?: number; limit?: number; sortBy?: 'newest' | 'oldest' } = {}
  ): { entries: JournalEntry[]; total: number; page: number; pages: number } {
    const page = options.page || 1;
    const limit = Math.min(options.limit || JOURNAL_CONFIG.DEFAULT_PAGE_SIZE, JOURNAL_CONFIG.MAX_PAGE_SIZE);
    const offset = (page - 1) * limit;
    const order = options.sortBy === 'oldest' ? 'ASC' : 'DESC';

    const db = getDb();

    const entries = db.prepare(`
      SELECT * FROM journal_entries
      WHERE user_id = ?
      ORDER BY timestamp ${order}
      LIMIT ? OFFSET ?
    `).all(userId, limit, offset) as any[];

    const totalResult = db.prepare(
      'SELECT COUNT(*) as count FROM journal_entries WHERE user_id = ?'
    ).get(userId) as { count: number };

    const total = totalResult.count;
    const pages = Math.ceil(total / limit);

    // Parse JSON fields
    const parsed = entries.map(e => ({
      ...e,
      parsed_metadata: e.detected_themes ? {
        sentiment_score: e.sentiment_score,
        detected_themes: JSON.parse(e.detected_themes || '[]'),
        stress_triggers: JSON.parse(e.stress_triggers || '[]'),
        emotional_tone: e.emotional_tone,
        language_patterns: JSON.parse(e.language_patterns || '{}'),
        safety_flags: JSON.parse(e.safety_flags || '[]'),
      } : null,
    }));

    return { entries: parsed, total, page, pages };
  }

  /**
   * Get a single journal entry (with ownership check).
   */
  getEntry(entryId: string, userId: string): JournalEntry | null {
    const db = getDb();
    const entry = db.prepare(
      'SELECT * FROM journal_entries WHERE id = ? AND user_id = ?'
    ).get(entryId, userId) as any;

    if (!entry) return null;

    return {
      ...entry,
      parsed_metadata: entry.detected_themes ? {
        sentiment_score: entry.sentiment_score,
        detected_themes: JSON.parse(entry.detected_themes || '[]'),
        stress_triggers: JSON.parse(entry.stress_triggers || '[]'),
        emotional_tone: entry.emotional_tone,
        language_patterns: JSON.parse(entry.language_patterns || '{}'),
        safety_flags: JSON.parse(entry.safety_flags || '[]'),
      } : null,
    };
  }

  /**
   * Generate weekly insights from journal + mood data.
   * Aggregates themes, detects trends, and produces personalized observations.
   */
  async generateWeeklyInsights(userId: string): Promise<WeeklyInsight> {
    logger.info('Generating weekly insights', { userId });

    const db = getDb();
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekAgoStr = weekAgo.toISOString();

    // Fetch recent journal entries
    const entries = db.prepare(`
      SELECT sentiment_score, detected_themes, stress_triggers, emotional_tone, language_patterns
      FROM journal_entries
      WHERE user_id = ? AND timestamp >= ? AND status = 'analyzed'
      ORDER BY timestamp ASC
    `).all(userId, weekAgoStr) as any[];

    // Fetch recent mood logs
    const moods = db.prepare(`
      SELECT stress, motivation, energy, sleep_quality, timestamp
      FROM mood_logs
      WHERE user_id = ? AND timestamp >= ?
      ORDER BY timestamp ASC
    `).all(userId, weekAgoStr) as any[];

    // Mood trend (stress scores)
    const moodTrend = moods.map((m: any) => m.stress);

    // Aggregate themes
    const themeCounts: Record<string, number> = {};
    entries.forEach((e: any) => {
      try {
        const themes = JSON.parse(e.detected_themes || '[]');
        themes.forEach((theme: string) => {
          themeCounts[theme] = (themeCounts[theme] || 0) + 1;
        });
      } catch { /* skip malformed */ }
    });

    const topThemes = Object.entries(themeCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([theme, frequency]) => ({ theme, frequency }));

    // Sentiment shift
    const sentiments = entries
      .filter((e: any) => e.sentiment_score !== null)
      .map((e: any) => e.sentiment_score);

    const prevWeekSentiment = sentiments.length > 3
      ? sentiments.slice(0, Math.floor(sentiments.length / 2)).reduce((a: number, b: number) => a + b, 0) / Math.floor(sentiments.length / 2)
      : 0;
    const currWeekSentiment = sentiments.length > 0
      ? sentiments.slice(-Math.ceil(sentiments.length / 2)).reduce((a: number, b: number) => a + b, 0) / Math.ceil(sentiments.length / 2)
      : 0;

    const sentimentShift = currWeekSentiment - prevWeekSentiment;
    const trending: 'improving' | 'stable' | 'declining' =
      sentimentShift > 0.1 ? 'improving' :
      sentimentShift < -0.1 ? 'declining' : 'stable';

    // Generate AI insight
    const user = db.prepare('SELECT name FROM users WHERE id = ?').get(userId) as { name: string } | undefined;

    const highlight = await aiCompanionService.generateWeeklyInsight({
      moodTrend,
      topThemes,
      sentimentShift,
      userName: user?.name,
    });

    // Generate recommendations
    const recommendations = this.generateRecommendations(topThemes);

    return {
      mood_trend: moodTrend,
      themes: topThemes,
      language_shift: {
        previous_week_sentiment: prevWeekSentiment,
        current_week_sentiment: currWeekSentiment,
        trending,
      },
      recommendations,
      highlight,
    };
  }

  /**
   * Generate contextual recommendations based on detected themes.
   */
  private generateRecommendations(themes: { theme: string; frequency: number }[]): string[] {
    const recommendations: string[] = [];

    const themeMap: Record<string, string> = {
      comparison: 'Try limiting social media during study hours. Your worth isn\'t defined by peer comparisons.',
      perfectionism: 'Progress over perfection. Small, consistent improvements compound over time.',
      parental_pressure: 'Your well-being matters as much as any exam. Consider sharing how you feel with someone you trust.',
      sleep_deprivation: 'Quality sleep improves retention and mental clarity. Aim for 7-8 hours.',
      isolation: 'Connection matters. Reach out to a friend, family member, or counselor this week.',
      exam_anxiety: 'Practice is confidence. Mock tests are data points, not verdicts on your ability.',
      self_criticism: 'Notice how you talk to yourself. Would you say those things to a friend? Offer yourself the same kindness.',
      general_stress: 'You\'re managing a lot. A 5-minute breathing exercise between study blocks can help reset your focus.',
    };

    themes.forEach(({ theme, frequency }) => {
      if (frequency >= 1 && themeMap[theme]) {
        recommendations.push(themeMap[theme]);
      }
    });

    if (recommendations.length === 0) {
      recommendations.push('Keep journaling — tracking your wellness is a powerful habit, even on good days.');
    }

    return recommendations.slice(0, 3); // Max 3 recommendations
  }
}

export const journalService = new JournalService();
