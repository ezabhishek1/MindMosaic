# Security & Privacy

Data privacy is the cornerstone of the Mental Wellness Tracker. This document outlines how we protect student data and comply with best practices.

## 1. Data Encryption
* Passwords are hashed using `bcrypt` (12 rounds).
* User identity is managed via JWT (JSON Web Tokens) with short-lived expiration and strict scopes.
* (Production) Journal text and chat messages would be encrypted at rest using AES-256 before being stored in the database.

## 2. Input Sanitization & Prompt Injection Protection
Because the application feeds user input (journals, chats) directly to an LLM, it is highly susceptible to Prompt Injection attacks.
* We use `xss` to strip all HTML tags from user input.
* `src/utils/sanitizer.ts` actively filters known prompt injection patterns (e.g., "ignore all previous instructions") before sending data to the LLM.

## 3. Rate Limiting
To prevent abuse, brute force attacks, and excessive LLM API costs:
* `apiLimiter`: Max 100 requests per 15 minutes globally.
* `authLimiter`: Max 20 requests per 15 minutes for login/register endpoints.

## 4. Privacy by Design
* **Local-First Architecture**: The default development environment uses SQLite, keeping all data entirely local on the host machine.
* **Consent Options**: Users have fine-grained control over who sees their data (guardian notifications, institution dashboards) via `SettingsPage.tsx`.
* **No Email Verification**: In this demo version, students can use pseudonymous emails to register without exposing their real identity.

## 5. Safe LLM Usage
* The `AICompanionService` only receives the current message/journal and a strictly scoped context (recent themes, mood trend). It never has access to the user's password hash or full PII.
* In Mock Mode (`LLM_MODE=mock`), no data ever leaves the local machine.
