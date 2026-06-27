// src/api/chat.ts
// Chat / Conversational Companion API routes

import { Router, Request, Response } from 'express';
import { authenticate } from '../middleware/auth';
import { chatService } from '../services/chatService';
import { validateChatMessage } from '../utils/validators';
import { Logger } from '../utils/logger';

const router = Router();
const logger = new Logger('ChatAPI');

/**
 * POST /api/chat
 * Send a message and get an AI companion response.
 *
 * Supports both new conversations (omit conversation_id)
 * and continuing existing ones (include conversation_id).
 */
router.post('/', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { message, conversation_id } = req.body;

    const validation = validateChatMessage(message);
    if (!validation.valid) {
      res.status(400).json({
        success: false,
        error: 'VALIDATION_ERROR',
        message: validation.errors.join('; '),
        timestamp: new Date().toISOString(),
      });
      return;
    }

    logger.info('Chat message received', { userId, conversationId: conversation_id });

    const result = await chatService.sendMessage(userId, message, conversation_id);

    res.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Chat error', error);
    res.status(500).json({
      success: false,
      error: 'CHAT_FAILED',
      message: 'Failed to process your message. Please try again.',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/chat/conversations
 * Get user's conversation history.
 */
router.get('/conversations', authenticate, (req: Request, res: Response) => {
  try {
    const conversations = chatService.getConversations(req.user!.id);

    res.json({
      success: true,
      data: conversations,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching conversations', error);
    res.status(500).json({
      success: false,
      error: 'FETCH_FAILED',
      message: 'Failed to fetch conversations.',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/chat/conversations/:id
 * Get a specific conversation.
 */
router.get('/conversations/:id', authenticate, (req: Request, res: Response) => {
  try {
    const conversation = chatService.getConversation(String(req.params.id), req.user!.id);

    if (!conversation) {
      res.status(404).json({
        success: false,
        error: 'NOT_FOUND',
        message: 'Conversation not found.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    res.json({
      success: true,
      data: conversation,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching conversation', error);
    res.status(500).json({
      success: false,
      error: 'FETCH_FAILED',
      message: 'Failed to fetch conversation.',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;
