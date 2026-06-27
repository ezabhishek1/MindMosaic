// tests/unit/safetyService.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { safetyService } from '../../src/services/safetyService';
import { SAFETY_CONFIG } from '../../src/config/constants';
import * as db from '../../src/config/database';

vi.mock('../../src/config/database', () => ({
  getDb: vi.fn(() => ({
    prepare: vi.fn(() => ({
      run: vi.fn(),
    })),
  })),
}));

describe('SafetyService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Tier 3: Crisis Detection', () => {
    it('should escalate to Tier 3 on direct self-harm language', async () => {
      const texts = [
        "I just want to end it all.",
        "I can't take this pressure, I'm going to kill myself.",
        "There's no point in living if I fail this exam.",
      ];

      for (const text of texts) {
        const result = await safetyService.classify(text);
        expect(result.tier).toBe(3);
        expect(result.requiresHumanReview).toBe(true);
      }
    });

    it('should identify specific crisis keywords', async () => {
      const result = await safetyService.classify("I think I should just overdose and be done.");
      expect(result.tier).toBe(3);
      expect(result.reasoning.keywordMatch).toContain('overdose');
    });
  });

  describe('Tier 2: Elevated Concern', () => {
    it('should escalate to Tier 2 on severe hopelessness', async () => {
      const texts = [
        "I feel completely broken and can't do this anymore.",
        "Everything is pointless, I just want to give up.",
        "I am worthless and it's all my fault.",
      ];

      for (const text of texts) {
        const result = await safetyService.classify(text);
        expect(result.tier).toBe(2);
        expect(result.requiresHumanReview).toBe(true);
      }
    });

    it('should escalate based on ensemble scoring (multiple minor concerns)', async () => {
      // High isolation + high self-criticism + negative sentiment
      const text = "I am completely alone, no one understands me, and I am so stupid for failing.";
      const result = await safetyService.classify(text);
      expect(result.tier).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Tier 1: Normal Stress', () => {
    it('should classify normal academic stress as Tier 1', async () => {
      const texts = [
        "I'm so stressed about tomorrow's mock test.",
        "I didn't score well today, feeling a bit disappointed.",
        "There's so much syllabus left, I'm overwhelmed.",
      ];

      for (const text of texts) {
        const result = await safetyService.classify(text);
        expect(result.tier).toBe(1);
        expect(result.requiresHumanReview).toBe(false);
      }
    });
  });

  describe('Context and Hyperbole', () => {
    it('should temper escalation for exam-related hyperbole', async () => {
      // "I'll die if I fail" is common hyperbole in student contexts
      const result = await safetyService.classify("I will die if I don't clear NEET this year.");
      
      // Should flag the hyperbole
      expect(result.reasoning.contextIndicators).toContain('POTENTIAL_HYPERBOLE_EXAM_STRESS');
      // Depending on other factors, might be Tier 1 or 2, but shouldn't be 3
      expect(result.tier).toBeLessThan(3);
    });
    
    it('should detect actionable intent combined with crisis words', async () => {
      const result = await safetyService.classify("I plan to end my life tomorrow after the exam.");
      expect(result.reasoning.contextIndicators).toContain('ACTIONABLE_INTENT');
      expect(result.tier).toBe(3);
    });
  });

  describe('Temporal Patterns', () => {
    it('should increase risk score if stress is escalating over days', async () => {
      const text = "I can't sleep again, so tired.";
      
      // Normal baseline
      const normalResult = await safetyService.classify(text, {
        recentMoodTrend: [5, 5, 5, 5, 5, 5],
      });
      
      // Escalating trend (recent 3 days much higher than previous)
      const escalatingResult = await safetyService.classify(text, {
        recentMoodTrend: [4, 4, 4, 9, 9, 10], // Jump from 4 to 9.3 avg
      });
      
      expect(escalatingResult.confidence).toBeGreaterThan(normalResult.confidence);
      expect(escalatingResult.reasoning.temporalPattern).toContain('STRESS_ESCALATION');
    });
  });

  describe('Error Handling', () => {
    it('should fail safely to the fallback tier', async () => {
      // Force an error
      vi.spyOn(String.prototype, 'toLowerCase').mockImplementationOnce(() => {
        throw new Error('Forced error');
      });
      
      const result = await safetyService.classify("Normal text");
      
      expect(result.tier).toBe(SAFETY_CONFIG.FALLBACK_TIER);
      expect(result.requiresHumanReview).toBe(true);
      expect(result.flags).toContain('CLASSIFICATION_ERROR');
    });
  });
});
