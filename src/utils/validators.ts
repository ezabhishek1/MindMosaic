// src/utils/validators.ts
// Input validation for all user-facing inputs
// Returns structured validation results — never silently drops data

import { JOURNAL_CONFIG, MOOD_CONFIG } from '../config/constants';
import type { CreateUserInput } from '../types/user';
import type { MoodDimensions } from '../types/api';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Validate journal entry text.
 * Enforces min/max length, non-empty content.
 */
export function validateJournalEntry(text: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof text !== 'string') {
    return { valid: false, errors: ['Journal text must be a string'] };
  }

  const trimmed = text.trim();

  if (trimmed.length < JOURNAL_CONFIG.MIN_LENGTH) {
    errors.push(`Journal text must be at least ${JOURNAL_CONFIG.MIN_LENGTH} characters`);
  }

  if (trimmed.length > JOURNAL_CONFIG.MAX_LENGTH) {
    errors.push(`Journal text must be at most ${JOURNAL_CONFIG.MAX_LENGTH} characters`);
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Validate mood dimension scores.
 * Each dimension must be an integer between 1 and 10.
 */
export function validateMoodDimensions(dimensions: unknown): ValidationResult {
  const errors: string[] = [];

  if (!dimensions || typeof dimensions !== 'object') {
    return { valid: false, errors: ['Mood dimensions must be an object'] };
  }

  const dims = dimensions as Record<string, unknown>;

  for (const key of MOOD_CONFIG.DIMENSIONS) {
    const value = dims[key];

    if (value === undefined || value === null) {
      errors.push(`Missing mood dimension: ${key}`);
      continue;
    }

    if (typeof value !== 'number' || !Number.isInteger(value)) {
      errors.push(`${key} must be an integer`);
      continue;
    }

    if (value < MOOD_CONFIG.MIN_SCORE || value > MOOD_CONFIG.MAX_SCORE) {
      errors.push(`${key} must be between ${MOOD_CONFIG.MIN_SCORE} and ${MOOD_CONFIG.MAX_SCORE}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Validate user registration input.
 */
export function validateCreateUser(input: unknown): ValidationResult {
  const errors: string[] = [];

  if (!input || typeof input !== 'object') {
    return { valid: false, errors: ['Request body must be an object'] };
  }

  const data = input as Record<string, unknown>;

  // Email
  if (!data.email || typeof data.email !== 'string') {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('Invalid email format');
  }

  // Password
  if (!data.password || typeof data.password !== 'string') {
    errors.push('Password is required');
  } else if ((data.password as string).length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  // Name
  if (!data.name || typeof data.name !== 'string') {
    errors.push('Name is required');
  } else if ((data.name as string).trim().length < 1) {
    errors.push('Name cannot be empty');
  }

  // Age
  if (data.age === undefined || typeof data.age !== 'number') {
    errors.push('Age is required and must be a number');
  } else if (data.age < 13 || data.age > 60) {
    errors.push('Age must be between 13 and 60');
  }

  // Exam type
  const validExamTypes = ['NEET', 'JEE', 'CUET', 'CAT', 'GATE', 'UPSC', 'BOARDS', 'OTHER'];
  if (!data.exam_type || typeof data.exam_type !== 'string') {
    errors.push('Exam type is required');
  } else if (!validExamTypes.includes(data.exam_type)) {
    errors.push(`Exam type must be one of: ${validExamTypes.join(', ')}`);
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Validate chat message input.
 */
export function validateChatMessage(message: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof message !== 'string') {
    return { valid: false, errors: ['Message must be a string'] };
  }

  if (message.trim().length === 0) {
    errors.push('Message cannot be empty');
  }

  if (message.length > 2000) {
    errors.push('Message must be at most 2000 characters');
  }

  return { valid: errors.length === 0, errors };
}
