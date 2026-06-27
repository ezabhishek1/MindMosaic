# PromptWars Submission Strategy
## Mental Wellness Tracker: Aligning with Evaluation Criteria

---

## Executive Summary

This document maps the Mental Wellness Tracker solution against the **6 PromptWars Code Assessment Parameters**, with strategies to maximize scoring in each dimension. It also includes a phased implementation roadmap for the competition timeline.

---

## Evaluation Criteria Alignment

### 1. **Problem Statement Alignment** (HIGH IMPACT 🟢)

**Challenge Statement (Paraphrased):**
> Build a Generative AI-powered solution that helps students monitor and improve mental well-being during high-stakes board exams and competitive entrance tests by analyzing open-ended journaling, surfacing hidden stress triggers, and providing hyper-personalized, contextual wellness support.

**Our Solution Maps Directly:**

| Challenge Requirement | Our Solution | Where in PRD/Code |
|---|---|---|
| Monitor mental well-being | Mood logging + sentiment analysis pipeline | Sec 6.1 (F1), Sec 15.2 (data model) |
| Analyze open-ended journaling | GenAI-powered text analysis + NLP | Sec 6.3 (F3), Sec 15.3 (LLM integration) |
| Uncover hidden stress triggers | Pattern detection + theme extraction | Sec 7.2 (Personalization Inputs), Sec 6.4 (Example 3) |
| Provide hyper-personalized support | Conversational AI with context-awareness | Sec 7.1–7.4 (Companion Design) |
| Contextual coping strategies | Adaptive strategy selection logic | Sec 7.4, Sec 20 (Strategy Library) |
| Always-available companion | 24/7 chat interface | Sec 5 (Journey B), Sec 15.1 (Architecture) |

**Scoring Strategy:**
- ✅ Code directly implements all challenge requirements
- ✅ PRD explains *why* each feature addresses the problem
- ✅ Include a "Problem Statement Alignment" section in your README showing 1:1 mapping
- ✅ Demo should *visibly* show: journaling → AI analysis → personalized response (full loop)

---

### 2. **Code Quality** (HIGH IMPACT 🟢)

**Definition:** Clean, readable, well-structured code

**Implementation Standards:**

#### 2.1 Clean Architecture
- **Modular Structure:** Separate concerns (API routes, LLM logic, data models, safety layer)
- **Naming Conventions:** Clear variable/function names that explain intent
- **Single Responsibility:** Each function/class does one thing well
- **DRY Principle:** Reuse logic, avoid duplication

**Example Structure:**
```
/src
  /api              # Express routes
  /services         # Business logic
    - journalService.ts      # Journal CRUD + NLP pipeline
    - aiCompanionService.ts  # LLM chat + context mgmt
    - patternService.ts      # Pattern detection logic
    - safetyService.ts       # Risk classification
  /models           # Database schemas
  /utils            # Helpers, formatting, validation
  /config           # Environment, constants
  /middleware       # Auth, logging, error handling
  /tests            # Unit & integration tests
```

#### 2.2 Code Style
- Use **consistent formatting** (Prettier, ESLint for JS/TS)
- Write **self-documenting code** — obvious what each piece does
- Add **strategic comments** for non-obvious logic (especially safety logic)
- Keep functions **small & focused** (rule of thumb: <50 lines)

#### 2.3 Error Handling
- Never silent failures (especially in safety/escalation layer)
- Return meaningful error messages (not cryptic codes)
- Log errors at appropriate severity levels

#### 2.4 Documentation
- **README:** Overview, setup, how to run
- **API Documentation:** Clear endpoint descriptions (if building backend)
- **Function Documentation:** JSDoc or equivalent for public APIs
- **Architecture Diagram:** High-level overview (can be ASCII or image)

**Scoring Strategy:**
- ✅ Code is immediately readable to a reviewer (not obfuscated)
- ✅ Modular design makes it easy to understand the flow
- ✅ Strong separation between "feature logic" and "safety logic" (shows thoughtfulness)
- ✅ Comments explain *why*, not *what* (code shows what, comments explain design decisions)

---

### 3. **Security** (MEDIUM IMPACT 🟡)

**Definition:** Safe practices, avoids common vulnerabilities

**Critical Areas for This Project:**

#### 3.1 Data Protection
- **Encryption at Rest:** Student journal entries encrypted in DB (use crypto libraries, not plaintext)
- **Encryption in Transit:** All API calls over HTTPS/TLS
- **Input Validation:** Sanitize and validate all user inputs (especially journal text, which is later fed to LLM)
- **Secrets Management:** Never hardcode API keys; use environment variables (.env files, never committed)

```typescript
// GOOD: Use environment variables
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

// BAD: Hardcoded (even if deleted later, it's in git history)
const ANTHROPIC_API_KEY = "sk-ant-...";
```

#### 3.2 API Security
- **Authentication:** Verify user identity before accessing their data (JWT, OAuth)
- **Authorization:** User can only access their own data (check user_id in every request)
- **Rate Limiting:** Prevent abuse (e.g., max 10 escalation checks per user per hour)
- **CORS:** Restrict API access to your frontend domain

```typescript
// GOOD: Verify user owns the data
app.get('/api/journal/:entryId', authenticate, (req, res) => {
  const entry = await Journal.findById(req.params.entryId);
  if (entry.user_id !== req.user.id) {
    return res.status(403).send('Unauthorized');
  }
  res.json(entry);
});

// BAD: No ownership check (user can access anyone's journal)
app.get('/api/journal/:entryId', authenticate, (req, res) => {
  const entry = await Journal.findById(req.params.entryId);
  res.json(entry); // Oops, privacy breach
});
```

#### 3.3 Safety in LLM Integration
- **Prompt Injection Prevention:** Don't directly concatenate user input into prompts without sanitization
- **Output Filtering:** Screen LLM responses for harmful content before sending to user
- **Content Policy Adherence:** Ensure AI responses don't violate your safety guidelines

```typescript
// GOOD: Sanitized and explicitly structured prompt
const prompt = `
You are a wellness companion. Respond with empathy.

Student's journal entry (user-provided):
"${sanitizeInput(journalText)}"

Instructions:
1. Validate this entry does not contain crisis indicators
2. If safe, provide supportive response
3. If unsafe, return ESCALATE_TO_HUMAN

Response:
`;

// BAD: Direct concatenation (prompt injection risk)
const prompt = `Student said: ${journalText}. Respond:`;
```

#### 3.4 Compliance
- **Data Residency:** Student data stays in India (DB hosted in India, not US)
- **DPDP Act Compliance:** Justify data collection, retention, and sharing
- **Consent Logging:** Log when and why data is shared (especially for safety escalations)

**Scoring Strategy:**
- ✅ Code uses encryption for sensitive data (journal entries)
- ✅ Strong input validation (especially before feeding to LLM)
- ✅ Clear separation of user data (user can't see others' journals)
- ✅ API keys in .env, not in code
- ✅ Safety logic is explicitly handled, not an afterthought
- ✅ Comments explaining security decisions (e.g., why sanitization is critical here)

---

### 4. **Efficiency** (MEDIUM IMPACT 🟡)

**Definition:** Optimal use of time & memory

#### 4.1 Time Efficiency (Latency)
- **LLM Response Caching:** If same journal entry analyzed twice, reuse results (use Redis)
- **Batch Operations:** If analyzing multiple entries, batch API calls
- **Async Processing:** Long operations (LLM analysis) shouldn't block user (use job queue like Bull or Celery)
- **Query Optimization:** Don't fetch all journals when you only need recent 10

```typescript
// GOOD: Async processing with job queue
app.post('/api/journal', authenticate, async (req, res) => {
  const entry = await Journal.create({
    user_id: req.user.id,
    text: req.body.text,
    status: 'pending_analysis' // Mark for async processing
  });
  
  // Queue the AI analysis to happen in background
  await analysisQueue.add({ entryId: entry.id });
  
  // Return immediately to user
  res.json({ entry_id: entry.id, status: 'analyzing' });
  
  // Later, when analysis completes:
  // Update entry with AI-generated metadata, notify user
});

// BAD: Blocking (user waits 5+ seconds for LLM response)
app.post('/api/journal', authenticate, async (req, res) => {
  const entry = await Journal.create({ user_id: req.user.id, text: req.body.text });
  const aiAnalysis = await callLLM(entry.text); // Blocks here
  res.json(aiAnalysis); // User waited 5+ seconds
});
```

#### 4.2 Memory Efficiency
- **Pagination:** Don't load all 1000 journal entries into memory; fetch in batches of 20
- **Stream Large Files:** If exporting data, stream instead of loading entirely
- **Cleanup:** Remove old cache entries, close unused DB connections

```typescript
// GOOD: Pagination
async function getJournalHistory(userId, page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  const entries = await Journal.find({ user_id: userId })
    .skip(skip)
    .limit(limit)
    .lean(); // .lean() returns plain objects, not full Mongoose docs (smaller memory)
  return entries;
}

// BAD: Loads all entries into memory
async function getJournalHistory(userId) {
  const allEntries = await Journal.find({ user_id: userId }); // 1000s of objects
  return allEntries;
}
```

#### 4.3 LLM Token Efficiency
- **Context Window Management:** Don't send entire conversation history if it's not needed; summarize old messages
- **Prompt Optimization:** Use concise prompts; every word costs tokens
- **Caching:** For recurring analysis (e.g., "analyze sentiment"), cache results

```typescript
// GOOD: Concise, efficient prompt
const prompt = `Analyze student's emotional state. Output: sentiment (-1 to 1), themes (comma-separated), escalation_risk (true/false).

Entry: "${journalText.slice(0, 500)}"

Output (JSON):`;

// BAD: Verbose, wastes tokens
const prompt = `
You are an expert psychologist. Please carefully and thoughtfully analyze the following student journal entry to determine their emotional state, identify recurring themes, assess any risk indicators, and provide recommendations for support...

[Long preamble]

Entry: "${journalText}"

Please provide a detailed, comprehensive analysis...`;
```

**Scoring Strategy:**
- ✅ LLM analysis is async (doesn't block user UI)
- ✅ Journal queries use pagination (not loading thousands of entries)
- ✅ Caching for repeated analyses (e.g., same entry analyzed twice = use cached result)
- ✅ Database indexes on frequently queried fields (user_id, entry date)
- ✅ Efficient prompts that minimize token usage
- ✅ Code comments explaining performance decisions (e.g., why pagination is used)

---

### 5. **Testing** (LOW IMPACT 🔵)

**Definition:** Easily testable & maintainable code

#### 5.1 Unit Tests
- Test individual functions in isolation
- Mock external dependencies (LLM API, database)
- Aim for 40–60% coverage (focus on critical paths: safety logic, auth)

```typescript
// Example: Test safety classifier
describe('SafetyService', () => {
  describe('detectCrisisIndicators', () => {
    it('should flag hopelessness language as Tier 2', async () => {
      const text = "I don't see the point anymore. Nothing I do matters.";
      const result = await safetyService.classify(text);
      expect(result.tier).toBe(2);
      expect(result.confidence).toBeGreaterThan(0.8);
    });

    it('should not flag normal exam stress as crisis', async () => {
      const text = "I'm stressed about the mock test tomorrow.";
      const result = await safetyService.classify(text);
      expect(result.tier).toBe(1);
    });

    it('should handle edge case: student uses hyperbole', async () => {
      const text = "I'll die if I don't get into IIT.";
      const result = await safetyService.classify(text);
      expect(result.tier).toBe(1); // Contextually, this is not suicide risk
      expect(result.flagged_for_review).toBe(true); // But flag for human review to be safe
    });
  });
});
```

#### 5.2 Integration Tests
- Test end-to-end flows: journal submission → AI analysis → response generation
- Use a test database (SQLite in-memory or Docker PostgreSQL)

```typescript
describe('Journal Submission Flow', () => {
  it('should create journal, trigger analysis, and generate response', async () => {
    const user = await createTestUser();
    const response = await request(app)
      .post('/api/journal')
      .set('Authorization', `Bearer ${user.token}`)
      .send({ text: 'Struggled with mock test today...' });
    
    expect(response.status).toBe(201);
    expect(response.body.entry_id).toBeDefined();
    
    // Wait for async analysis to complete
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const entry = await Journal.findById(response.body.entry_id);
    expect(entry.parsed_metadata.sentiment_score).toBeDefined();
    expect(entry.ai_response_id).toBeDefined();
  });
});
```

#### 5.3 Test Structure
- Organize tests alongside code (e.g., `journalService.test.ts` next to `journalService.ts`)
- Use clear test names that describe expected behavior
- One assertion per test (generally; complex flows are okay)

**Scoring Strategy:**
- ✅ Tests focus on critical paths (especially safety logic)
- ✅ Tests are readable and document expected behavior
- ✅ Mocks external dependencies (so tests run fast, don't depend on LLM API)
- ✅ Both unit and integration tests present
- ✅ At least one test for each safety escalation tier
- ✅ Edge cases tested (e.g., hyperbole that looks like crisis but isn't)

---

### 6. **Accessibility** (LOW IMPACT 🔵)

**Definition:** Usable for diverse users & environments

#### 6.1 Frontend Accessibility (If Building UI)
- **Keyboard Navigation:** Can use the app without a mouse (Tab to navigate, Enter to submit)
- **Screen Reader Support:** Proper ARIA labels, semantic HTML
- **Color Contrast:** Text readable (WCAG AA standard: 4.5:1 contrast ratio)
- **Readable Font:** Default font size 16px; allow zooming
- **Alt Text:** Images have descriptive alt text

```html
<!-- GOOD -->
<input 
  type="text" 
  aria-label="Journal entry text"
  placeholder="What's on your mind today?"
/>
<button aria-label="Submit journal entry">Submit</button>

<!-- BAD -->
<textarea></textarea> <!-- No label; screen reader doesn't know what this is -->
<button>Go</button> <!-- Unclear what it does -->
```

#### 6.2 Backend Accessibility
- **Multi-Language Support:** Code should support Hindi, English at minimum (hard-coded strings in i18n files)
- **Low-Bandwidth Support:** API responses gzipped; minimal data transfer
- **Progressive Enhancement:** App works on older phones (not just high-end devices)
- **Error Messages:** Clear, non-technical language

#### 6.3 API Accessibility
- **Documentation:** Clear API docs (Swagger/OpenAPI)
- **Rate Limits:** Clearly stated (no surprise blocking)
- **Error Responses:** Consistent format, clear messages

```json
{
  "success": false,
  "error": "INVALID_INPUT",
  "message": "Journal text must be at least 10 characters",
  "field": "text",
  "timestamp": "2026-06-27T12:00:00Z"
}
```

**Scoring Strategy:**
- ✅ If building frontend: WCAG AA compliance (color contrast, keyboard navigation, screen reader support)
- ✅ API supports multiple languages (at least English + Hindi)
- ✅ Error messages are clear and user-friendly
- ✅ Code doesn't assume high-end device (works on older Android too)
- ✅ Documentation is thorough and accessible to non-technical users

---

## Scoring Hierarchy

Based on the images, here's how to maximize your score:

```
TIER 1 (Get These Perfect):
├─ Problem Statement Alignment (HIGH IMPACT)
└─ Code Quality (HIGH IMPACT)

TIER 2 (Get These Right):
├─ Security (MEDIUM IMPACT)
└─ Efficiency (MEDIUM IMPACT)

TIER 3 (Differentiate Here):
├─ Testing (LOW IMPACT)
└─ Accessibility (LOW IMPACT)
```

**Strategy:**
1. **Obsess over Tier 1:** Your code must clearly solve the problem. Every feature should map back to the challenge statement. Code must be clean and readable.
2. **Don't Neglect Tier 2:** Security is critical for a mental health app (duh). Efficiency matters for user experience.
3. **Use Tier 3 to Break Ties:** If two solutions are similar in Tier 1–2, strong testing and accessibility push you ahead.

---

## Implementation Roadmap (For PromptWars Timeline)

### Phase 0: Foundation (Week 1)
- [ ] Set up project structure (Node.js + Express backend, React frontend)
- [ ] Configure environment (TypeScript, ESLint, Prettier, testing framework)
- [ ] Create README with "Problem Statement Alignment" section
- [ ] Implement basic auth (JWT)

### Phase 1: Core Features (Week 2)
- [ ] Mood logging endpoint + schema
- [ ] Journal submission + basic NLP sentiment analysis
- [ ] LLM integration (connect to Claude/GPT-4, create prompt template)
- [ ] Conversational chat interface (basic back-and-forth)
- [ ] First round of unit tests (focus on LLM integration)

### Phase 2: Intelligence Layer (Week 2–3)
- [ ] Pattern detection logic (theme extraction from journal history)
- [ ] Adaptive coping strategy selection
- [ ] Safety classifier (Tier 1–3 risk detection)
- [ ] Weekly insights generation
- [ ] Integration tests for full journaling flow

### Phase 3: Polish & Validation (Week 3–4)
- [ ] Security audit (input validation, API auth, data encryption)
- [ ] Performance optimization (caching, pagination, async processing)
- [ ] Accessibility audit (if frontend: WCAG AA compliance)
- [ ] Final tests (edge cases, safety escalations)
- [ ] Documentation (API docs, architecture diagrams, README)

### Phase 4: Demo Prep (Final Days)
- [ ] Record demo video showing:
  1. User journaling an emotional entry
  2. AI analyzing and surfacing a hidden trigger
  3. Personalized coping strategy offered
  4. Pattern insight from past week
  5. (Optional) Safety escalation if coded
- [ ] Prepare slides mapping each code component to challenge requirements
- [ ] Test on real devices (Android phone, not just dev machine)

---

## What to Submit

For PromptWars, you'll likely submit:

1. **GitHub Repository** with:
   - Clean, well-commented code
   - README explaining problem alignment
   - Architecture diagram
   - Setup/run instructions
   - Test coverage report

2. **Live Demo** (or video walkthrough) showing:
   - User flow: journal → AI analysis → response
   - At least one pattern detection example
   - Safety escalation logic (if built)

3. **Documentation**:
   - Problem Statement Alignment (1-pager)
   - System architecture
   - API documentation (if backend-only)
   - Security considerations (especially for mental health data)

4. **Code Assessment Report** (optional, but helps judges):
   - Code Quality: "X% coverage, ESLint passes, modular structure"
   - Security: "Data encrypted, input validated, no hardcoded keys"
   - Efficiency: "LLM calls async, pagination implemented, avg response <2s"
   - Testing: "X% coverage, edge cases tested, safety logic 100% covered"
   - Accessibility: "WCAG AA compliant, supports Hindi + English, works on older phones"

---

## Red Flags to Avoid

❌ **Hardcoded API keys** in code  
❌ **No input validation** before passing to LLM  
❌ **Blocking LLM calls** (user waits 5+ seconds)  
❌ **No tests** or only smoke tests  
❌ **Unreadable code** (single 500-line function, cryptic names)  
❌ **No mention of safety** (a mental health app MUST discuss risk detection)  
❌ **Not solving the challenge** (cool AI, but doesn't monitor mental wellness or detect triggers)  
❌ **No documentation** (judges can't understand your architecture)  

---

## Judges' Perspective

Judges are evaluating:
- **Can I run this and see it work in 10 minutes?** (Setup, demo clarity)
- **Is this production-ready?** (Security, error handling, tests)
- **Does this solve the problem?** (Every feature maps to challenge)
- **Can I understand the code?** (Readable, documented, modular)
- **Would I ship this?** (Safe, efficient, accessible)

Build for that lens, and you'll score high across all six parameters.

---

## Questions to Ask Yourself During Development

1. **Problem Statement Alignment:** Can I draw a line from every feature to the challenge statement?
2. **Code Quality:** If I handed this to another engineer, could they understand it in an hour?
3. **Security:** Would I trust this with *my* mental health data?
4. **Efficiency:** Does the UI feel snappy (not waiting 5+ seconds for LLM)?
5. **Testing:** Am I confident in edge cases (e.g., hyperbole language misclassified as crisis)?
6. **Accessibility:** Does it work on a 2019 Android phone with a screen reader?

---

## Final Checklist Before Submission

- [ ] Code is clean, modular, and well-commented
- [ ] No hardcoded secrets (API keys in .env)
- [ ] Tests run and pass (especially safety logic)
- [ ] README clearly maps features to challenge statement
- [ ] Security practices evident (input validation, auth, encryption)
- [ ] Efficiency optimized (async LLM, pagination, caching)
- [ ] Accessibility considered (WCAG AA if frontend; i18n if backend)
- [ ] Demo is smooth and shows full journaling → analysis → response flow
- [ ] Documentation is thorough (setup, API, architecture, problem alignment)
- [ ] Code runs on the judges' machine in <5 minutes of setup

---

**Good luck! 🚀**
