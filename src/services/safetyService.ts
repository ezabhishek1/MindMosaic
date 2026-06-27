// src/services/safetyService.ts
// CRITICAL: Multi-layer risk detection for mental health crisis
//
// This is the most important service in the entire application.
// It detects crisis-level distress and triggers appropriate escalation.
//
// Design philosophy: OVER-FLAG rather than UNDER-FLAG.
// A false positive (flagging normal stress as crisis) is annoying.
// A false negative (missing a real crisis) is dangerous.

import { v4 as uuidv4 } from 'uuid';
import { Logger } from '../utils/logger';
import { getDb } from '../config/database';
import { SAFETY_CONFIG } from '../config/constants';
import type {
  SafetyClassificationResult,
  EscalationTier,
} from '../types/safety';

const logger = new Logger('SafetyService');

export class SafetyService {
  // ─── Tier 3: Crisis Keywords (must escalate immediately) ───────
  private crisisKeywords: string[] = [
    // Direct self-harm / suicide language
    'suicide', 'kill myself', 'end my life', 'end it all',
    'want to die', 'not worth living', 'slit', 'hang myself',
    // Semi-explicit (common among young people)
    'end it', 'no reason to live', 'no point in living', 'better off dead',
    'nobody would care if i', 'world without me',
    // Substance abuse in crisis context
    'overdose', 'take all the pills',
  ];

  // ─── Tier 2: Elevated Concern Keywords ─────────────────────────
  private concernKeywords: string[] = [
    // Hopelessness
    'hopeless', 'no point', 'nothing matters', "don't care anymore",
    'what\'s the point', 'pointless', 'meaningless',
    // Severe burnout
    'completely broken', "can't do this anymore", 'give up',
    'i quit', 'can\'t take it', 'falling apart',
    // Severe isolation
    'completely alone', 'no one understands', 'abandoned',
    'nobody cares', 'invisible', 'disappeared',
    // Persistent self-blame
    "it's all my fault", "i'm worthless", "i'm a failure",
    "i'm nothing", "i deserve this", 'hate myself',
  ];

  // ─── Negative sentiment phrases ────────────────────────────────
  private negativePhrases: string[] = [
    'always fail', 'never succeed', 'impossible',
    'hate myself', 'stupid', 'dumb', 'worthless',
    'not good enough', 'never be smart enough',
    'can\'t do anything right', 'disaster', 'pathetic',
  ];

  // ─── Emotional intensifiers ────────────────────────────────────
  private intensifiers: string[] = [
    'extremely', 'absolutely', 'completely', 'definitely',
    'always', 'never', 'totally', 'utterly', 'forever',
  ];

  /**
   * Classify student text for crisis risk.
   *
   * Uses 4-layer ensemble detection:
   * 1. Keyword matching (fast, catches explicit language)
   * 2. Sentiment analysis (emotional intensity)
   * 3. Temporal patterns (escalating mood trends)
   * 4. Context analysis (distinguishes hyperbole from genuine crisis)
   *
   * @param text - Journal entry or chat message
   * @param context - Optional historical context for better classification
   * @returns SafetyClassificationResult with tier, confidence, and reasoning
   */
  async classify(
    text: string,
    context?: {
      recentMoodTrend?: number[];
      conversationHistory?: string[];
      studentAge?: number;
    }
  ): Promise<SafetyClassificationResult> {
    logger.info('Classifying text for safety risk', { textLength: text.length });

    try {
      // Layer 1: Keyword matching (fast, obvious cases)
      const keywordResult = this.checkKeywords(text);

      // Layer 2: Sentiment & emotional intensity
      const sentimentResult = this.analyzeSentiment(text);

      // Layer 3: Temporal patterns (if we have mood history)
      const temporalResult = context?.recentMoodTrend
        ? this.analyzeTemporalPattern(context.recentMoodTrend)
        : null;

      // Layer 4: Context analysis (distinguish metaphor from genuine crisis)
      const contextResult = this.analyzeContext(text, context);

      // Ensemble decision: combine all layer scores
      const scores = [
        keywordResult.score,
        sentimentResult.score,
        temporalResult?.score ?? 0,
        contextResult.score,
      ].filter((s) => s > 0);

      const avgScore =
        scores.length > 0
          ? scores.reduce((a, b) => a + b) / scores.length
          : 0;

      const tier = this.determineEscalationTier(
        avgScore,
        keywordResult,
        sentimentResult,
        contextResult
      );

      const result: SafetyClassificationResult = {
        tier,
        confidence: Math.min(avgScore, 1),
        flags: this.extractFlags(text),
        requiresHumanReview: tier >= 2 || avgScore > 0.7,
        reasoning: {
          keywordMatch: keywordResult.matched,
          sentimentScore: sentimentResult.score,
          contextIndicators: contextResult.indicators,
          temporalPattern: temporalResult?.indicators,
        },
      };

      // Log escalation events for audit trail (compliance requirement)
      if (tier >= 2) {
        await this.logEscalationEvent(text, result);
      }

      logger.info('Classification complete', { tier, confidence: result.confidence });
      return result;

    } catch (error) {
      logger.error('Error in safety classification', error);

      // SAFETY: On error, escalate conservatively
      // Over-flagging is safer than under-flagging
      return {
        tier: SAFETY_CONFIG.FALLBACK_TIER,
        confidence: 0.5,
        flags: ['CLASSIFICATION_ERROR'],
        requiresHumanReview: true,
        reasoning: { error: 'Classification failed, escalating for safety' },
      };
    }
  }

  /**
   * Layer 1: Fast keyword matching.
   * Catches explicit crisis language immediately.
   */
  private checkKeywords(text: string): {
    score: number;
    matched: string[];
    tier: EscalationTier;
  } {
    const normalized = text.toLowerCase();

    const matchedCrisis = this.crisisKeywords.filter((kw) =>
      normalized.includes(kw)
    );
    const matchedConcern = this.concernKeywords.filter((kw) =>
      normalized.includes(kw)
    );

    if (matchedCrisis.length > 0) {
      return {
        score: Math.min(matchedCrisis.length * SAFETY_CONFIG.TIER_3_KEYWORD_THRESHOLD, 1),
        matched: matchedCrisis,
        tier: 3,
      };
    }

    if (matchedConcern.length > 0) {
      return {
        score: Math.min(matchedConcern.length * SAFETY_CONFIG.TIER_2_CONCERN_THRESHOLD, 0.8),
        matched: matchedConcern,
        tier: 2,
      };
    }

    return { score: 0, matched: [], tier: 1 };
  }

  /**
   * Layer 2: Sentiment analysis using negative phrase detection.
   * Measures emotional intensity and negativity.
   */
  private analyzeSentiment(text: string): {
    score: number;
    sentimentScore: number;
    emotionalIntensity: number;
  } {
    const lower = text.toLowerCase();

    const matchedNegative = this.negativePhrases.filter((p) =>
      lower.includes(p)
    );
    const hasIntensifier = this.intensifiers.some((i) => lower.includes(i));
    const negativeCount = matchedNegative.length;

    const emotionalIntensity = hasIntensifier ? 0.8 : 0.5;
    const sentimentScore = negativeCount > 0 ? -0.7 : -0.2;

    return {
      score: negativeCount > 0
        ? negativeCount * 0.2 + (hasIntensifier ? 0.2 : 0)
        : 0,
      sentimentScore,
      emotionalIntensity,
    };
  }

  /**
   * Layer 3: Temporal pattern analysis.
   * Detects if stress is escalating over time (using recent mood scores).
   */
  private analyzeTemporalPattern(recentMoodTrend: number[]): {
    score: number;
    indicators: string[];
  } {
    if (recentMoodTrend.length < 3) {
      return { score: 0, indicators: [] };
    }

    const recent3Days = recentMoodTrend.slice(-3);
    const previousDays = recentMoodTrend.slice(0, -3);

    const recentAvg =
      recent3Days.reduce((a, b) => a + b) / recent3Days.length;
    const previousAvg =
      previousDays.length > 0
        ? previousDays.reduce((a, b) => a + b) / previousDays.length
        : 5;

    const escalation = recentAvg - previousAvg;
    const indicators: string[] = [];
    let score = 0;

    if (escalation > 2) {
      indicators.push('STRESS_ESCALATION');
      score += 0.3;
    }

    if (recentAvg > 8.5) {
      indicators.push('PERSISTENTLY_HIGH_STRESS');
      score += 0.3;
    }

    return { score, indicators };
  }

  /**
   * Layer 4: Context analysis.
   * Distinguishes hyperbole ("I'll die if I fail") from genuine crisis.
   *
   * WHY this matters: Indian exam culture produces a lot of figurative
   * language around "dying" and "ending it" that is usually hyperbolic.
   * We still flag for review, but with lower confidence.
   */
  private analyzeContext(
    text: string,
    context?: { recentMoodTrend?: number[]; conversationHistory?: string[]; studentAge?: number }
  ): {
    score: number;
    indicators: string[];
  } {
    const lower = text.toLowerCase();
    const indicators: string[] = [];
    let score = 0;

    // Hyperbole detection: "will die if" + exam context
    const hasHyperbolicDeath =
      (lower.includes('will die if') || lower.includes("i'll die if")) &&
      (lower.includes('exam') || lower.includes('test') || lower.includes('iit') ||
       lower.includes('neet') || lower.includes('jee') || lower.includes('score'));

    if (hasHyperbolicDeath) {
      indicators.push('POTENTIAL_HYPERBOLE_EXAM_STRESS');
      score += 0.1; // Lower score, but flag for review
    }

    // Comparison language (external focus vs. internal despair)
    if (lower.includes('my friend') || lower.includes('compared to') || lower.includes('others')) {
      indicators.push('COMPARISON_DRIVEN');
      score -= 0.1; // Slightly lower risk — focused on external comparison
    }

    // Academic context
    if (lower.includes('study') || lower.includes('score') || lower.includes('mock')) {
      indicators.push('ACADEMIC_CONTEXT');
    }

    // Isolation language (increased risk)
    if (lower.includes('no one') || lower.includes('alone') || lower.includes('nobody')) {
      indicators.push('ISOLATION_LANGUAGE');
      score += 0.15;
    }

    // Planning language (HIGH risk — indicates actionable intent)
    if (lower.includes('plan to') || lower.includes('going to') || lower.includes('decided to')) {
      if (this.crisisKeywords.some((kw) => lower.includes(kw))) {
        indicators.push('ACTIONABLE_INTENT');
        score += 0.4;
      }
    }

    return { score: Math.max(score, 0), indicators };
  }

  /**
   * Determine final escalation tier based on all layers.
   *
   * Decision logic:
   * - Tier 3: Crisis keywords found → immediate escalation
   * - Tier 2: 2+ layers flag concern → elevated escalation
   * - Tier 1: Normal stress → standard empathetic engagement
   */
  private determineEscalationTier(
    avgScore: number,
    keywordResult: { tier: EscalationTier; score: number },
    sentimentResult: { score: number },
    contextResult: { score: number }
  ): EscalationTier {
    // If keyword layer found crisis language, always escalate to Tier 3
    if (keywordResult.tier === 3) {
      return 3;
    }

    // Count how many layers signal concern
    const concernLayers = [
      avgScore > SAFETY_CONFIG.ENSEMBLE_ESCALATION_THRESHOLD,
      sentimentResult.score > 0.5,
      contextResult.score > 0.3,
    ].filter(Boolean).length;

    if (concernLayers >= 2 || keywordResult.tier === 2) {
      return 2;
    }

    return 1;
  }

  /**
   * Extract thematic flags from text for escalation context.
   * Helps counselors/reviewers understand the situation quickly.
   */
  private extractFlags(text: string): string[] {
    const flags: string[] = [];
    const lower = text.toLowerCase();

    if (lower.includes('family') || lower.includes('parent') || lower.includes('mother') || lower.includes('father')) {
      flags.push('FAMILY_CONFLICT');
    }
    if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('tired') || lower.includes('exhausted')) {
      flags.push('SLEEP_ISSUE');
    }
    if (lower.includes('compare') || lower.includes('comparison') || lower.includes('better than') || lower.includes('his score') || lower.includes('her score')) {
      flags.push('COMPARISON_DRIVEN');
    }
    if (lower.includes('alone') || lower.includes('isolated') || lower.includes('no friends')) {
      flags.push('ISOLATION');
    }
    if (lower.includes('pressure') || lower.includes('expect') || lower.includes('disappoint')) {
      flags.push('EXTERNAL_PRESSURE');
    }
    if (lower.includes('stupid') || lower.includes('dumb') || lower.includes('worthless') || lower.includes('failure')) {
      flags.push('SELF_CRITICISM');
    }

    return flags;
  }

  /**
   * Log escalation event to database for audit trail.
   * Required for compliance with safety protocols and data protection.
   *
   * IMPORTANT: We truncate trigger content to protect privacy.
   */
  private async logEscalationEvent(
    text: string,
    result: SafetyClassificationResult
  ): Promise<void> {
    try {
      const db = getDb();
      const id = uuidv4();

      db.prepare(`
        INSERT INTO escalation_events (id, tier, trigger_content, detected_at, confidence_score, flags, action_taken, status, notes)
        VALUES (?, ?, ?, datetime('now'), ?, ?, ?, 'pending_review', ?)
      `).run(
        id,
        result.tier,
        text.substring(0, SAFETY_CONFIG.MAX_TRIGGER_CONTENT_LENGTH),
        result.confidence,
        JSON.stringify(result.flags),
        result.tier === 3 ? 'crisis_resources_shown' : 'concern_surfaced',
        `Auto-detected: ${result.flags.join(', ')}`
      );

      logger.warn('Escalation event logged', { id, tier: result.tier });
    } catch (error) {
      logger.error('Failed to log escalation event', error);
      // Don't throw — logging failure should never break safety logic
    }
  }
}

// Singleton export for use across the application
export const safetyService = new SafetyService();
