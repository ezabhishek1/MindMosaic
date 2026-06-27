// src/api/auth.ts
// Authentication routes — register, login, profile
// SECURITY: Password hashing with bcrypt, JWT tokens

import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { getDb } from '../config/database';
import { AUTH_CONFIG } from '../config/constants';
import { authenticate, generateToken } from '../middleware/auth';
import { authLimiter } from '../middleware/rateLimit';
import { validateCreateUser } from '../utils/validators';
import { sanitizeEmail } from '../utils/sanitizer';
import { Logger } from '../utils/logger';

const router = Router();
const logger = new Logger('AuthAPI');

/**
 * POST /api/auth/register
 * Create a new student account.
 */
router.post('/register', authLimiter, async (req: Request, res: Response) => {
  try {
    const validation = validateCreateUser(req.body);
    if (!validation.valid) {
      res.status(400).json({
        success: false,
        error: 'VALIDATION_ERROR',
        message: validation.errors.join('; '),
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const { email, password, name, age, exam_type, exam_date, language_preference } = req.body;
    const db = getDb();
    const sanitizedEmail = sanitizeEmail(email);

    // Check if email already exists
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(sanitizedEmail);
    if (existing) {
      res.status(409).json({
        success: false,
        error: 'EMAIL_EXISTS',
        message: 'An account with this email already exists.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, AUTH_CONFIG.BCRYPT_ROUNDS);
    const userId = uuidv4();

    db.prepare(`
      INSERT INTO users (id, email, password_hash, name, age, exam_type, exam_date, language_preference)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(userId, sanitizedEmail, passwordHash, name.trim(), age, exam_type, exam_date || null, language_preference || 'en');

    const token = generateToken(userId, sanitizedEmail);

    logger.info('User registered', { userId, email: sanitizedEmail });

    res.status(201).json({
      success: true,
      data: {
        user_id: userId,
        token,
        name: name.trim(),
        exam_type,
      },
      message: 'Account created successfully. Welcome!',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Registration error', error);
    res.status(500).json({
      success: false,
      error: 'REGISTRATION_FAILED',
      message: 'Failed to create account. Please try again.',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * POST /api/auth/login
 * Authenticate and receive a JWT token.
 */
router.post('/login', authLimiter, async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        error: 'MISSING_FIELDS',
        message: 'Email and password are required.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const db = getDb();
    const sanitizedEmail = sanitizeEmail(email);

    const user = db.prepare(
      'SELECT id, email, password_hash, name, exam_type FROM users WHERE email = ?'
    ).get(sanitizedEmail) as any;

    if (!user) {
      res.status(401).json({
        success: false,
        error: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      res.status(401).json({
        success: false,
        error: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const token = generateToken(user.id, user.email);

    logger.info('User logged in', { userId: user.id });

    res.json({
      success: true,
      data: {
        user_id: user.id,
        token,
        name: user.name,
        exam_type: user.exam_type,
      },
      message: 'Logged in successfully.',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Login error', error);
    res.status(500).json({
      success: false,
      error: 'LOGIN_FAILED',
      message: 'Login failed. Please try again.',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /api/auth/profile
 * Get current user's profile.
 */
router.get('/profile', authenticate, (req: Request, res: Response) => {
  try {
    const db = getDb();
    const user = db.prepare(`
      SELECT id, email, name, age, exam_type, exam_date, language_preference,
             guardian_notifications, institution_dashboard, safety_escalation_override,
             data_retention_days, created_at
      FROM users WHERE id = ?
    `).get(req.user!.id) as any;

    if (!user) {
      res.status(404).json({
        success: false,
        error: 'USER_NOT_FOUND',
        message: 'User not found.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    // Calculate days until exam
    let daysUntilExam: number | null = null;
    if (user.exam_date) {
      const examDate = new Date(user.exam_date);
      const today = new Date();
      daysUntilExam = Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    }

    res.json({
      success: true,
      data: {
        ...user,
        consent: {
          guardian_notifications: Boolean(user.guardian_notifications),
          institution_dashboard: Boolean(user.institution_dashboard),
          safety_escalation_override: Boolean(user.safety_escalation_override),
          data_retention_days: user.data_retention_days,
        },
        days_until_exam: daysUntilExam,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Profile fetch error', error);
    res.status(500).json({
      success: false,
      error: 'FETCH_FAILED',
      message: 'Failed to fetch profile.',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;
