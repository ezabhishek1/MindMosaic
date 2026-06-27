# Mental Wellness Tracker API Reference

All endpoints (except `/auth/register` and `/auth/login`) require a JWT token in the Authorization header:
`Authorization: Bearer <token>`

## Authentication

### `POST /api/auth/register`
Create a new user account.
* **Body**: `email`, `password`, `name`, `age`, `exam_type`
* **Returns**: User object and JWT token.

### `POST /api/auth/login`
Authenticate user.
* **Body**: `email`, `password`
* **Returns**: User object and JWT token.

## Journal

### `POST /api/journal`
Submit a new journal entry. Automatically triggers safety checks and AI analysis.
* **Body**: `{ "text": "Today was a hard day..." }`
* **Returns**: Entry ID, AI analysis metadata, and personalized AI response.

### `GET /api/journal`
Get user's journal entries.
* **Query Params**: `page` (default 1), `limit` (default 20)
* **Returns**: Paginated list of entries with AI metadata.

### `GET /api/journal/insights/weekly`
Get aggregated weekly trends and AI reflections.
* **Returns**: Mood trends, top themes, and personalized AI recommendations.

## Chat Companion

### `POST /api/chat`
Send a message to the AI companion.
* **Body**: `{ "message": "I'm stressed about my mock test", "conversation_id": "optional-uuid" }`
* **Returns**: AI reply, coping strategies, and safety tier.

### `GET /api/chat/conversations`
Get chat history.

## Mood Tracking

### `POST /api/mood`
Log a multi-dimensional mood snapshot.
* **Body**: 
  ```json
  {
    "mood_dimensions": {
      "stress": 7,
      "motivation": 4,
      "energy": 3,
      "sleep_quality": 5
    }
  }
  ```

### `GET /api/mood/summary`
Get aggregated statistics (averages, trends) for the last N days.
