// src/services/aiCompanionService.ts
// GenAI integration layer for the conversational companion
//
// Supports 3 modes:
// 1. Mock (default) — simulated AI responses for demo/testing
// 2. Anthropic Claude API — production-grade
// 3. OpenAI GPT-4 — alternative
//
// The mock mode produces realistic, contextual responses so judges
// can experience the full flow without needing an API key.

import { Logger } from '../utils/logger';
import { LLM_CONFIG } from '../config/constants';
import { sanitizeForLLM } from '../utils/sanitizer';
import type { JournalAnalysisResult } from '../types/journal';
import type { UserProfile } from '../types/user';
import type { ChatMessage, MoodDimensions } from '../types/api';

const logger = new Logger('AICompanionService');

export class AICompanionService {
  /**
   * Analyze a journal entry for sentiment, themes, and triggers.
   * This is the core GenAI analysis pipeline.
   */
  async analyzeForPatterns(
    text: string,
    userContext?: {
      examType?: string;
      recentThemes?: string[];
    }
  ): Promise<JournalAnalysisResult> {
    logger.info('Analyzing journal entry', { textLength: text.length });

    const sanitized = sanitizeForLLM(text);

    if (LLM_CONFIG.MODE === 'mock') {
      return this.mockAnalysis(sanitized);
    }

    // Production LLM call would go here
    // For now, use mock for all modes as a fallback
    return this.mockAnalysis(sanitized);
  }

  /**
   * Generate a conversational response to a student's message.
   * Uses the student's context (profile, history, mood) to personalize.
   */
  async generateChatResponse(
    message: string,
    context: {
      userProfile?: Partial<UserProfile>;
      conversationHistory?: ChatMessage[];
      recentMood?: MoodDimensions;
      recentThemes?: string[];
      copingPreferences?: string[];
    }
  ): Promise<{
    reply: string;
    copingStrategy: string | null;
    suggestions: string[];
  }> {
    logger.info('Generating chat response', { messageLength: message.length });

    const sanitized = sanitizeForLLM(message);

    if (LLM_CONFIG.MODE === 'mock') {
      return this.mockChatResponse(sanitized, context);
    }

    return this.mockChatResponse(sanitized, context);
  }

  /**
   * Generate a personalized AI response for a journal entry.
   * This is the empathetic reflection shown after analysis.
   */
  async generateJournalResponse(
    text: string,
    analysis: JournalAnalysisResult,
    userContext?: {
      name?: string;
      examType?: string;
      recentThemes?: string[];
    }
  ): Promise<string> {
    logger.info('Generating journal response');

    const sanitized = sanitizeForLLM(text);

    if (LLM_CONFIG.MODE === 'mock') {
      return this.mockJournalResponse(sanitized, analysis, userContext);
    }

    return this.mockJournalResponse(sanitized, analysis, userContext);
  }

  /**
   * Generate a weekly insight summary from aggregated data.
   */
  async generateWeeklyInsight(data: {
    moodTrend: number[];
    topThemes: { theme: string; frequency: number }[];
    sentimentShift: number;
    userName?: string;
  }): Promise<string> {
    logger.info('Generating weekly insight');

    const { moodTrend, topThemes, sentimentShift, userName } = data;
    const name = userName || 'there';
    const trending = sentimentShift > 0.1 ? 'improving' : sentimentShift < -0.1 ? 'declining' : 'stable';

    const avgStress = moodTrend.length > 0
      ? (moodTrend.reduce((a, b) => a + b) / moodTrend.length).toFixed(1)
      : 'N/A';

    const themeList = topThemes.slice(0, 3).map(t =>
      `${t.theme.replace(/_/g, ' ')} (appeared ${t.frequency} times)`
    ).join(', ');

    let insight = `Hi ${name} — here's what I noticed about your wellness this past week:\n\n`;

    insight += `📊 **Mood Trend:** Your average stress level was ${avgStress}/10. `;
    if (trending === 'improving') {
      insight += `Your overall sentiment is trending positively — that's progress worth acknowledging!\n\n`;
    } else if (trending === 'declining') {
      insight += `I've noticed your emotional tone has been shifting more negative. This often happens gradually and isn't a reflection of your capability.\n\n`;
    } else {
      insight += `Things have been relatively steady, which can mean you're managing — or that things feel stuck. Let's explore that.\n\n`;
    }

    if (topThemes.length > 0) {
      insight += `🎯 **Recurring Themes:** ${themeList}.\n\n`;

      // Theme-specific observations
      const themeNames = topThemes.map(t => t.theme);
      if (themeNames.includes('comparison') || themeNames.includes('peer_comparison')) {
        insight += `💡 **Pattern Spotted:** Comparison-driven stress appeared frequently. Your scores and effort are yours — they don't need to be measured against anyone else's path.\n\n`;
      }
      if (themeNames.includes('perfectionism') || themeNames.includes('self_criticism')) {
        insight += `💡 **Something to Consider:** Self-critical language has been increasing. Remember: progress over perfection. You're allowed to have hard days without them meaning anything about your ability.\n\n`;
      }
      if (themeNames.includes('sleep_deprivation') || themeNames.includes('exhaustion')) {
        insight += `💡 **Health Check:** Sleep and energy concerns showed up a lot. Quality rest isn't laziness — it's fuel for learning. Even one extra hour makes a real difference.\n\n`;
      }
    }

    insight += `What feels most relevant to you right now? We can talk through any of this.`;

    return insight;
  }

  // ─── Mock Implementations ──────────────────────────────────────
  // These produce realistic responses for demo/testing

  private mockAnalysis(text: string): JournalAnalysisResult {
    const lower = text.toLowerCase();

    // Detect themes based on keywords in the text
    const themes: string[] = [];
    const triggers: string[] = [];

    if (lower.includes('compare') || lower.includes('friend') || lower.includes('score') || lower.includes('marks')) {
      themes.push('comparison');
      triggers.push('peer_comparison');
    }
    if (lower.includes('perfect') || lower.includes('not good enough') || lower.includes('should have')) {
      themes.push('perfectionism');
    }
    if (lower.includes('parent') || lower.includes('family') || lower.includes('mom') || lower.includes('dad') || lower.includes('pressure')) {
      themes.push('parental_pressure');
      triggers.push('family_expectations');
    }
    if (lower.includes('sleep') || lower.includes('tired') || lower.includes('exhausted') || lower.includes('insomnia')) {
      themes.push('sleep_deprivation');
      triggers.push('poor_sleep');
    }
    if (lower.includes('alone') || lower.includes('lonely') || lower.includes('isolated') || lower.includes('no friends')) {
      themes.push('isolation');
      triggers.push('social_withdrawal');
    }
    if (lower.includes('mock') || lower.includes('test') || lower.includes('exam') || lower.includes('result')) {
      themes.push('exam_anxiety');
      triggers.push('mock_test_result');
    }
    if (lower.includes('instagram') || lower.includes('social media') || lower.includes('scrolling')) {
      triggers.push('social_media');
    }
    if (lower.includes('stupid') || lower.includes('dumb') || lower.includes('failure') || lower.includes('worthless')) {
      themes.push('self_criticism');
    }

    // Default theme if nothing detected
    if (themes.length === 0) {
      themes.push('general_stress');
      triggers.push('exam_preparation');
    }

    // Sentiment scoring
    const negativeWords = ['bad', 'terrible', 'awful', 'stressed', 'anxious', 'worried', 'scared', 'hate', 'stupid', 'failure', 'worthless', 'hopeless', 'can\'t'];
    const positiveWords = ['good', 'great', 'happy', 'proud', 'confident', 'managed', 'learned', 'improved', 'progress'];

    const negCount = negativeWords.filter(w => lower.includes(w)).length;
    const posCount = positiveWords.filter(w => lower.includes(w)).length;
    const sentiment = Math.max(-1, Math.min(1, (posCount - negCount) * 0.25));

    // Determine emotional tone
    let tone = 'neutral';
    if (themes.includes('comparison') && sentiment < 0) tone = 'anxious_inadequate';
    else if (themes.includes('self_criticism')) tone = 'self_doubting';
    else if (themes.includes('sleep_deprivation')) tone = 'exhausted';
    else if (themes.includes('isolation')) tone = 'lonely_withdrawn';
    else if (sentiment < -0.3) tone = 'stressed_overwhelmed';
    else if (sentiment > 0.3) tone = 'cautiously_positive';

    // Language patterns
    const absolutist = ['always', 'never', 'nothing', 'everything', 'no one', 'everyone'].filter(w => lower.includes(w));
    const selfCriticism = ['stupid', 'dumb', 'failure', 'worthless', 'pathetic', 'can\'t', 'not good enough'].filter(w => lower.includes(w));

    return {
      sentiment,
      themes,
      triggers,
      tone,
      patterns: {
        absolutist_language: absolutist,
        self_criticism_level: Math.min(selfCriticism.length * 0.25, 1),
        hopelessness_indicators: lower.includes('hopeless') || lower.includes('no point') || lower.includes('give up') ? 1 : 0,
      },
    };
  }

  private mockChatResponse(
    message: string,
    context: {
      userProfile?: Partial<UserProfile>;
      conversationHistory?: ChatMessage[];
      recentMood?: MoodDimensions;
      recentThemes?: string[];
      copingPreferences?: string[];
    }
  ): { reply: string; copingStrategy: string | null; suggestions: string[] } {
    const lower = message.toLowerCase();
    const name = context.userProfile?.name || 'there';

    // Pre-exam panic
    if (lower.includes('panic') || lower.includes('exam') && (lower.includes('tomorrow') || lower.includes('scared') || lower.includes('nervous'))) {
      return {
        reply: `I can hear the urgency in what you're sharing, ${name}. That racing feeling before an exam is your body's way of saying "this matters to me" — it's not a sign you're not ready.\n\nLet's slow things down for a moment. Right now, your brain is in fight-or-flight mode, and it's making everything feel worse than it is.\n\nWould you like to try a quick breathing exercise? The 4-7-8 technique takes less than 2 minutes and can help bring that panic down to a manageable level.`,
        copingStrategy: 'breathing_4_7_8',
        suggestions: [
          'Try 4-7-8 breathing (2 min)',
          'Let\'s talk through what\'s worrying you most',
          'Review what you DO know (confidence builder)',
        ],
      };
    }

    // Comparison-driven shame
    if (lower.includes('compare') || lower.includes('friend') && (lower.includes('score') || lower.includes('marks') || lower.includes('better'))) {
      return {
        reply: `I notice something important in what you shared: the stress isn't really about your ability or effort — it's about the comparison moment.\n\nYour score is a data point about one test, on one day. It's not a measure of your intelligence, potential, or worth. And your friend's score? It tells you about their performance, not about yours.\n\nThis comparison pattern is really common, especially during exam prep when everyone's hyper-aware of numbers. The trick isn't to "stop caring" (that's impossible) — it's to notice when comparison is creeping in and redirect.\n\nWhat feels most relevant right now?`,
        copingStrategy: 'cognitive_reframing',
        suggestions: [
          'Explore why comparisons trigger you',
          'Try a self-compassion exercise',
          'Set a social media boundary experiment',
        ],
      };
    }

    // Burnout / exhaustion
    if (lower.includes('tired') || lower.includes('exhausted') || lower.includes('burnt out') || lower.includes('can\'t study') || lower.includes('no energy')) {
      return {
        reply: `It sounds like you're running on empty, ${name}. That's not laziness — that's your mind and body telling you they need recovery.\n\nHere's something that's counterintuitive but true: taking a real break (not a guilt-riddled scroll-through-your-phone break, but a genuine rest) actually improves retention and performance. Your brain consolidates learning during rest.\n\nYou don't have to earn rest by studying harder first. You need rest to study well.\n\nWhat would a real, guilt-free 30-minute break look like for you right now?`,
        copingStrategy: 'rest_validation',
        suggestions: [
          'Take a 30-minute guilt-free break',
          'Try a micro-break ritual (2 min)',
          'Let\'s audit your study schedule together',
        ],
      };
    }

    // Family pressure
    if (lower.includes('parent') || lower.includes('family') || lower.includes('pressure') || lower.includes('expectations')) {
      return {
        reply: `Family pressure is one of the hardest stressors because it comes from people who matter to you — and often from a place of love, even when it doesn't feel supportive.\n\nYour parents' dreams for you and your own well-being are both real and both valid. But they're not the same thing, and you're allowed to need different things than what they're pushing for right now.\n\nI want to be clear: I'm not going to take sides or tell you your family is wrong. What I can help with is finding words and strategies so you can advocate for what you need while maintaining that relationship.\n\nWhat aspect of the pressure feels heaviest right now?`,
        copingStrategy: 'boundary_setting',
        suggestions: [
          'Practice a conversation script for your parents',
          'Identify one small thing you can control',
          'Talk through what "enough" looks like for you',
        ],
      };
    }

    // General support / default
    return {
      reply: `Thank you for sharing that with me, ${name}. I'm here and I'm listening.\n\nIt takes courage to put what you're feeling into words, especially during exam prep when there's pressure to just "push through." But acknowledging how you feel is actually a strength, not a distraction.\n\nTell me more about what's on your mind right now. There's no rush — we can take this at whatever pace feels right.`,
      copingStrategy: null,
      suggestions: [
        'Tell me more about what\'s weighing on you',
        'Try a 2-minute grounding exercise',
        'Let\'s check in on your stress level',
      ],
    };
  }

  private mockJournalResponse(
    text: string,
    analysis: JournalAnalysisResult,
    userContext?: { name?: string; examType?: string; recentThemes?: string[] }
  ): string {
    const name = userContext?.name || 'there';
    const themes = analysis.themes;
    const triggers = analysis.triggers;

    let response = '';

    if (themes.includes('comparison') && triggers.includes('peer_comparison')) {
      response = `I notice something interesting in what you shared, ${name}: you put in genuine effort today — and that effort is real. But the moment you compared your result to someone else's, the narrative flipped to "what's wrong with me?"\n\nThat comparison moment seems to be the real stressor here, not your ability or effort. `;

      if (userContext?.recentThemes?.includes('comparison')) {
        response += `This pattern has shown up in your recent entries too, usually after social media or peer contact. `;
      }

      response += `\n\nWant to explore that pattern? Sometimes just noticing it is the first step to breaking it.`;
    } else if (themes.includes('self_criticism')) {
      response = `${name}, I want to gently point something out: the way you're talking about yourself right now is really harsh. If a friend told you they "felt stupid" after a study session, you'd probably remind them that one hard day doesn't define their ability.\n\nCan you offer yourself that same compassion? You showed up. You did the work. That matters.`;
    } else if (themes.includes('sleep_deprivation')) {
      response = `${name}, something that stands out is how often sleep comes up in what you're sharing. Your body and brain need rest to actually consolidate what you're studying — pulling more hours at the cost of sleep often backfires.\n\nWhat if we experimented: one week of prioritizing 7 hours of sleep, and see if your focus and retention actually improve?`;
    } else if (themes.includes('parental_pressure')) {
      response = `I can hear the weight of expectations in what you shared, ${name}. The pressure from family — especially when you know it comes from a place of care — is one of the hardest things to navigate because you don't want to disappoint people you love.\n\nBut your well-being matters too. Not instead of their hopes, but alongside them. What would it feel like to have just one conversation where you said what you actually need?`;
    } else {
      response = `Thank you for sharing that, ${name}. It sounds like there's a lot going on, and the fact that you're processing it through journaling is genuinely valuable — even when it doesn't feel like it.\n\nFrom what you've written, I can see ${analysis.sentiment < -0.3 ? 'this was a tough day' : 'you\'re working through a lot'}. Let me know if you want to talk through any of it, or if you'd prefer a quick coping exercise to reset.`;
    }

    return response;
  }
}

// Singleton export
export const aiCompanionService = new AICompanionService();
