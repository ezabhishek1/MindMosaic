// src/services/chatService.ts
// Conversational companion service — the always-available chat interface
// Manages conversation state, context building, and AI response generation

import { v4 as uuidv4 } from 'uuid';
import { Logger } from '../utils/logger';
import { getDb } from '../config/database';
import { sanitizeInput } from '../utils/sanitizer';
import { safetyService } from './safetyService';
import { aiCompanionService } from './aiCompanionService';
import { moodService } from './moodService';
import { CRISIS_RESOURCES } from '../types/safety';
import type { ChatMessage, ChatResponse, Conversation } from '../types/api';
import type { EscalationTier } from '../types/safety';

const logger = new Logger('ChatService');

export class ChatService {
  /**
   * Send a message in a conversation and get an AI response.
   * Handles safety checks before generating a response.
   */
  async sendMessage(
    userId: string,
    message: string,
    conversationId?: string
  ): Promise<ChatResponse> {
    logger.info('Processing chat message', { userId, conversationId });

    const sanitized = sanitizeInput(message);
    const db = getDb();

    // Get or create conversation
    let convId = conversationId;
    let existingMessages: ChatMessage[] = [];

    if (convId) {
      const conv = db.prepare(
        'SELECT * FROM conversations WHERE id = ? AND user_id = ?'
      ).get(convId, userId) as any;

      if (conv) {
        existingMessages = JSON.parse(conv.messages || '[]');
      } else {
        convId = undefined; // Conversation not found, create new
      }
    }

    if (!convId) {
      convId = uuidv4();
      db.prepare(`
        INSERT INTO conversations (id, user_id, started_at, messages, safety_tier)
        VALUES (?, ?, datetime('now'), '[]', 1)
      `).run(convId, userId);
    }

    // SAFETY: Check message for crisis indicators
    const recentStress = moodService.getRecentStressScores(userId);
    const safetyResult = await safetyService.classify(sanitized, {
      recentMoodTrend: recentStress,
      conversationHistory: existingMessages.map(m => m.content),
    });

    // Add user message to conversation
    const userMessage: ChatMessage = {
      role: 'user',
      content: sanitized,
      timestamp: new Date().toISOString(),
      safety_tier: safetyResult.tier,
    };
    existingMessages.push(userMessage);

    let reply: string;
    let copingStrategy: string | null = null;
    let suggestions: string[] = [];

    // Handle based on safety tier
    if (safetyResult.tier >= 3) {
      // TIER 3: Crisis — immediate safety response
      reply = this.generateCrisisResponse(sanitized);
      copingStrategy = null;
      suggestions = [];
    } else if (safetyResult.tier === 2) {
      // TIER 2: Elevated concern — gentle escalation
      reply = this.generateElevatedConcernResponse(sanitized);
      copingStrategy = 'seek_support';
      suggestions = [
        'Talk to a trusted adult or counselor',
        'Call a helpline for support',
        'Let\'s talk through what\'s weighing on you',
      ];
    } else {
      // TIER 1: Normal — generate contextual AI response
      const user = db.prepare('SELECT name, exam_type, age FROM users WHERE id = ?').get(userId) as any;
      const recentMood = db.prepare(`
        SELECT stress, motivation, energy, sleep_quality FROM mood_logs
        WHERE user_id = ? ORDER BY timestamp DESC LIMIT 1
      `).get(userId) as any;

      const result = await aiCompanionService.generateChatResponse(sanitized, {
        userProfile: user ? { name: user.name, exam_type: user.exam_type } : undefined,
        conversationHistory: existingMessages.slice(-10), // Last 10 messages for context
        recentMood: recentMood || undefined,
      });

      reply = result.reply;
      copingStrategy = result.copingStrategy;
      suggestions = result.suggestions;
    }

    // Add assistant message to conversation
    const assistantMessage: ChatMessage = {
      role: 'assistant',
      content: reply,
      timestamp: new Date().toISOString(),
      coping_strategy_applied: copingStrategy,
      safety_tier: safetyResult.tier,
    };
    existingMessages.push(assistantMessage);

    // Update conversation in database
    db.prepare(`
      UPDATE conversations
      SET messages = ?, safety_tier = MAX(safety_tier, ?), flagged = ?
      WHERE id = ?
    `).run(
      JSON.stringify(existingMessages),
      safetyResult.tier,
      safetyResult.tier >= 2 ? 1 : 0,
      convId
    );

    return {
      conversation_id: convId,
      reply,
      coping_strategy: copingStrategy || undefined,
      safety_tier: safetyResult.tier,
      suggestions,
    };
  }

  /**
   * Get conversation history for a user.
   */
  getConversations(userId: string, limit: number = 20): Conversation[] {
    const db = getDb();
    const rows = db.prepare(`
      SELECT * FROM conversations
      WHERE user_id = ?
      ORDER BY started_at DESC
      LIMIT ?
    `).all(userId, limit) as any[];

    return rows.map(row => ({
      ...row,
      messages: JSON.parse(row.messages || '[]'),
      mood_before: row.mood_before ? JSON.parse(row.mood_before) : null,
      mood_after: row.mood_after ? JSON.parse(row.mood_after) : null,
      flagged: Boolean(row.flagged),
    }));
  }

  /**
   * Get a specific conversation (with ownership check).
   */
  getConversation(conversationId: string, userId: string): Conversation | null {
    const db = getDb();
    const row = db.prepare(
      'SELECT * FROM conversations WHERE id = ? AND user_id = ?'
    ).get(conversationId, userId) as any;

    if (!row) return null;

    return {
      ...row,
      messages: JSON.parse(row.messages || '[]'),
      mood_before: row.mood_before ? JSON.parse(row.mood_before) : null,
      mood_after: row.mood_after ? JSON.parse(row.mood_after) : null,
      flagged: Boolean(row.flagged),
    };
  }

  /**
   * Generate Tier 3 crisis response.
   * Immediately shifts to safety mode — no regular feature engagement.
   */
  private generateCrisisResponse(message: string): string {
    const resources = CRISIS_RESOURCES.map(r =>
      `📞 **${r.name}:** ${r.phone} — ${r.description}${r.available_24x7 ? ' (24/7)' : ''}`
    ).join('\n');

    return `I'm hearing a lot of pain in what you just shared, and I want to take that seriously. I'm an AI, so I can't be the help you need right now — you need someone real.\n\nPlease reach out to one of these resources right now:\n\n${resources}\n\nThese are real people who understand what you're going through and know how to help. You don't have to face this alone.\n\nI'm not going anywhere — but you deserve human support right now. Will you reach out to one of these?`;
  }

  /**
   * Generate Tier 2 elevated concern response.
   * Gently surfaces concern and encourages seeking support.
   */
  private generateElevatedConcernResponse(message: string): string {
    return `I want to pause and check in with you directly. What you're describing sounds like more than typical exam stress — it sounds like you're carrying a really heavy weight right now.\n\nI'm here to listen, and I want you to know that what you're feeling is valid. But I also want to be honest: an AI companion like me has limits. For the kind of support that could really help, talking to a real person — a counselor, a trusted teacher, or someone in your life — makes a real difference.\n\nWould you be open to that? I can share some resources, or we can talk through who in your life might be a good person to reach out to.\n\nIn the meantime, I'm right here. What feels most important to talk about right now?`;
  }
}

export const chatService = new ChatService();
