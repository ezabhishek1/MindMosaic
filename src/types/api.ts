// src/types/api.ts
// TypeScript interfaces for API request/response shapes

import { EscalationTier } from './safety';

// ─── Standard API Response Wrapper ───────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pages: number;
    total: number;
    limit: number;
  };
}

// ─── Mood Log ────────────────────────────────────────────────

export interface MoodDimensions {
  stress: number;       // 1–10
  motivation: number;   // 1–10
  energy: number;       // 1–10
  sleep_quality: number; // 1–10
}

export interface MoodLog {
  id: string;
  user_id: string;
  timestamp: string;
  mood_dimensions: MoodDimensions;
  context: string | null;     // e.g., 'after_mock_test', 'morning_check_in'
  note: string | null;        // brief optional note
}

export interface CreateMoodInput {
  mood_dimensions: MoodDimensions;
  context?: string;
  note?: string;
}

// ─── Chat / Conversation ─────────────────────────────────────

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  coping_strategy_applied?: string | null;
  safety_tier?: EscalationTier;
}

export interface Conversation {
  id: string;
  user_id: string;
  started_at: string;
  ended_at: string | null;
  messages: ChatMessage[];
  mood_before: MoodDimensions | null;
  mood_after: MoodDimensions | null;
  safety_tier: EscalationTier;
  flagged: boolean;
}

export interface SendChatInput {
  message: string;
  conversation_id?: string;   // omit to start new conversation
}

export interface ChatResponse {
  conversation_id: string;
  reply: string;
  coping_strategy?: string;
  safety_tier: EscalationTier;
  suggestions?: string[];
}

// ─── Express Request Extension ───────────────────────────────

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
      };
    }
  }
}
