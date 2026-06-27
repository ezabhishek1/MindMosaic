# Mental Wellness Tracker

A GenAI-powered mental health companion built specifically for exam-stressed students in India.

## PromptWars Submission
This project is a submission for the PromptWars competition. It addresses the critical issue of student burnout, anxiety, and depression during high-stakes exams (JEE, NEET, UPSC).

### Key Features
1. **Multi-dimensional Mood Tracking**: Log stress, motivation, energy, and sleep.
2. **AI-Analyzed Journaling**: Write freely and receive empathetic reflections and theme analysis.
3. **Conversational AI Companion**: Real-time support contextualized by your journal history.
4. **Safety-First Escalation**: A 4-layer risk detection engine that intercepts crisis situations and provides immediate helpline resources.
5. **Pattern Recognition**: Weekly insights detecting trends (e.g., "Comparison-driven stress").

## Quick Start (Zero Config)

The application is pre-configured with SQLite and a Mock LLM to allow judges to run the full flow immediately without needing API keys or Docker.

### 1. Install Dependencies
```bash
npm install
cd frontend && npm install
cd ..
```

### 2. Start the App
```bash
npm run dev
```

### 3. Access
* Frontend: `http://localhost:5173`
* Backend API: `http://localhost:3001/api`

*Note: You can register with any dummy email (e.g., judge@test.com) to access the dashboard.*

## Documentation
Please review the `docs/` folder for in-depth architecture and design decisions:
* [Problem Alignment](docs/PROBLEM_ALIGNMENT.md)
* [Architecture](docs/ARCHITECTURE.md)
* [Safety Protocol](docs/SAFETY_PROTOCOL.md)
* [Security](docs/SECURITY.md)
* [API Reference](docs/API.md)

## Testing
Run the automated test suite (including the 100% coverage Safety Service tests):
```bash
npm run test
```
