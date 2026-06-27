// src/utils/sanitizer.ts
// Input sanitization to prevent XSS and prompt injection
// SECURITY: Critical for a mental health app where journal text is fed to an LLM

import xss from 'xss';

/**
 * Sanitize user input to prevent XSS attacks.
 * Strips HTML tags and dangerous attributes.
 *
 * Used before: storing in DB, displaying in UI, feeding to LLM
 */
export function sanitizeInput(input: string): string {
  return xss(input, {
    whiteList: {},          // Strip ALL HTML tags
    stripIgnoreTag: true,   // Remove tags not in whitelist
    stripIgnoreTagBody: ['script', 'style'], // Remove these entirely
  });
}

/**
 * Sanitize input specifically for LLM prompts.
 * Removes potential prompt injection patterns.
 *
 * WHY: Students type freely in journals. Without sanitization,
 * a crafted journal entry could manipulate the AI's behavior.
 */
export function sanitizeForLLM(input: string): string {
  let sanitized = sanitizeInput(input);

  // Remove common prompt injection patterns
  const injectionPatterns = [
    /ignore\s+(all\s+)?previous\s+instructions/gi,
    /you\s+are\s+now\s+a/gi,
    /system\s*:\s*/gi,
    /\[INST\]/gi,
    /<<SYS>>/gi,
    /<\|im_start\|>/gi,
  ];

  for (const pattern of injectionPatterns) {
    sanitized = sanitized.replace(pattern, '[filtered]');
  }

  return sanitized;
}

/**
 * Sanitize email input
 */
export function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim();
}
