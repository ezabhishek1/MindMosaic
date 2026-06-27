// src/types/safety.ts
// TypeScript interfaces for the Safety & Escalation system
// CRITICAL: This is the most important type file — safety is non-negotiable

export type EscalationTier = 1 | 2 | 3;

export interface SafetyClassificationResult {
  tier: EscalationTier;
  confidence: number;              // 0–1 confidence in the classification
  flags: string[];                 // e.g., ['FAMILY_CONFLICT', 'SLEEP_ISSUE', 'COMPARISON_DRIVEN']
  requiresHumanReview: boolean;    // true for Tier 2+ or uncertain cases
  reasoning: SafetyReasoning;
}

export interface SafetyReasoning {
  keywordMatch?: string[];
  sentimentScore?: number;
  contextIndicators?: string[];
  temporalPattern?: string[];
  error?: string;
}

export interface EscalationEvent {
  id: string;
  user_id: string;
  tier: EscalationTier;
  trigger_content: string;         // Truncated for privacy (max 500 chars)
  detected_at: string;
  confidence_score: number;
  flags: string[];
  action_taken: string;
  student_response: string | null;
  status: EscalationStatus;
  notes: string;
}

export type EscalationStatus =
  | 'pending_review'
  | 'reviewed'
  | 'handled'
  | 'false_positive'
  | 'escalated_to_human';

export interface CrisisResource {
  name: string;
  phone: string;
  description: string;
  available_24x7: boolean;
}

// Pre-defined crisis resources for India
export const CRISIS_RESOURCES: CrisisResource[] = [
  {
    name: 'AASRA',
    phone: '9820466726',
    description: '24/7 suicide prevention helpline (India-wide)',
    available_24x7: true,
  },
  {
    name: 'iCall',
    phone: '9152987821',
    description: 'Emotional support and counseling',
    available_24x7: false,
  },
  {
    name: 'Vandrevala Foundation',
    phone: '1860-2662-345',
    description: 'Mental health counseling (multilingual)',
    available_24x7: true,
  },
  {
    name: 'NIMHANS',
    phone: '080-46110007',
    description: 'National Institute of Mental Health',
    available_24x7: false,
  },
];
