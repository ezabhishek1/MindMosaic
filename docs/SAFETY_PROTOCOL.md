# Safety Protocol & Escalation

Mental health applications carry immense responsibility. The Mental Wellness Tracker implements a **multi-tier safety protocol** to detect distress and intervene appropriately.

## The 4-Layer Detection Engine
Located in `src/services/safetyService.ts`, every journal entry and chat message passes through four layers before normal processing:

1. **Keyword Matching**: Fast detection of explicit crisis language (e.g., "suicide", "end it").
2. **Sentiment Analysis**: Measures emotional intensity and absolute language ("always fail", "never succeed").
3. **Temporal Patterns**: Looks at recent mood logs. A sudden spike in stress over 3 days increases the risk score.
4. **Context Analysis**: Crucial for Indian students. Differentiates academic hyperbole ("I'll die if I don't get into IIT") from genuine despair based on surrounding language.

## Escalation Tiers

### Tier 1: Routine Stress
* **Triggers**: Exam anxiety, fatigue, minor disappointments.
* **Action**: Normal AI companion engagement. Empathetic reflection and relevant coping strategies.
* **Example**: "I failed my mock test today."

### Tier 2: Elevated Concern
* **Triggers**: Severe hopelessness, extreme burnout, isolation, persistent self-blame.
* **Action**: AI gently surfaces concern, suggests human support, flags the conversation in the database for potential review.
* **Example**: "I'm completely burnt out and I don't see the point anymore. Everything is meaningless."

### Tier 3: Crisis (Immediate Risk)
* **Triggers**: Direct self-harm language, actionable intent.
* **Action**: Immediate interception. Normal AI response is suppressed. The system displays a non-dismissible banner with 24/7 crisis helplines (AASRA, Vandrevala Foundation).
* **Example**: "I want to end my life."

## Fallback Design
If the AI or classification engine errors out, the system defaults to **Tier 2 (Elevated Concern)**. It is always safer to over-escalate than to miss a crisis due to a server error.
