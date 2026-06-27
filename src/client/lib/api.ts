// src/lib/api.ts
// API client for communicating with the backend

const API_BASE = 'http://localhost:3001/api';

class ApiClient {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  getToken(): string | null {
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `API error: ${response.status}`);
    }

    return data;
  }

  // ─── Auth ────────────────────────────────────
  async register(body: {
    email: string;
    password: string;
    name: string;
    age: number;
    exam_type: string;
    exam_date?: string;
  }) {
    const result = await this.request<any>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (result.data?.token) {
      this.setToken(result.data.token);
    }
    return result;
  }

  async login(email: string, password: string) {
    const result = await this.request<any>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (result.data?.token) {
      this.setToken(result.data.token);
    }
    return result;
  }

  async getProfile() {
    return this.request<any>('/auth/profile');
  }

  // ─── Journal ─────────────────────────────────
  async createJournalEntry(text: string) {
    return this.request<any>('/journal', {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  }

  async getJournalEntries(page = 1, limit = 20) {
    return this.request<any>(`/journal?page=${page}&limit=${limit}`);
  }

  async getJournalEntry(id: string) {
    return this.request<any>(`/journal/${id}`);
  }

  async getWeeklyInsights() {
    return this.request<any>('/journal/insights/weekly');
  }

  // ─── Chat ────────────────────────────────────
  async sendChatMessage(message: string, conversationId?: string) {
    return this.request<any>('/chat', {
      method: 'POST',
      body: JSON.stringify({
        message,
        conversation_id: conversationId,
      }),
    });
  }

  async getConversations() {
    return this.request<any>('/chat/conversations');
  }

  // ─── Mood ────────────────────────────────────
  async logMood(moodDimensions: {
    stress: number;
    motivation: number;
    energy: number;
    sleep_quality: number;
  }, context?: string, note?: string) {
    return this.request<any>('/mood', {
      method: 'POST',
      body: JSON.stringify({
        mood_dimensions: moodDimensions,
        context,
        note,
      }),
    });
  }

  async getMoodHistory(days = 30) {
    return this.request<any>(`/mood?days=${days}`);
  }

  async getMoodSummary(days = 7) {
    return this.request<any>(`/mood/summary?days=${days}`);
  }

  // ─── Health ──────────────────────────────────
  async healthCheck() {
    return this.request<any>('/health');
  }
}

export const api = new ApiClient();
