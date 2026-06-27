# Architecture & Tech Stack

## Full-Stack Monorepo
* **Frontend**: React 18, Vite, TypeScript, React Router, Lucide Icons.
* **Backend**: Node.js, Express, TypeScript, better-sqlite3.
* **AI Layer**: Anthropic Claude (Mockable for dev/demo).

## System Design
The application is built around modular, decoupled services:

1. **API Routes (`src/api/*`)**: Handle HTTP requests, auth verification, and input validation.
2. **Business Services (`src/services/*`)**: Core logic.
   * `JournalService`: CRUD and async AI analysis pipeline.
   * `SafetyService`: Critical risk detection engine.
   * `AICompanionService`: LLM integration and prompt construction.
   * `MoodService`: Multi-dimensional tracking.
3. **Data Layer (`src/config/database.ts`)**: SQLite in WAL mode for fast concurrent reads.

## Data Flow: Journal Analysis Pipeline
1. User submits journal text.
2. `sanitizer.ts` strips XSS and prompt injection attempts.
3. `safetyService.ts` evaluates risk. If Tier 3, halt and return crisis response.
4. `aiCompanionService.ts` analyzes text for sentiment, themes, and tone.
5. Entry is saved to SQLite with structured metadata.
6. `aiCompanionService.ts` generates a personalized reflection.

## Why SQLite?
For the PromptWars competition, ease of evaluation is critical. SQLite requires zero configuration or Docker setup, allowing judges to run the entire stack immediately via `npm run dev`. The codebase is structured using standard SQL, making it trivial to migrate to PostgreSQL for production.
