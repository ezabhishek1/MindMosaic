// src/types/journal.ts
// TypeScript interfaces for Journal entries and AI analysis

export interface JournalEntry {
  id: string;
  user_id: string;
  text: string;
  timestamp: string;
  status: JournalStatus;
  parsed_metadata: ParsedMetadata | null;
  ai_response: string | null;
  safety_tier: number;
}

export type JournalStatus =
  | 'pending_analysis'
  | 'analyzing'
  | 'analyzed'
  | 'analysis_failed'
  | 'escalation_required';

export interface ParsedMetadata {
  sentiment_score: number;         // -1 (very negative) to 1 (very positive)
  detected_themes: string[];       // e.g., ['comparison', 'perfectionism', 'parental_pressure']
  stress_triggers: string[];       // e.g., ['peer_comparison', 'mock_test_result']
  emotional_tone: string;          // e.g., 'anxious_inadequate'
  language_patterns: LanguagePatterns;
  safety_flags: string[];
}

export interface LanguagePatterns {
  absolutist_language: string[];   // e.g., ['always', 'never']
  self_criticism_level: number;    // 0–1 scale
  hopelessness_indicators: number; // count of hopelessness phrases
}

export interface CreateJournalInput {
  text: string;
}

export interface JournalAnalysisResult {
  sentiment: number;
  themes: string[];
  triggers: string[];
  tone: string;
  patterns: LanguagePatterns;
}

export interface WeeklyInsight {
  mood_trend: number[];
  themes: { theme: string; frequency: number }[];
  language_shift: {
    previous_week_sentiment: number;
    current_week_sentiment: number;
    trending: 'improving' | 'stable' | 'declining';
  };
  recommendations: string[];
  highlight: string;            // Main AI-generated insight paragraph
}
