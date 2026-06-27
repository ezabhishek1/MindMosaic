// src/pages/JournalPage.tsx
// Journal writing and viewing page

import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { BookOpen, Sparkles, Loader, AlertTriangle, Phone } from 'lucide-react';

export default function JournalPage() {
  const [text, setText] = useState('');
  const [entries, setEntries] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [lastResult, setLastResult] = useState<any>(null);
  const [showWriter, setShowWriter] = useState(true);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const res = await api.getJournalEntries(1, 20);
      if (res?.data) setEntries(res.data);
    } catch { /* silent */ }
  };

  const handleSubmit = async () => {
    if (text.trim().length < 10) return;
    setSubmitting(true);
    setLastResult(null);

    try {
      const result = await api.createJournalEntry(text);
      setLastResult(result.data);
      setText('');
      loadEntries();
    } catch (err: any) {
      setLastResult({ error: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">
          <BookOpen size={28} style={{ display: 'inline', marginRight: '0.75rem' }} />
          Journal
        </h1>
        <p className="page-subtitle">Write freely. No judgement, no grades — just you.</p>
      </div>

      {/* Writer Toggle */}
      <div className="flex gap-sm mb-lg">
        <button
          className={`btn ${showWriter ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setShowWriter(true)}
        >
          ✍️ Write
        </button>
        <button
          className={`btn ${!showWriter ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setShowWriter(false)}
        >
          📖 Past Entries ({entries.length})
        </button>
      </div>

      {showWriter && (
        <div className="card slide-up" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div className="card-header">
            <div>
              <div className="card-title">Today's Entry</div>
              <div className="card-subtitle">Write what's on your mind. The AI will analyze themes and provide personalized insights.</div>
            </div>
            <span className="text-xs text-muted">{text.length} / 5000</span>
          </div>

          <textarea
            className="input w-full"
            style={{ minHeight: '200px', fontSize: 'var(--font-size-base)', lineHeight: 1.8 }}
            placeholder="Today I felt... / I'm stressed about... / Something good happened..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={5000}
            aria-label="Journal entry text"
          />

          <div className="flex justify-between items-center mt-md">
            <span className="text-xs text-muted">
              {text.length < 10 ? `At least 10 characters needed` : '✓ Ready to submit'}
            </span>
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={submitting || text.trim().length < 10}
            >
              {submitting ? (
                <><Loader size={16} className="spin" /> Analyzing...</>
              ) : (
                <><Sparkles size={16} /> Submit & Analyze</>
              )}
            </button>
          </div>
        </div>
      )}

      {/* AI Analysis Result */}
      {lastResult && !lastResult.error && (
        <div className="card slide-up" style={{ marginBottom: 'var(--space-2xl)', borderColor: 'var(--primary-400)' }}>
          {lastResult.status === 'escalation_required' ? (
            /* Safety Escalation */
            <div className="safety-banner" style={{ margin: 0 }}>
              <h3><AlertTriangle size={20} style={{ display: 'inline', marginRight: '0.5rem' }} /> We're here for you</h3>
              <p className="text-sm" style={{ margin: '0.5rem 0' }}>
                We noticed some things in your entry that we want to take seriously. Please reach out to one of these resources:
              </p>
              <div className="helpline-list">
                {[
                  { name: 'AASRA', phone: '9820466726', desc: '24/7 crisis helpline' },
                  { name: 'iCall', phone: '9152987821', desc: 'Emotional support' },
                  { name: 'Vandrevala Foundation', phone: '1860-2662-345', desc: 'Multilingual counseling (24/7)' },
                ].map(h => (
                  <div className="helpline-item" key={h.name}>
                    <Phone size={16} />
                    <div>
                      <a href={`tel:${h.phone}`}>{h.name}: {h.phone}</a>
                      <span className="text-xs text-muted" style={{ marginLeft: '0.5rem' }}>— {h.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Normal Analysis Result */
            <>
              <div className="card-header">
                <div className="card-title">
                  <Sparkles size={18} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--primary-400)' }} />
                  AI Analysis
                </div>
                {lastResult.analysis && (
                  <span className={`insight-badge ${
                    lastResult.analysis.sentiment_score > 0 ? 'positive' :
                    lastResult.analysis.sentiment_score < -0.3 ? 'negative' : 'neutral'
                  }`}>
                    {lastResult.analysis.emotional_tone?.replace(/_/g, ' ') || 'analyzed'}
                  </span>
                )}
              </div>

              {/* Detected themes */}
              {lastResult.analysis?.detected_themes && (
                <div style={{ marginBottom: 'var(--space-md)' }}>
                  <span className="text-xs text-muted" style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>Detected Themes:</span>
                  <div className="theme-tags">
                    {lastResult.analysis.detected_themes.map((theme: string) => (
                      <span className="theme-tag" key={theme}>{theme.replace(/_/g, ' ')}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* AI Response */}
              {lastResult.ai_response && (
                <div style={{
                  padding: 'var(--space-md) var(--space-lg)',
                  background: 'var(--bg-input)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '3px solid var(--primary-400)',
                  lineHeight: 1.8,
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)',
                }}>
                  {lastResult.ai_response.split('\n').map((line: string, i: number) => (
                    <p key={i} style={{ marginBottom: line ? '0.5rem' : '0' }}>{line}</p>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Error */}
      {lastResult?.error && (
        <div className="card slide-up" style={{ marginBottom: 'var(--space-lg)', background: 'var(--danger-soft)', borderColor: 'var(--danger)' }}>
          <p className="text-sm" style={{ color: 'var(--danger)' }}>{lastResult.error}</p>
        </div>
      )}

      {/* Past Entries */}
      {!showWriter && (
        <div className="flex flex-col gap-md stagger-children">
          {entries.length === 0 ? (
            <div className="card text-center text-muted" style={{ padding: 'var(--space-3xl)' }}>
              <BookOpen size={40} style={{ marginBottom: 'var(--space-md)', opacity: 0.4 }} />
              <p>No entries yet. Start writing to see your journal here.</p>
            </div>
          ) : (
            entries.map((entry: any) => (
              <div className="card" key={entry.id}>
                <div className="flex justify-between items-center mb-md">
                  <span className="text-xs text-muted">
                    {new Date(entry.timestamp || entry.created_at).toLocaleDateString('en-US', {
                      weekday: 'long', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                  </span>
                  <div className="flex gap-sm items-center">
                    {entry.safety_tier >= 2 && (
                      <span className="insight-badge negative">⚠ Flagged</span>
                    )}
                    {entry.emotional_tone && (
                      <span className={`insight-badge ${
                        (entry.sentiment_score || 0) > 0 ? 'positive' :
                        (entry.sentiment_score || 0) < -0.3 ? 'negative' : 'neutral'
                      }`}>
                        {entry.emotional_tone.replace(/_/g, ' ')}
                      </span>
                    )}
                  </div>
                </div>

                <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-md)' }}>
                  {entry.text}
                </p>

                {entry.detected_themes && (
                  <div className="theme-tags">
                    {(typeof entry.detected_themes === 'string'
                      ? JSON.parse(entry.detected_themes)
                      : entry.detected_themes || []
                    ).map((theme: string) => (
                      <span className="theme-tag" key={theme}>{theme.replace(/_/g, ' ')}</span>
                    ))}
                  </div>
                )}

                {entry.ai_response && (
                  <div style={{
                    marginTop: 'var(--space-md)', padding: 'var(--space-md) var(--space-lg)',
                    background: 'var(--bg-input)', borderRadius: 'var(--radius-lg)',
                    borderLeft: '3px solid var(--primary-400)',
                    fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', lineHeight: 1.7,
                  }}>
                    <span className="text-xs" style={{ color: 'var(--primary-400)', fontWeight: 600 }}>AI Reflection:</span>
                    <p style={{ marginTop: '0.25rem' }}>{entry.ai_response.substring(0, 300)}{entry.ai_response.length > 300 ? '...' : ''}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
