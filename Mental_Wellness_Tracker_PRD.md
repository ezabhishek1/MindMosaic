# Product Requirements Document (PRD)
## Mental Wellness Tracker — A GenAI-Powered Companion for Exam-Stressed Students

| | |
|---|---|
| **Document Owner** | Product Team |
| **Status** | Draft v1.0 |
| **Last Updated** | June 27, 2026 |
| **Target Users** | Students preparing for board exams & competitive entrance tests (NEET, JEE, CUET, CAT, GATE, UPSC) |

---

## 1. Executive Summary

The Mental Wellness Tracker is a Generative AI–powered digital companion designed to help students preparing for high-stakes exams monitor, understand, and improve their mental well-being. Unlike static mood trackers or generic meditation apps, this product uses conversational AI to analyze free-form daily journaling and mood logs, surface hidden stress patterns the student themselves may not consciously notice, and respond with real-time, hyper-personalized coping strategies, mindfulness exercises, and encouragement.

The product positions itself not as a clinical tool, but as an **always-available, empathetic companion** — one that listens, notices patterns over time, and nudges students toward healthier study-life rhythms, while knowing its limits and safely routing students to human support when needed.

---

## 2. Problem Statement

### 2.1 The Core Problem
Students preparing for exams like NEET, JEE, CUET, CAT, GATE, and UPSC routinely face:

- **Chronic stress and burnout** from prolonged, high-intensity study schedules (often 10–14 hours/day for months or years)
- **Self-doubt and identity fusion with outcomes** — a single exam can feel like it defines their entire future and self-worth
- **Social and family pressure**, particularly in competitive, achievement-oriented cultures
- **Isolation** — peers are simultaneously competitors, making it hard to be vulnerable with them
- **Sleep disruption, irritability, and anxiety spirals** that compound over weeks
- **Invisibility of the problem until it's severe** — most students don't recognize early warning signs, and existing mood trackers (a daily 1–5 slider) capture *that* something is wrong but not *why*, or *what pattern* is driving it

### 2.2 Why Existing Solutions Fall Short

| Existing Solution | Limitation |
|---|---|
| Generic mood-tracking apps (mood sliders, emoji check-ins) | Capture a single data point per day; no insight into *causes*; no adaptation to exam-specific stressors |
| Generic meditation/mindfulness apps | One-size-fits-all content; not contextual to today's mock test score, today's journal entry, or today's specific worry |
| School/coaching counselors | Limited availability (often 1 counselor per hundreds/thousands of students); stigma around seeking help; not available at 11 PM when anxiety peaks |
| Talking to peers/family | Peers are competitors; family may amplify pressure rather than relieve it; many students mask distress from both |
| Doing nothing | Stress compounds silently until it manifests as panic attacks, breakdowns, sleep disorders, or in severe cases, becomes a crisis |

### 2.3 The Opportunity
GenAI is uniquely suited to this problem because it can:
1. **Understand unstructured language** — read a rambling, emotional journal entry and extract sentiment, recurring themes, and stress triggers that a rule-based system would miss
2. **Personalize at scale** — give each student a response that reflects *their* specific situation (e.g., "third mock test in a row where the same chemistry section is the issue") rather than generic advice
3. **Be available 24/7** — anxiety doesn't keep office hours
4. **Lower the barrier to disclosure** — students are often more willing to "tell" an AI things they wouldn't tell a counselor or parent, due to lower perceived judgment

---

## 3. Goals & Non-Goals

### 3.1 Goals
- **G1:** Help students build a consistent, low-friction habit of emotional check-ins (journaling + mood logging) during exam preparation
- **G2:** Use GenAI to surface non-obvious patterns and triggers (e.g., "your stress spikes correlate with Sunday study-planning sessions, not the exams themselves")
- **G3:** Provide real-time, contextual coping support (breathing exercises, reframing techniques, study-break nudges) that adapts to the student's stated emotional state and history
- **G4:** Reduce the stigma and friction of seeking support by offering an always-available, non-judgmental conversational companion
- **G5:** Safely detect signs of escalating distress and route students to appropriate human support (school counselor, helpline, parent/guardian, depending on severity and consent model)
- **G6:** Give parents/institutions *optional*, privacy-respecting visibility into aggregate well-being trends (not individual journal content) to enable timely, appropriate support — only where the student and/or guardian has opted in

### 3.2 Non-Goals (Explicitly Out of Scope for v1)
- This is **not** a diagnostic or clinical tool. It will not diagnose anxiety disorders, depression, or any mental health condition.
- This is **not** a replacement for licensed therapists, psychiatrists, or school counselors — it is a *bridge* to them, not a substitute.
- It will **not** provide academic tutoring or exam content (no NEET biology help, no JEE physics problems) — wellness only.
- It will **not** function as a crisis hotline. In active crisis situations, it redirects immediately to appropriate emergency/crisis resources rather than attempting to "handle" the situation conversationally.
- No social/community features (peer chat, leaderboards) in v1 — competitive social dynamics could *worsen* the exact stress this product aims to reduce.

---

## 4. Target Users & Personas

### Persona 1: "Ananya" — The High-Achiever Under Pressure
17, preparing for JEE Advanced. Top of her class, but increasingly anxious that any score below the highest tier means failure. Doesn't tell her parents how stressed she is because they're already sacrificing financially for coaching. Studies until 1 AM, sleep is suffering.
**Need:** A safe space to admit she's struggling without it getting back to her parents in a way that adds pressure; pattern recognition to show her that her panic is about fear of disappointing others, not actual ability.

### Persona 2: "Rohit" — The Repeat Aspirant
22, attempting UPSC for the third time. Carries cumulative self-doubt from prior failed attempts. Socially isolated since friends have moved on to jobs. Experiences cyclical motivation crashes.
**Need:** Long-horizon mood tracking that shows him his resilience over time (not just today's bad day); motivational support that acknowledges the grind without sounding falsely cheerful.

### Persona 3: "Meera" — The Quietly Burning Out Mid-Prepper
16, preparing for CUET and boards simultaneously. Doesn't recognize her irritability and appetite changes as burnout symptoms — she just thinks she's "being lazy" and feels guilty.
**Need:** A tool that helps her *recognize* what she's feeling (psychoeducation), not just track it.

### Persona 4: "Vikram" — The Perfectionist Male Aspirant
18, preparing for JEE Main/Advanced. High societal expectation (elder son, parents have expectations of IIT placement), masks stress with "I'm fine" responses. Bottles anxiety until it breaks, then crashes hard.
**Need:** A non-threatening entry point to expressing vulnerability; normalization that struggle is not weakness; male-friendly framing that doesn't feel "soft" or "self-help-y" in a way that triggers defensiveness.

### Persona 5: "Priya" — The Part-Time Prepper with Job/Family Pressure
24, attempting UPSC while working a job to support family, after family circumstances changed. Guilt-ridden about not giving enough time to exam prep, but also can't abandon financial responsibilities.
**Need:** Validation that parallel demands are real and don't indicate personal failure; practical wellness interventions that fit a compressed, fragmented schedule; acknowledgment of adult-specific stressors (not just student-specific anxiety).

### Persona 6: "Arjun" — The Socially Isolated Repeater
21, second attempt at NEET after narrowly missing cutoff the first time. Has withdrawn from friendships due to shame, studies alone in hostel room, health (physical and mental) declining. No one checks on him.
**Need:** Gentle accountability and check-in feeling (someone notices, without judgment); early warning system for invisible crises; encouragement to re-engage with human connection.

### Secondary Stakeholders
- **Parents/Guardians:** Want visibility into their child's well-being without violating trust or privacy; want to know when/how to support vs. push
- **Schools/Coaching Institutes:** Want aggregate, anonymized insight into cohort stress trends to inform scheduling, workload, and counselor staffing decisions; want early warning on cohort mental health without violating confidentiality
- **School/Institute Counselors:** Want a triage signal — to know who may need outreach; want to reduce crisis-mode counseling and enable preventive support
- **Educational Policy Makers:** Want evidence on the efficacy of early intervention tools to inform curriculum and exam design reform discussions
- **School Management:** Want to reduce liability and reputation risk around student mental health incidents; want a scalable way to offer mental health support without hiring more counselors

---

## 5. Core User Journeys

### Journey A: Daily Check-In
1. Student opens app (or gets a gentle, non-naggy notification at a self-selected time)
2. Logs mood via a quick, low-friction input (emoji/slider) **and** optionally writes a free-text journal entry ("brain dump")
3. GenAI analyzes the entry in real time
4. Student receives an empathetic, specific reflection (not generic) — e.g., *"It sounds like today's frustration was less about the mock test score and more about feeling behind compared to your friend's score. That comparison seems to come up a lot on Mondays."*
5. AI offers 1–2 relevant, optional next steps (a 3-minute breathing exercise, a reframing prompt, or simply "want to talk through it more?")

### Journey B: In-the-Moment Support (Conversational Companion)
1. Student is mid-panic before a mock test or after seeing a bad result
2. Opens chat directly (no journaling required first)
3. AI engages conversationally — active listening, validating emotion, gently probing context
4. AI offers an adaptive coping technique suited to the *specific* trigger (test anxiety vs. comparison-driven shame vs. family conflict have different best-fit responses)
5. AI checks in afterward ("How are you feeling now, compared to a few minutes ago?")

### Journey C: Pattern Discovery (Weekly/Monthly Insight)
1. Student receives a weekly "Wellness Reflection" — a digest, not a clinical report
2. Surfaces trends: recurring stress triggers, mood-vs-study-intensity correlation, sleep mention trends, language sentiment shifts over time
3. Frames insights as gentle observations and questions, not verdicts ("You mentioned feeling 'not good enough' 6 times this week, mostly after comparing your scores to others. Want to explore that?")
4. Student can mark insights as helpful/not helpful, refining future personalization

### Journey D: Escalation & Safe Handoff
1. AI detects language patterns indicating elevated risk (hopelessness, severe burnout, self-harm ideation, etc.)
2. AI **immediately** shifts out of "feature mode" into a calm, supportive, non-clinical safety response
3. AI surfaces crisis resources and encourages contacting a trusted adult or professional, and/or surfaces an in-app "Talk to a counselor" escalation path if integrated with the institution
4. If the student has previously opted into guardian/counselor visibility for safety triggers (not content), a notification may be sent — **only** per the consent model defined in Section 8
5. AI does not attempt to "solve" the crisis itself or continue normal feature engagement (gamified streaks, etc.) during this state

---

## 6. Feature Requirements

### 6.1 Must-Have (v1 Launch)

| # | Feature | Description | Priority |
|---|---|---|---|
| F1 | **Daily Mood Log** | Quick-tap mood/emotion selector (e.g., emoji or 1–5 scale across multiple dimensions: stress, motivation, energy, sleep quality) | P0 |
| F2 | **Open-Ended Journaling** | Free-text daily journal entry, voice-to-text supported, fully optional alongside the mood log | P0 |
| F3 | **GenAI Sentiment & Theme Extraction** | NLP/LLM pipeline that analyzes journal text for sentiment, recurring themes, named stress triggers (e.g., "comparison," "parental pressure," "specific subject," "sleep"), without requiring the student to self-categorize | P0 |
| F4 | **Conversational Companion (Chat)** | Always-available chat interface for real-time emotional support, separate from journaling | P0 |
| F5 | **Contextual Coping Toolkit** | Library of coping strategies (breathing, grounding, cognitive reframing, short movement breaks) that the AI *selects and adapts* based on real-time context rather than presenting a generic static list | P0 |
| F6 | **Pattern & Trigger Insights** | Weekly/bi-weekly digest surfacing trends across mood, journal themes, and behavior (e.g., correlation between mock test days and stress spikes) | P0 |
| F7 | **Safety Detection & Escalation Layer** | Real-time classifier + conversational safeguards to detect crisis-level distress and respond per the safety protocol (Section 8) | P0 |
| F8 | **Privacy & Consent Controls** | Student-controlled settings for what (if anything) is shared with parents/institutions, with clear, plain-language explanations | P0 |
| F9 | **Streak-Free Engagement Design** | Habit-forming mechanics that avoid guilt/shame loops (e.g., no punishing "you broke your streak" messaging) | P0 |

### 6.2 Should-Have (Fast Follow, v1.1–1.2)

| # | Feature | Description |
|---|---|---|
| F10 | **Adaptive Mindfulness Sessions** | Audio-guided mindfulness/breathing exercises that vary in length and style based on detected stress level and time available (e.g., 90 seconds before an exam vs. 10 minutes at night) |
| F11 | **Exam Countdown-Aware Personalization** | AI is aware of the student's specific exam and date, and calibrates tone/support intensity as exams approach (e.g., heavier reassurance in the final week vs. pattern-building earlier on) |
| F12 | **Voice Journaling with Emotion Cues** | Voice-based journaling where tone/pace can supplement text-based sentiment analysis |
| F13 | **Motivational Micro-Content** | Short, personalized encouragement (not generic quotes) referencing the student's own progress and journal history |
| F14 | **Guardian/Institution Dashboard (Aggregate Only)** | Opt-in, anonymized cohort-level dashboards for institutions — never individual journal content |

### 6.3 Could-Have (Future Exploration)

| # | Feature | Description |
|---|---|---|
| F15 | **Peer Support Circles (Moderated)** | Carefully moderated, optional small-group support — only if competitive dynamics can be safely designed around |
| F16 | **Integration with Wearables** | Sleep and activity data from wearables to enrich pattern detection (with explicit consent) |
| F17 | **Multilingual & Regional Dialect Support** | Support for journaling and conversation in regional Indian languages, not just English/Hindi |
| F18 | **Counselor Co-Pilot Mode** | A consented view for school counselors showing AI-surfaced themes (not raw entries) to support, not replace, their judgment |

---

## 6.4 Sample Feature Interactions

### Example 1: AI-Powered Mood Analysis
**Student Input:**
> "Studied for 5 hours today, covered the entire biology chapter on photosynthesis. Felt good during study but now I'm scrolling Instagram and comparing my marks with Deepak's. He got 92 in the mock, I got 78. What's wrong with me? I feel stupid even though I studied hard. My parents don't even know yet but I'm dreading telling them."

**System Output (GenAI Analysis):**
- **Mood Label:** Anxious, inadequate, comparison-driven shame
- **Themes Detected:** Academic comparison, perfectionism, parental expectations, imposter syndrome
- **Trigger Identified:** Specific peer comparison (not study intensity or exam difficulty itself)
- **Sentiment:** Negative self-talk, low self-worth despite objective effort and achievement

**Companion Response:**
> "I notice something interesting in what you shared: you studied well, covered a whole chapter, and actually scored 78 — which is solid. But the moment you compared it to Deepak's score, the narrative flipped to 'what's wrong with me?' That comparison moment seems to be the real stressor, not your ability or effort. This pattern has shown up in your last three journal entries, usually after social media or peer contact. Does that ring true? If it is, we could work on strategies that help you notice when comparison is creeping in and redirect your attention."

**Next Steps Offered (Student Picks One):**
1. **Grounding Exercise** — "Let me walk you through a quick 2-minute grounding exercise to settle the anxiety spiral"
2. **Reframing Dialogue** — "Want to talk through why Deepak's score says nothing about your worth or capability?"
3. **Practical Boundary** — "Some students find it helps to mute or limit social media during exam prep. Want to brainstorm ways to do that?"

---

### Example 2: Escalation in Action
**Conversation Excerpt:**
```
Student: "I don't see the point anymore. Even if I get through NEET, I'll get a bad college. And if I get a good college, what if I can't manage the course? I'm going to fail anyway. Why even try?"

AI: "I'm hearing a lot of hopelessness in what you just said — that no matter what you do, things will end badly. That's a painful place to be. I want to pause and check in with you directly: when you say 'why even try,' are you thinking about harming yourself?"

[If Student says Yes or Unclear]:
AI: "That's really important, and I'm glad you're being honest with me. I'm an AI, so I can't be the help you need right now — you need someone real. I'm going to share some resources and I want you to reach out to one of them right now, okay? The people on these lines know how to help when everything feels hopeless. You deserve that real support."

[Then present]:
- **AASRA Helpline: 9820466726** (24/7, India-wide)
- **iCall: 9152987821** (emotional support)
- **Your School Counselor: [Name, Direct Phone]** (if integrated with school)
- **Text to parent/trusted adult:** [Quick template provided]

AI: "I'm not going anywhere — but you need human help right now. Will you reach out to one of these?"

[If Student says No]:
AI: "I hear you. But staying silent about this kind of pain usually makes it heavier, not lighter. I can stay here and listen, but I can't be the only one who knows. Is there someone in your life — a parent, friend, teacher, counselor — you could tell today?"
```

---

### Example 3: Pattern Recognition Over Time
**Monthly Insight Delivered:**
> "Hi Meera — here's what I noticed about your wellness this past month:

> **Mood Trend:** Your stress levels have been climbing steadily, especially from weeks 2–4. Your energy and sleep quality have dipped too.

> **Trigger Pattern:** Four out of every five high-stress days happened within a few hours of comparing your mock test scores to others or seeing a peer's achievement post.

> **Language Shift:** You've been using phrases like 'I'm not cut out for this' and 'I'll never be smart enough' much more frequently. Three weeks ago, your language was more like 'I didn't get this yet, but I can learn it.'

> **What Might Be Happening:** It sounds less like exam difficulty is increasing (your actual scores are stable) and more like self-doubt is deepening. That's often a sign of burnout or comparison-spiral, not reality.

> **Want to Try:** This week, we could experiment with limiting peer-comparison triggers (step away from Instagram for a bit?) and practice self-compassion specifically when you score lower than expected. Small shifts can break the negative thought loop.

> What feels most relevant to you right now?"



### 7.1 Persona & Tone of the AI Companion
- **Warm, non-judgmental, and steady** — never clinical, never falsely cheerful, never preachy
- Speaks like a thoughtful, emotionally intelligent friend or mentor — not a chatbot reciting a script
- Validates feelings before offering solutions; never rushes to "fix"
- Avoids toxic positivity ("just think positive!") and avoids minimizing ("it's not that bad")
- Calibrates formality and tone to the student's age and how they write (a 16-year-old's CUET stress and a 24-year-old's third UPSC attempt warrant different registers)

### 7.2 Personalization Inputs
The system should build a contextual understanding of each student over time using:
- Journal entry history (themes, sentiment trajectory, recurring language)
- Mood log trends (multi-dimensional: stress, motivation, sleep, energy)
- Exam type, target date, and self-reported study schedule
- Explicit student-stated preferences (e.g., "I don't like breathing exercises, give me something else")
- Engagement feedback on past suggestions (what helped, what didn't)

### 7.3 Hidden Pattern Detection (Key Differentiator)
This is the core GenAI value proposition beyond a standard tracker. The system should be able to surface, for example:
- **Trigger correlation:** "Stress spikes tend to follow conversations with a specific family member, not study sessions themselves"
- **Temporal patterns:** "Sunday evenings show a consistent dip — possibly anticipatory anxiety about the week ahead"
- **Language drift:** Gradual shift in self-talk over weeks (e.g., increasing use of absolutist language — "always," "never," "no matter what I do") which can indicate escalating hopelessness, even if mood scores look stable
- **Mismatch detection:** Mood score says "okay" but journal text sentiment says otherwise — flagging when students may be under-reporting distress (a common pattern, especially among high-achievers)

### 7.4 Adaptive Coping Strategy Selection
Rather than a static menu, the AI should reason about *which* strategy fits the moment:
- Acute pre-exam panic → short physiological regulation (breathing, grounding) over long reflection
- Recurring comparison-driven shame → cognitive reframing dialogue over generic affirmations
- Burnout/exhaustion language → permission-to-rest framing and workload-pacing suggestions, not "push through" messaging
- Family conflict-driven stress → boundary-setting language support and validation, explicitly avoiding taking sides or disparaging family

### 7.5 Guardrails for the Conversational AI
- The AI must **never** provide academic/study content, productivity hacks framed as "study harder," or comparative ranking talk (e.g., should never discuss percentile chances, college cutoffs, or "is X score good enough")
- The AI must **never** simulate being a licensed therapist or claim clinical authority
- The AI must **always** disclose, when relevant, that it is an AI and not a substitute for professional care
- The AI must avoid reinforcing perfectionism, comparison, or catastrophizing language patterns even when reflecting the student's own words back to them

---

## 8. Safety, Privacy & Escalation Protocol

This is the most critical section of the PRD given the vulnerable population and high-stakes emotional content involved.

### 8.1 Risk Detection
- A dedicated safety classification layer (separate from the general conversational/journaling AI) continuously screens journal entries and chat messages for indicators of:
  - Hopelessness or self-harm ideation
  - Severe burnout consistent with risk of breakdown
  - Disclosures of abuse, severe family conflict, or other safeguarding concerns
- This layer should be designed conservatively (biased toward over-flagging rather than under-flagging), given the cost asymmetry of missing a genuine crisis

### 8.2 Tiered Response Protocol

| Tier | Signal | System Response |
|---|---|---|
| **Tier 1 — Routine Distress** | Normal exam stress, frustration, sadness | Standard empathetic engagement + coping toolkit |
| **Tier 2 — Elevated Concern** | Persistent hopelessness, burnout language, withdrawal patterns over time | AI gently surfaces concern directly to student, encourages talking to a trusted adult/counselor, offers (not forces) connection to support resources |
| **Tier 3 — Crisis Indicators** | Explicit or implicit self-harm/suicide ideation, acute crisis language | AI immediately shifts to a calm, stabilizing, non-clinical safety response; surfaces crisis helpline resources directly; does not continue standard feature engagement; encourages immediate contact with a trusted adult or professional |

### 8.3 Consent & Notification Model
Given that many users will be minors, the consent model must be designed carefully and transparently:
- **Default privacy stance:** Journal content is private to the student by default. The product should earn trust as a confidential space — over-sharing with parents by default would undermine the core value proposition (students being honest because it feels safe).
- **Guardian visibility, if enabled, should be opt-in and content-free where possible** — e.g., a guardian may be notified that "your child may benefit from support right now" without their private journal entries being shared verbatim.
- **Tier 3 crisis events** may warrant overriding standard privacy defaults to notify a guardian or designated emergency contact, depending on jurisdiction, age, and institutional policy — this must be explicitly disclosed to the student during onboarding, not buried in fine print.
- All consent flows must use plain, age-appropriate language, not legal jargon.

### 8.4 Data Privacy & Security
- All journal and chat data encrypted at rest and in transit
- No journal content used for purposes beyond the student's own personalization without explicit, separate consent (e.g., not used to train external models without opt-in)
- Clear data retention and deletion policy, with student ability to delete their data
- Compliance with applicable data protection regulations (e.g., India's DPDP Act) and any institutional data-sharing agreements
- Strict role-based access — even internal team members should not have casual access to raw journal content

### 8.5 What the AI Must Never Do
- Never attempt to handle an active crisis as a closed-loop conversational interaction without surfacing human resources
- Never provide specific guidance on methods of self-harm under any framing
- Never minimize, argue with, or "debate" a student out of their distress
- Never use shame, guilt, or comparison-based motivation (e.g., "other students are working harder than you")
- Never disclose journal content to parents/institutions outside the agreed consent model, even if "well-intentioned"

---

## 9. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Availability** | 24/7 availability for the conversational companion; this is core to the value proposition, as distress doesn't follow business hours |
| **Latency** | Conversational responses should feel real-time (target: under a few seconds) to maintain the feel of genuine, present companionship during acute distress moments |
| **Accessibility** | Voice input support for students who find typing during distress difficult; readable, dyslexia-friendly font options; support for low-bandwidth conditions common in semi-urban/rural areas |
| **Language Support** | English and Hindi at minimum for v1, with regional language expansion roadmap |
| **Device Support** | Mobile-first (Android priority, given device distribution among target demographic), responsive web as secondary |
| **Offline Resilience** | Mood logging should work offline and sync later; chat requires connectivity but should degrade gracefully with clear messaging |
| **Scalability** | Must support cohort-scale usage during peak periods (e.g., the weeks immediately before NEET/JEE, when usage will spike) |

---

## 10. Success Metrics

### 10.1 Engagement & Adoption
- Daily/weekly active usage rate of check-ins among onboarded students
- Journal entry completion rate (not just mood-tap rate) — text journaling indicates deeper engagement
- Retention through a full exam cycle (not just initial novelty usage)

### 10.2 Wellness Outcomes (Primary Success Signal)
- Self-reported stress/mood trend improvement over time (within-user, longitudinal)
- Reduction in self-reported burnout indicators across a study cycle
- Qualitative feedback: do students report feeling "understood" or "less alone"?
- Rate of students engaging with suggested coping strategies (not just receiving them)

### 10.3 Safety Effectiveness
- Time-to-response for Tier 2/3 escalations
- Rate of successful handoff to human support when triggered (did the student actually engage with the resource offered?)
- False positive/negative rate of the safety classification layer (requires ongoing tuning with clinical input)

### 10.4 Trust & Privacy
- Opt-in rates for guardian/institutional visibility features (a healthy signal, not a vanity metric — forced adoption would indicate broken trust)
- Student-reported sense of privacy/safety using the tool (via periodic, lightweight surveys)

---

## 11. Risks & Open Questions

| Risk | Mitigation Approach |
|---|---|
| AI misjudges severity of distress (under- or over-escalates) | Conservative classifier tuning; human-in-the-loop review during early rollout; clear, simple escalation paths even when AI judgment is uncertain |
| Students mask distress to avoid triggering parental notification | Strong default privacy stance; transparent, narrow disclosure triggers limited to genuine crisis tiers only |
| Over-reliance on AI companion delays seeking real human/professional help | Product should actively and repeatedly encourage human connection, not position itself as sufficient on its own |
| Cultural variation in what counts as "pressure" or "support" across regions/families | Involve psychologists and counselors familiar with Indian student mental health context in content and response design; avoid Western-centric therapeutic framing that may not resonate |
| Institutional dashboards used punitively (e.g., to single out "struggling" students) | Aggregate-only, anonymized data for institutional view; strict guardrails against individual-level institutional access |
| Novelty-driven engagement fades after initial weeks | Personalization depth (Section 7) and genuinely useful insight delivery, rather than gamification, should drive sustained use |

### Open Questions for Stakeholder Input
1. What is the institution's/parent's appropriate role in the consent and escalation model — should this differ for minors vs. adult aspirants (e.g., UPSC/CAT candidates are often 21+)?
2. Should there be a clinical advisory board (psychologists, psychiatrists) formally reviewing the safety protocol and coping content before launch?
3. What is the data-sharing relationship, if any, with coaching institutes — is this a B2C product, a B2B2C product sold through institutions, or both?

---

## 12. Phased Rollout Plan

---

## 14. Competitive Landscape & Differentiation

### 14.1 Existing Solutions in the Space

| Product | Type | Key Strengths | Key Limitations |
|---|---|---|---|
| **Wysa, Woebot** | Conversational AI wellness bots | Always available, privacy-friendly, conversational interface | Generic responses; not exam/competitive-test specific; limited pattern detection; less context awareness |
| **Headspace, Calm** | Meditation/mindfulness apps | Polished, extensive library, built-in metrics | Generic content; expensive; one-size-fits-all; no journaling/analysis loop; no escalation safety layer |
| **Moodpath, Daylio** | Mood tracking apps | Simple UX, quick logging | Superficial (emoji/slider only); no deep analysis; no conversational support; no AI insights; not for academic stress specifically |
| **School Counselor Networks (Varthana, etc.)** | Professional counseling marketplaces | Credible, licensed professionals | Limited availability; high cost; waiting lists; students often avoid due to stigma or privacy concerns; not 24/7 |
| **NEET/JEE Coaching Institute In-House Counselors** | Integrated wellness services | Contextual to exam specifics; accessible to students | Overwhelmed (1 counselor for 500+ students); students fear information reaches parents/administration; not always trained in mental health; limited time |

### 14.2 Mental Wellness Tracker's Unique Positioning

1. **Exam-Specific GenAI Analysis:** Unlike generic wellness bots, this product understands the specific emotional landscape of high-stakes competitive exams (JEE, NEET, UPSC, etc.) and can surface triggers (e.g., "your stress spikes correlate with mock tests, not actual study difficulty") that generic tools miss
2. **Hidden Pattern Detection:** Uses advanced NLP to extract non-obvious, recurring themes from journal entries (language drift, emotional shifts, buried triggers) that the student themselves may not consciously notice
3. **Hyper-Personalization at Scale:** Adapts coping strategies in real-time based on the student's context, history, learning preferences, and what has worked/failed for them — not a static library
4. **Safety-First Design:** Built with dedicated escalation protocols, risk detection, and privacy safeguards tailored to vulnerable, often-minor populations; not an afterthought or legal checkbox
5. **24/7 Availability + Indian Context:** Culturally attuned (family pressure, competitive dynamics, exam-specific anxiety, social hierarchy) and always available when Western counselors are offline; bridges the access gap
6. **Trust Through Privacy:** Strong default privacy (not oversharing with parents/institutions by default) creates psychological safety for honest disclosure — the opposite of what many institutional tools do

---

## 15. Technical Architecture & System Design

### 15.1 High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                              │
│  (Mobile App / Web Interface — React/Flutter)                     │
│   ├─ Mood Log UI                                                  │
│   ├─ Journal Entry Editor (text + voice input)                    │
│   ├─ Chat Interface (Conversational Companion)                    │
│   ├─ Insights/Pattern Dashboard                                   │
│   └─ Settings & Consent Management                                │
└──────────────────────────┬──────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────▼────────┐ ┌──────▼────────┐ ┌──────▼────────┐
│   API Gateway  │ │  Auth/Session │ │  Rate Limit   │
│   (Load Bal.)  │ │   Management  │ │  & Security   │
└────────┬───────┘ └───────┬────────┘ └───────┬───────┘
         │                 │                  │
         └─────────────────┼──────────────────┘
                           │
        ┌──────────────────┼──────────────────────────┐
        │                  │                          │
   ┌────▼─────────────┐    │                    ┌────▼─────────────┐
   │  Backend Services│    │                    │   Safety Pipeline │
   │  (Node.js/Python)│    │                    │   (Risk Detection)│
   │                  │    │                    │                   │
   │ ├─ Journal In.   │    │                    │ ├─ NLP Classifier │
   │ ├─ Mood Logging  │    │                    │ ├─ Keyword Match  │
   │ ├─ Chat Handler  │    │                    │ ├─ Sentiment      │
   │ ├─ Pattern Eng.  │    │                    │ │   Analysis      │
   │ └─ User Profile  │    │                    │ └─ Escalation Log │
   └────┬─────────────┘    │                    └────┬─────────────┘
        │                  │                         │
        └──────────────────┼─────────────────────────┘
                           │
        ┌──────────────────┼──────────────────────────┐
        │                  │                          │
   ┌────▼──────────────┐   │              ┌──────────▼──────────┐
   │  GenAI Services   │   │              │  Vector DB & Search │
   │  (LLM Backbone)   │   │              │  (Pattern Storage)  │
   │                   │   │              │                      │
   │ ├─ Claude API     │   │              │ ├─ Pinecone/Weaviate│
   │ │   (Context.)    │   │              │ ├─ Embeddings Index │
   │ │                 │   │              │ └─ History Search   │
   │ ├─ Fine-tuning    │   │              │                      │
   │ │   (if needed)   │   │              └──────────┬───────────┘
   │ └─ Guardrails     │   │                         │
   │     Layer         │   │                         │
   └────┬──────────────┘   │                         │
        │                  │                         │
        └──────────────────┼─────────────────────────┘
                           │
        ┌──────────────────┼──────────────────────────┐
        │                  │                          │
   ┌────▼──────────────┐   │              ┌──────────▼──────────┐
   │  Data Layer       │   │              │  Integrations       │
   │  (PostgreSQL)     │   │              │  & Webhooks         │
   │                   │   │              │                      │
   │ ├─ Users          │   │              │ ├─ School Systems   │
   │ ├─ Journal Logs   │   │              │ ├─ Guardian Notify  │
   │ ├─ Mood Data      │   │              │ ├─ Counselor APIs   │
   │ ├─ Chat History   │   │              │ ├─ Crisis Helpline  │
   │ ├─ Patterns/      │   │              │ └─ SMS/Email Notify │
   │ │   Insights      │   │              │                      │
   │ ├─ Consent/       │   │              └──────────┬───────────┘
   │ │   Privacy       │   │                         │
   │ └─ Escalation Log │   │                         │
   └────┬──────────────┘   │                         │
        │                  │                         │
        └──────────────────┼─────────────────────────┘
                           │
        ┌──────────────────┼──────────────────────────┐
        │                  │                          │
   ┌────▼──────────────┐   │              ┌──────────▼──────────┐
   │  Analytics &      │   │              │  Admin & Moderation │
   │  Monitoring       │   │              │  Dashboard          │
   │                   │   │              │                      │
   │ ├─ Usage Metrics  │   │              │ ├─ Flagged Cases    │
   │ ├─ Health Checks  │   │              │ ├─ Content Audit    │
   │ ├─ Latency/Error  │   │              │ ├─ Safety Alerts    │
   │ │   Rates         │   │              │ ├─ Cohort Analytics │
   │ └─ Crash Logs     │   │              │ └─ User Support     │
   │                   │   │              │                      │
   └───────────────────┘   │              └──────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   Logging & │
                    │  Monitoring │
                    │ (DataDog,   │
                    │  Sentry)    │
                    └─────────────┘
```

### 15.2 Data Models (Simplified Schema Examples)

**User**
```json
{
  "user_id": "uuid",
  "auth_provider": "google|phone|email",
  "exam_type": "NEET|JEE|CUET|CAT|GATE|UPSC",
  "exam_date": "2026-05-15",
  "age": 18,
  "language_preference": "en|hi",
  "created_at": "2026-01-10",
  "consent": {
    "guardian_notifications": false,
    "institution_dashboard": false,
    "safety_escalation_override": true,
    "data_retention_days": 365
  }
}
```

**Journal Entry**
```json
{
  "entry_id": "uuid",
  "user_id": "uuid",
  "timestamp": "2026-06-27T22:15:00Z",
  "text": "Studied for 5 hours today...",
  "voice_recording_url": null,
  "parsed_metadata": {
    "sentiment_score": -0.65,
    "detected_themes": ["comparison", "perfectionism", "parental_pressure"],
    "stress_triggers": ["peer_comparison", "mock_test_result"],
    "emotional_tone": "anxious_inadequate",
    "language_patterns": {
      "absolutist_language": ["always", "never"],
      "self_criticism_level": 0.8
    },
    "safety_flags": []
  },
  "ai_response_id": "response_uuid"
}
```

**Mood Log**
```json
{
  "mood_id": "uuid",
  "user_id": "uuid",
  "timestamp": "2026-06-27T22:00:00Z",
  "mood_dimensions": {
    "stress": 7,
    "motivation": 4,
    "energy": 3,
    "sleep_quality": 2
  },
  "context": "after_mock_test",
  "note": "got 78/100"
}
```

**AI Conversation**
```json
{
  "conversation_id": "uuid",
  "user_id": "uuid",
  "started_at": "2026-06-27T23:30:00Z",
  "ended_at": "2026-06-27T23:45:00Z",
  "messages": [
    {
      "role": "user",
      "content": "I'm panicking. Exam in 3 days.",
      "timestamp": "2026-06-27T23:30:30Z"
    },
    {
      "role": "assistant",
      "content": "I can hear the urgency...",
      "timestamp": "2026-06-27T23:30:45Z",
      "coping_strategy_applied": "grounding_exercise"
    }
  ],
  "mood_before": { "stress": 9 },
  "mood_after": { "stress": 6 },
  "safety_tier": 1,
  "flagged": false
}
```

**Escalation Event**
```json
{
  "escalation_id": "uuid",
  "user_id": "uuid",
  "tier": 2,
  "trigger_content": "exact journal excerpt or chat message",
  "detected_at": "2026-06-27T23:40:00Z",
  "confidence_score": 0.87,
  "action_taken": "ai_surface_concern_and_resources",
  "student_response": "acknowledged_resources",
  "status": "handled",
  "notes": "Burnout language detected; student agreed to contact counselor"
}
```

### 15.3 LLM Integration & Prompt Engineering

**Core Companion Prompt (Simplified)**
```
You are a warm, non-judgmental wellness companion for students preparing for high-stakes exams.

Your role:
- Listen deeply and validate emotional experience without minimizing
- Identify non-obvious patterns (triggers, recurring themes) in what they share
- Offer adaptive coping strategies suited to their specific situation
- Never provide academic help, therapy, or clinical advice
- Escalate immediately if you detect crisis-level distress

Student Context:
- Name: [Name], Age: [Age]
- Exam: [Exam], Date: [Date] (X days away)
- Recent Themes: [Recurring themes from past entries]
- Stress Triggers: [Detected triggers]
- What Has Helped Before: [Coping strategies they've rated as helpful]

Current Mood Input:
- Stress: 7/10, Energy: 3/10, Sleep: 2/10
- Journal: [Latest journal entry excerpt]

Respond with:
1. Validation of their emotional state
2. A specific observation about their situation (not generic)
3. An optional next step (coping technique, reframing, or just more conversation)

Keep it conversational, warm, and human-like. Avoid clinical language.
```

### 15.4 Safety Classifier Architecture

**Multi-Layer Detection:**
1. **Keyword Matching Layer** — Catch explicit crisis language (suicide, self-harm, end it)
2. **Sentiment & Emotion Analysis** — Detect pervasive hopelessness, resignation, or despair even without explicit keywords
3. **Temporal Pattern Analysis** — Flag language shifts (gradual increase in hopelessness language over weeks)
4. **Contextual NLP** — Distinguish between metaphorical language ("I'm dying," "kill this exam") and genuine crisis indicators
5. **Ensemble Voting** — If 2+ layers flag, escalate; if 1 flags with high confidence (>0.9), escalate

---

## 16. Implementation & Resource Planning

### 16.1 Core Team Composition

| Role | Headcount | Responsibilities |
|---|---|---|
| **Product Manager** | 1 | Vision, roadmap, stakeholder alignment, metrics definition |
| **Senior GenAI/ML Engineer** | 1 | LLM integration, fine-tuning, prompt engineering, safety classifier |
| **Backend Engineer** | 2 | API development, database design, integrations, scalability |
| **Frontend Engineer (Mobile)** | 1 | iOS/Android app, UX implementation, voice input, offline support |
| **Clinical Advisor (Part-time)** | 0.5–1 | Safety protocol review, coping strategy validation, clinical escalation paths |
| **Data Analyst** | 1 | Metrics tracking, usage analysis, safety incident monitoring, insights generation |
| **QA/Safety Tester** | 1 | Edge case testing, safety scenario validation, prompt injection testing |

**Optional/Scalable Additions:**
- UX/Design Lead (if not embedded with Frontend)
- Localization Specialist (for regional language rollout)
- Customer Support Lead (for user issues, escalation feedback loop)
- Security/Privacy Compliance Lead (DPDP Act, data retention, audit trails)

### 16.2 Development Timeline (Indicative)

| Phase | Duration | Milestones |
|---|---|---|
| **Phase 0: Discovery & Setup** | 4–6 weeks | Market research, clinical advisor onboarding, safety protocol finalized, LLM selection & API setup, data schema design |
| **Phase 1: MVP Development** | 12–16 weeks | Core features (mood log, journaling, basic chat, pattern detection, safety escalation), closed pilot launch, safety protocol tested in live scenario |
| **Phase 2: v1 Launch** | 2–4 weeks | Public launch, monitoring & incident response, early user feedback synthesis |
| **Phase 3: Post-Launch Optimization** | Ongoing (weeks 17+) | Bug fixes, personalization tuning, F10–F13 feature development, regional language expansion |

**Parallel Track: Clinical & Safety Review** — Runs throughout all phases, not blocking launch but informing iterative improvements

### 16.3 Technology Stack (Recommended)

| Component | Technology | Rationale |
|---|---|---|
| **Backend** | Node.js (Express) or Python (FastAPI) | Async, good LLM integration libraries, quick iteration |
| **Database** | PostgreSQL (primary) + Redis (cache/sessions) | Relational data + performance; ACID compliance for sensitive data |
| **Vector/Embeddings DB** | Pinecone or Weaviate | Fast semantic search for pattern matching across journal history |
| **LLM** | Claude API (Anthropic) or GPT-4 (OpenAI) | Context window, safety features, instruction-following; Claude offers additional safety guarantees |
| **Mobile App** | React Native (cross-platform) or Flutter | Rapid iteration, code reuse, strong India/offline support in Flutter |
| **Voice-to-Text** | Google Speech API or Azure Speech Services | Robust Hindi/regional language support |
| **Auth** | Firebase Auth or Auth0 | Social login (Google, Apple), multi-factor auth, GDPR-ready |
| **Monitoring** | DataDog or New Relic | Latency, error rates, safety incident tracking |
| **Logging** | ELK Stack (Elasticsearch, Logstash, Kibana) or Sentry | Distributed logging, error traceability, secure storage |
| **Hosting** | AWS (EC2, RDS, S3) or Google Cloud | Multi-region support for Indian latency, compliance-friendly |

---

## 17. Integration Points & Dependencies

### 17.1 External Integrations (Phase 1+)

| Integration | Use Case | Phase |
|---|---|---|
| **School/Coaching Institute APIs** | Real-time exam dates, mock test calendar, cohort analytics dashboard | Phase 2 |
| **SMS/Email Services (AWS SNS, Twilio)** | Guardian/counselor notifications (if consented), resource sharing | Phase 1 |
| **WhatsApp API** | Conversational channel for students who prefer WhatsApp (high penetration in India) | Phase 2 |
| **Crisis Helpline APIs (AASRA, iCall, etc.)** | One-click escalation to real crisis resources | Phase 1 |
| **Wearable APIs (Fitbit, Apple Watch)** | Sleep/activity enrichment (future, optional) | Phase 3 |
| **School Information Systems (SIS)** | Student enrollment verification, guardian contact info (where available) | Phase 2 |

### 17.2 Dependencies & Constraints

| Dependency | Impact | Mitigation |
|---|---|---|
| **LLM API availability/cost** | Cost scales with usage; API downtime breaks core functionality | Implement fallback responses; budget for usage peaks; monitor cost closely |
| **Data privacy regulations** (DPDP Act, institutional policies) | Consent model, data residency, retention rules must be compliant before launch | Engage legal/compliance early; audit frequently |
| **Clinical advisor availability** | Safety protocol refinement, case review requires domain expertise | Start recruitment early; consider advisory board structure for efficiency |
| **School/institution partnerships** | B2B2C launch model requires buy-in from institutions; institutional dashboards depend on IT readiness | Identify early champions; partner with tech-forward institutions first |
| **User device access** | Offline functionality, multi-language input support require platform-specific work | Prioritize Android (higher penetration); web fallback; plan voice input early |

---

## 18. Financial Model Considerations

### 18.1 Cost Structure (Approximate, India-based)

| Cost Category | Monthly Estimate (100K MAU) | Notes |
|---|---|---|
| **LLM API Costs** (prompt + response tokens) | ₹8–12 lakhs | Highest variable cost; scales with engagement; price-shop between Claude/GPT-4 |
| **Cloud Infrastructure** (compute, storage, CDN) | ₹2–4 lakhs | Scales with concurrent users and data storage; database size grows with history |
| **Voice/Speech Services** | ₹50–80K | Hindi/regional language support; pay-per-minute |
| **Monitoring & Observability** | ₹30–50K | DataDog, Sentry, analytics tools |
| **Team Salaries** (8–10 FTE in India) | ₹40–60 lakhs | Senior engineers, PM, clinical advisor |
| **Customer Support & Operations** | ₹10–15K | Chat support, incident response |
| **Legal & Compliance** | ₹5–10K | Data protection audits, privacy policy updates |

**Total Monthly:** ₹50–90 lakhs for 100K MAU (~₹5–9 per MAU/month in variable costs)

### 18.2 Revenue Models (Not Core to v1, but for Sustainability)

- **Freemium:** Core features free (mood log, basic chat, insights); premium = advanced analytics, extended history, offline journal access (students pay ₹99–199/month)
- **B2B2C (Institution Licensing):** Schools/coaching institutes pay per-student license (₹50–200/student/year) for cohort analytics + counselor integration; students use free within institution
- **Enterprise (Government/NGO):** Bulk licensing for educational policy initiatives, scholarship programs
- **Grants & Impact Funding:** Mental health-focused impact investors, government wellness initiatives (PMJDY, Pradhan Mantri schemes)

---

## 19. Glossary of Terms

| Term | Definition |
|---|---|
| **Journaling** | Free-form text (or voice) entry where students express their thoughts, feelings, and experiences without structure |
| **Mood Logging** | Quick, structured emotional check-ins (e.g., stress level 1–10, energy, sleep quality) |
| **GenAI / LLM** | Generative AI / Large Language Model — the backbone providing conversational responses and text analysis |
| **Pattern Detection** | System's ability to identify recurring emotional/behavioral themes across a student's journal history |
| **Escalation** | Process of identifying crisis-level distress and routing the student to appropriate human support |
| **Hyper-Personalization** | Adapting coping strategies and responses based on the student's unique history, preferences, and context (not one-size-fits-all) |
| **Coping Strategy** | Specific technique or practice recommended to manage stress or difficult emotions (e.g., breathing exercise, reframing) |
| **Trigger** | Situation, event, or thought pattern that initiates or intensifies emotional distress |
| **Tier (Safety)** | Classification of distress severity — Tier 1 (routine stress) to Tier 3 (crisis) — determining system response |
| **B2C** | Business-to-Consumer — direct product offering to individual students |
| **B2B2C** | Business-to-Business-to-Consumer — product sold through institutions (schools, coaching centers) to students |
| **Consent Model** | Framework defining what data is shared with whom (guardians, institutions) and under what conditions |
| **Vector DB** | Database optimized for storing and searching high-dimensional embeddings (text representations), enabling semantic similarity matching |

---

## 20. Appendix: Sample Coping Strategy Library

The AI does not present all of these at once. Instead, it selects 1–2 based on real-time context (student's stated need, what's worked before, time available, etc.).

### Pre-Exam Anxiety (Acute)
- **4-7-8 Breathing:** Inhale for 4 counts, hold 7, exhale 8. Calms the nervous system fast.
- **Grounding (5 Senses):** Notice 5 things you see, 4 you hear, 3 you feel, 2 you smell, 1 you taste. Brings focus to present moment.
- **Thought Stopping:** When catastrophic thoughts begin ("I'll fail"), mentally say "STOP," pause, then ask "Is this a fact or a fear?"

### Comparison-Driven Shame
- **Fact vs. Feeling Check:** "Your score is a number; it doesn't define your worth. What feelings are attached to the score?"
- **Rumination Redirect:** "Comparing yourself to one peer's outcome ignores: (a) their different study path, (b) test variance, (c) their own stress you don't see."
- **Self-Compassion Break:** "I'm struggling right now, but that's okay. Many students struggle. How would I treat a friend in this moment?"

### Burnout / Exhaustion
- **Rest Validation:** "Resting is not lazy. Your mind and body need recovery to actually learn and perform. A rest day is productive."
- **Workload Audit:** "Let's look at your week. Are you actually overcommitted, or does it *feel* that way because of how you're speaking to yourself about it?"
- **Micro-Break Ritual:** "Stand up, step outside for 2 minutes, feel fresh air, look at something far away. Tiny breaks compound."

### Family Pressure / Conflict
- **Boundary Statement:** "Your parents' dream and your well-being are not the same thing. You can respect them while also protecting your mental health."
- **Conversation Script:** "If you're ready, here's a way to tell your parent, 'I'm feeling overwhelmed. I need support, not pressure, right now.'"
- **Autonomy Check:** "What's one small thing in your study plan you can own vs. what your parents dictate? Reclaiming even 10% of control helps."

### Motivation Dips / Hopelessness
- **Why Check:** "Zoom out. Why did you start this journey? Not your parents' why, *your* why. Reconnect to that."
- **Progress Audit:** "You've been at this X weeks. What's one thing you can do now that you couldn't before? (Even small counts.)"
- **Next Small Step:** "Forget the whole mountain. What's the next 1 hour of focus? Can you commit to that?" (Motivation follows action, not vice versa.)

---

## 21. Appendix: Incident Response & Monitoring Protocol

### 21.1 Safety Incident Categories & Response

| Incident Type | Example | Response Time | Ownership |
|---|---|---|---|
| **False Positive Escalation** | AI flags a student as Tier 2 who was just using hyperbole ("I'll die if I fail this mock") | 1–2 hours review | Data Team validates, tunes classifier |
| **Missed Risk Signal** | Student shows crisis indicators but system doesn't flag (false negative) | Immediate review & escalation training | Clinical advisor + ML engineer co-review, retrain classifier |
| **User Escalation Rejection** | Student offered resources (helpline, counselor) but refuses or doesn't follow up | Follow-up conversation offered (not pushed) | Conversational AI tries gentler reframing; respects autonomy |
| **Consent Breach** | Student data shared with parents/institution without consent, or escalation override triggered incorrectly | Incident logged, user notified, process reviewed | Compliance lead investigates; may include legal review |
| **AI Harmful Response** | AI suggests something that worsens distress (e.g., minimizes, reinforces perfectionism) | Immediate response correction; user follow-up | Product team + clinical advisor review prompt; iterate |
| **Service Unavailability** | Chatbot offline, journaling can't be saved, voice input fails | Restore service within 30 minutes; communicate status | Infrastructure lead owns SLA |

### 21.2 Weekly Safety Metrics Review

Every Friday, the product team reviews:
- Number of Tier 2/3 escalations (should be <2% of active users weekly; spike = investigate)
- False positive rate of safety classifier (target: <5%)
- User follow-up on escalation resources (% who click the helpline link, reach out to counselor)
- Any new patterns in escalation content (e.g., spike in family-conflict triggers = context for coaching institutes)
- Qualitative review of 5–10 flagged incidents for tone/appropriateness

---

## 22. Product Success Metrics Deep Dive

### 22.1 Tier 1: Engagement Metrics

| Metric | Target (v1) | How It's Measured |
|---|---|---|
| DAU / MAU Ratio | >40% | Active users daily / monthly active users |
| Avg. Mood Logs per User per Week | >4 | Sum of mood logs / active users / number of weeks |
| Journal Entry Frequency | >2 entries/week (opt-in feature) | Journals written / active users / weeks; note: journaling is optional, so participation % also matters |
| Chat Message Avg per User per Month | >8 conversations, 30+ messages | Indicates people use it for real-time support, not just logging |
| Feature Engagement Mix | 60% logging, 40% chat/insights | Logging should be the base; chat/insights add value on top |

### 22.2 Tier 2: Wellness Outcome Metrics (Primary Success Signal)

| Metric | Target (v1) | How It's Measured |
|---|---|---|
| **Perceived Stress Improvement** | 25% of users report ↓ stress over 4 weeks | Lightweight in-app surveys at day 1, week 2, week 4 ("How is your stress level compared to when you started?") |
| **Mood Trend Over Time** | Avg. mood score improves 15–20% from first week to week 4 | Longitudinal analysis of mood dimension scores (stress, energy, sleep) |
| **Journal Sentiment Positivity Shift** | Language sentiment becomes less negative week-over-week | NLP sentiment analysis of journal entries; track ratio of positive/negative words |
| **Sleep & Energy Improvement** | 20% of users report improved sleep/energy in monthly insights | Subset of mood dimensions tracking sleep and energy specifically |
| **Feature Helpfulness Rating** | >70% of coping strategies rated as "helpful" or "somewhat helpful" | Post-coping-engagement micro-survey: "Did that help?" (thumbs up/down or 1-5) |

### 22.3 Tier 3: Safety & Trust Metrics

| Metric | Target (v1) | How It's Measured |
|---|---|---|
| **Safety Classifier Precision** | >95% (if it flags Tier 2+, it's actually concerning) | Review of flagged incidents; false positive count / total flags |
| **Escalation Completeness** | 80%+ of Tier 2+ students complete escalation flow (click resource, acknowledge) | Funnel tracking: flagged → resource offered → resource clicked → follow-up engagement |
| **Consent Transparency Score** | 90%+ of users understand their privacy settings | Post-onboarding survey: "Explain back to me what data is shared with your parents [if applicable]" |
| **Trust in Tool (NPS-style)** | >40 Net Promoter Score (would recommend to a friend) | "How likely are you to recommend this to a friend preparing for the exam?" (0-10) |

### 22.4 Tier 4: Institutional & Aggregate Metrics

| Metric | Target (Phase 2+) | How It's Measured |
|---|---|---|
| **Cohort Stress Trend** (for institutions opting in) | Detect spikes tied to mock tests, reduce after follow-up support | Aggregate anonymous mood trend across institution; compare with event calendar |
| **Counselor Triage Efficiency** | Reduce counselor response time to high-need students by 50% | Time from escalation flag → counselor awareness / intervention |
| **Retention through Exam** | >80% of users active in final month before exam | Longitudinal retention funnel: active at week 1 → week 8 → exam date |

---

## 23. Known Challenges & Open Research Questions

1. **LLM Hallucination Risk in Safety Context:** How do we ensure the AI doesn't false-assure a student in crisis ("You'll be fine, you're overthinking") when the student is actually in serious distress?
   - *Mitigation:* Conservative safety classifier tuning; human review of escalations during pilot; explicit training of conversational AI to defer to human help when uncertain

2. **Cultural Nuance in Mental Health Language:** Concepts like "burnout," "self-care," "mental health" are still stigmatized or unfamiliar in many Indian contexts. How do we speak to students in a way that feels culturally resonant?
   - *Mitigation:* Involve Indian clinical psychologists and educators in prompt engineering; test with regional groups; iterate based on feedback

3. **Exam-Specific vs. General Wellness Balance:** Should the tool actively discourage certain study practices (e.g., "studying until midnight is burnout")? Or respect the student's (or parents') definitions of healthy?
   - *Mitigation:* Frame as observations, not prescriptions ("I notice you study until 1 AM and sleep 5 hours. How is that working for you?"); avoid judgment; respect autonomy

4. **Scaling Safety Review:** With thousands of escalations, how do we manually review false positives without becoming a bottleneck?
   - *Mitigation:* Invest in classifier tuning; set escalation thresholds conservatively (over-flag is better); build efficient review workflows; may require part-time clinical staff

5. **Effectiveness Attribution:** How much of mood improvement is due to the app vs. just time, studying less, or support from family? 
   - *Mitigation:* Use comparison cohorts (if available) in partner institutions; control for time-based confounds; focus on engagement metrics and correlational studies rather than causal claims initially



---

## 24. Go-to-Market (GTM) Strategy

### 24.1 Target Launch Markets (Phased)

**Phase 1: Pilot & Early Launch (Months 1–3)**
- **Geography:** Metro cities (Bangalore, Delhi, Mumbai, Hyderabad) + one Tier-2 city (e.g., Pune)
- **User Segment:** IIT/NEET aspirants (highest awareness, most tech-savvy)
- **Channels:** Coaching partnerships; Reddit/Discord; counselor networks

**Phase 2: Regional Expansion (Months 4–6)**
- **Geography:** Tier-2/Tier-3 cities with coaching presence
- **User Segment:** Board exam + entrance exam students; adult UPSC/CAT aspirants
- **Channels:** Coaching partnerships; school recommendations

**Phase 3: National & International (Months 7–12+)**
- **Geography:** All-India; explore South Asia (NEET/JEE prep in neighboring countries)
- **Channels:** Direct B2C (app stores, social); B2B2C (institutions); word-of-mouth

### 24.2 Messaging & Positioning

**Core Tagline:** "Your Mental Wellness Companion for High-Stakes Exams — Always There, Always Listening"

**For Students:** "Feel less alone during exam prep. Get personalized support from an AI that actually understands your stress." (24/7, non-judgment, real personalization)

**For Parents:** "Know your child is getting support. Optional check-ins keep you in the loop *if* they choose." (Peace of mind, early warning)

**For Institutions:** "Understand your students' well-being at scale. Reduce crisis interventions with early detection." (Risk mitigation, retention, compliance)

### 24.3 Acquisition Channels & Estimated CAC

| Channel | Est. CAC | Y1 Volume | Notes |
|---|---|---|---|
| Coaching Institute Partnerships | ₹0–50 | 10K–50K | Institutional licensing; high intent |
| School Counselor Referrals | ₹100–300 | 2K–5K | Trusted source; credibility-building |
| Organic (Reddit, Discord, Forums) | ₹30–100 | 5K–15K | Viral in niche; self-selecting cohort |
| Paid Social | ₹150–400 | 10K–30K | Broad reach; requires strong creative |
| Referral/Word-of-Mouth | ₹20–50 | 5K–20K | Powerful post-pilot launch |
| School Outreach (Direct) | ₹200–500 | 1K–5K | High-touch; strategic partnerships |
| Search (SEO/SEM) | ₹100–250 | 3K–10K | Long-term ROI on exam keywords |

**Target Year 1 Acquisition:** 20K–50K users across all channels

### 24.4 Retention & Viral Loop

- **Perceived Personalization:** Each interaction tailored to their history — clear vs. generic apps
- **Real Utility:** Not just logging, but genuine help (coping strategies, insights)
- **Habit Formation:** Gentle nudges at self-selected times (no guilt)
- **Long-Horizon Value:** Monthly insights showing mood/resilience trends

**Referral Mechanics:**
- "Invite a friend preparing for exams" — optional, lightweight
- In-app delight: "This helped me! Share with a friend?"
- Post-exam: "Tell us how we helped; share with friends"

---

## 25. Risk Mitigation & Contingency Plans

| Risk | Likelihood | Severity | Mitigation |
|---|---|---|---|
| LLM generates harmful advice | Low–Med | High | Strict guardrails; human review; fine-tuning |
| Safety classifier misses crisis | Low | Critical | Conservative thresholds; spot-checks; clinical review |
| Institutional partners pull out (privacy concerns) | Medium | Medium | Transparent consent; no data sales; legal alignment upfront |
| Backlash on parent escalation without clear consent | Medium | High | Clear consent flows; private journaling default; Tier 3 only |
| Low post-launch engagement | Medium | Medium | Strong onboarding; personalization by day 3; reengagement emails |
| LLM API cost scaling | Medium | Medium | Monitor usage; consider smaller fine-tuned models; caching |
| Regulatory change (data protection) | Low | High | Quarterly legal review; compliance buffer; agile updates |
| Competitor with bigger marketing | Medium | Medium | Moat via clinical credibility, safety depth, outcomes |

---

## 26. Success Stories & Expected Year 1 Outcomes

**Student Story #1: "From Spiraling to Self-Aware"**
> Ananya, 17, JEE prep. At peak stress (month 6). App reveals peer comparison drives 80% of her anxiety, not study ability. Tailored reframing conversations reduce spiral. Mock scores unchanged but stress ↓40%, sleep improved. Didn't need counselor — caught early. *Metrics:* mood trend improvement, sustained engagement through exam.

**Institutional Story: "Early Warning Multiplier"**
> Coaching center observes cohort stress spikes post-mock tests via aggregated dashboard. Restructures feedback sessions (less comparative), adds resilience workshops. Stress trend improves. Identifies 3 at-risk students for proactive counselor outreach. Center recommends product to peer institutes. *Metrics:* cohort stress improvement, reduced counselor crisis load.

**System-Level Impact: "Preventive vs. Crisis-Reactive"**
> Silent sufferers (like Arjun) get early intervention. Schools make data-informed workload decisions. Counselors freed from crisis-mode to focus on complex cases. *Metrics:* fewer mental health crises during exam season; improved institutional capacity planning; policy discussions on exam reform.

---

## 27. Final Recommendations & Strategic Priorities

### 27.1 Pre-Launch Critical Path

**Months 0–1: Clinical Advisory Board**
- Recruit 1–2 clinical psychologists (Indian exam-stress expertise)
- 1 psychiatrist (crisis management)
- 1 school counselor
- Commitment: Review safety protocol, validate coping strategies, shadow conversations, co-author escalation guides

**Months 1–2: Safety Protocol Design**
- Risk classification system + examples
- Escalation tiers/responses with clinical input
- Consent/notification model
- Get legal review; beta test with 10–20 users; iterate

**Months 2–4: Engineering & LLM Fine-Tuning**
- Build MVP (F1–F9)
- Fine-tune LLM for exam-specific, culturally appropriate responses
- Stress-test safety classifier; build human review workflow
- Comprehensive escalation logging

**Months 3–4: Closed Pilot**
- 500–1K students in 1–2 partner institutions
- Daily monitoring; all Tier 2+ escalations reviewed within 24 hours
- Weekly retrospectives; rapid iteration
- Collect qualitative feedback on tone, personalization, trust

**Month 5: Public v1 Launch**
- Expand to 5–10 partners; activate public channels (social, app store)
- Scale support + escalation feedback loop

### 27.2 Key Success Factors (Non-Negotiable)

1. **Clinical Credibility:** Built *with* real mental health expertise, not just ML. This is the moat.
2. **Safety-First Design:** Never optimize engagement at safety's expense.
3. **Trust Through Privacy:** Default to confidentiality. Don't over-share with parents/institutions.
4. **Personalization Depth:** Each response tailored to their history/context — not generic.
5. **India-First Design:** Culturally attuned to family dynamics, exam culture, gender differences in help-seeking. Don't port Western models directly.
6. **Transparent Limitations:** Be explicit: not therapy, not diagnosis, not a crisis hotline. Build trust through honesty.

### 27.3 Longer-Term Vision (Year 2+)

- Become the de facto mental wellness companion for Indian exam-stressed students
- Integrate with school/coaching systems as standard wellness infrastructure
- Generate anonymized, consented research on mental health patterns in exam prep (inform policy, exam reform discussions)
- Global expansion to other high-stress student populations (medical entrance exams in South Asia, etc.)
- Partner with mental health institutions for rigorous outcome research (RCTs if feasible)

---

## 28. Core Guiding Principles

> **Principle 1 — Safety Over Growth:** Never compromise on safety, privacy, or clinical integrity to increase engagement or accelerate to market. A smaller, safer, clinically sound product will outlast a feature-rich, compromised one.

> **Principle 2 — Empathy in Design:** Every feature, every prompt, every notification should pass one test: "Would a compassionate human say/do this?" If not, rewrite.

> **Principle 3 — Transparency Over Mystique:** Be explicit about what the AI can and cannot do. Mystifying it as a "therapist" or overstating its capabilities will backfire when reality sets in.

> **Principle 4 — Outcomes Over Metrics:** Success is measured not by usage numbers or retention, but by students feeling less alone, more equipped, and ultimately able to ask for real human help when they need it.

> **Principle 5 — Cultural Humility:** The team building this must *learn* from Indian educators, counselors, families, and students — not just copy-paste Western mental health frameworks. Context matters immensely.

---

## 29. Document Control & Next Steps

| Version | Date | Status |
|---|---|---|
| v1.0 | June 27, 2026 | Initial comprehensive PRD; ready for stakeholder review |
| v1.1 (Planned) | Post-pilot (Oct 2026) | Pilot learnings; feature prioritization; pricing finalization |

**Next Review Date:** Post-pilot phase completion

**Owned By:** Product Team  
**Stakeholders:** Engineering, Clinical Advisory, Design, Data, Legal/Compliance

**Action Items for Stakeholders:**
- [ ] **Product:** Share with key stakeholders; gather alignment feedback; finalize roadmap
- [ ] **Engineering:** Technical architecture review; confirm tech stack selections; identify dependencies
- [ ] **Clinical Team:** Advisory board recruitment; conduct safety protocol workshops
- [ ] **Design:** UX specification for journeys A–D; accessibility audit plan
- [ ] **Legal:** Data Protection Impact Assessment (DPIA) for DPDP Act compliance; privacy policy draft

---

**END OF PRODUCT REQUIREMENTS DOCUMENT**

*This is a living document. As the product evolves and market feedback informs priorities, all sections should be revisited quarterly. Particularly critical: Section 8 (Safety & Escalation), Section 15 (Technical Architecture), and Section 22 (Success Metrics) should be reviewed with clinical and engineering teams before every launch phase.*

*For questions, concerns, or feedback on this PRD, contact the Product Team.*
