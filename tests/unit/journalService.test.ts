// tests/unit/journalService.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { journalService } from '../../src/services/journalService';
import * as db from '../../src/config/database';
import { aiCompanionService } from '../../src/services/aiCompanionService';
import { safetyService } from '../../src/services/safetyService';

vi.mock('../../src/config/database', () => ({
  getDb: vi.fn(() => ({
    prepare: vi.fn(() => ({
      run: vi.fn(() => ({ lastInsertRowid: 'mock-id' })),
      get: vi.fn(() => ({ count: 0 })),
      all: vi.fn(() => []),
    })),
  })),
}));

vi.mock('../../src/services/aiCompanionService', () => ({
  aiCompanionService: {
    analyzeForPatterns: vi.fn().mockResolvedValue({
      tone: 'anxious',
      sentiment: -0.5,
      themes: ['exam_stress'],
      triggers: ['parents'],
      patterns: {}
    }),
    generateJournalResponse: vi.fn().mockResolvedValue('I hear you.'),
  },
}));

vi.mock('../../src/services/safetyService', () => ({
  safetyService: {
    classify: vi.fn().mockResolvedValue({
      tier: 1,
      confidence: 0,
      flags: [],
      requiresHumanReview: false,
      reasoning: {},
    }),
  },
}));

describe('JournalService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('createEntry', () => {
    it('should create an entry and trigger AI analysis for safe text', async () => {
      const result = await journalService.createEntry('user-1', 'I am stressed about exams.');
      
      expect(safetyService.classify).toHaveBeenCalled();
      expect(aiCompanionService.analyzeForPatterns).toHaveBeenCalled();
      expect(result.status).toBe('analyzed');
      expect(result.analysis?.detected_themes).toContain('exam_stress');
    });

    it('should halt AI analysis if safety tier is 3', async () => {
      vi.mocked(safetyService.classify).mockResolvedValueOnce({
        tier: 3,
        confidence: 0.9,
        flags: [],
        requiresHumanReview: true,
        reasoning: {},
      });

      const result = await journalService.createEntry('user-1', 'I want to end it all.');
      
      expect(safetyService.classify).toHaveBeenCalled();
      expect(aiCompanionService.analyzeForPatterns).not.toHaveBeenCalled();
      expect(result.status).toBe('escalation_required');
    });
  });
});
