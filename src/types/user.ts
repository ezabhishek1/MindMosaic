// src/types/user.ts
// TypeScript interfaces for User-related data

export interface User {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  age: number;
  exam_type: ExamType;
  exam_date: string | null;
  language_preference: LanguagePreference;
  created_at: string;
  updated_at: string;
  consent: ConsentSettings;
}

export type ExamType = 'NEET' | 'JEE' | 'CUET' | 'CAT' | 'GATE' | 'UPSC' | 'BOARDS' | 'OTHER';

export type LanguagePreference = 'en' | 'hi';

export interface ConsentSettings {
  guardian_notifications: boolean;
  institution_dashboard: boolean;
  safety_escalation_override: boolean;
  data_retention_days: number;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  age: number;
  exam_type: ExamType;
  exam_date: string | null;
  language_preference: LanguagePreference;
  consent: ConsentSettings;
  days_until_exam: number | null;
}

export interface CreateUserInput {
  email: string;
  password: string;
  name: string;
  age: number;
  exam_type: ExamType;
  exam_date?: string;
  language_preference?: LanguagePreference;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthTokenPayload {
  userId: string;
  email: string;
}
