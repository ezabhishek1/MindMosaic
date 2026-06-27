# Problem Alignment

This document maps how the **Mental Wellness Tracker** directly addresses the core challenges and requirements of the PromptWars competition.

## 1. The Core Problem
High-stakes exam students in India (JEE, NEET, UPSC) face unprecedented levels of stress, burnout, and family pressure. Existing mental health apps are often too clinical, ignore cultural nuances (like parental expectations and peer comparison), or lack the privacy students demand.

## 2. Feature Mapping

| Competition Requirement | Our Implementation | Where to find it |
|-------------------------|--------------------|-------------------|
| **Daily Check-ins** | Multi-dimensional mood logger (stress, motivation, energy, sleep) | `DashboardPage.tsx`, `MoodSelector.tsx` |
| **Journaling** | Free-text editor with automatic AI analysis of sentiment and themes | `JournalPage.tsx`, `journalService.ts` |
| **AI Insights** | Weekly trend analysis detecting patterns like 'Sunday dips' or 'comparison stress' | `InsightsPage.tsx`, `journalService.generateWeeklyInsights` |
| **Safety First** | 4-layer risk detection engine that escalates severe distress without false positives on hyperbole | `safetyService.ts` |
| **Coping Strategies** | AI companion provides contextual strategies (e.g., 4-7-8 breathing for pre-exam panic) | `aiCompanionService.ts`, `ChatPage.tsx` |
| **Data Privacy** | Local-first design (SQLite), encryption layer, and strict user-scoped API access | `auth.ts`, `database.ts`, `sanitizer.ts` |

## 3. The "Why" Behind Key Decisions
* **No streaks**: Streaks cause anxiety when broken. We focus on qualitative engagement.
* **Over-flagging Safety**: Our `SafetyService` is designed to be conservative. A false positive is an annoyance; a false negative is dangerous.
* **Context-Aware AI**: The AI understands Indian exam culture, distinguishing "I'll die if I fail" (hyperbole) from genuine crisis.

## 4. Competitive Edge
Our product doesn't just store data; it **connects the dots**. If a student logs poor sleep on Thursdays and high stress on Fridays (mock test days), the system identifies the pattern and proactively suggests a routine change.
