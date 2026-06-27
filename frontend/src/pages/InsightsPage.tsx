// src/pages/InsightsPage.tsx
// Insights page showing weekly trends

import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { Brain, TrendingUp, TrendingDown, Minus, Target } from 'lucide-react';

export default function InsightsPage() {
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const res = await api.getWeeklyInsights();
      if (res?.data) {
        setInsights(res.data);
      }
    } catch (err) {
      console.error("Failed to load insights", err);
    } finally {
      setLoading(false);
    }
  };

  const renderTrendIcon = (trending: string) => {
    if (trending === 'improving') return <TrendingUp size={24} color="var(--success)" />;
    if (trending === 'declining') return <TrendingDown size={24} color="var(--danger)" />;
    return <Minus size={24} color="var(--text-secondary)" />;
  };

  if (loading) {
    return (
      <div className="fade-in text-center" style={{ padding: 'var(--space-3xl)' }}>
        <div className="typing-indicator" style={{ justifyContent: 'center' }}>
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
        </div>
        <p className="mt-md text-muted">Analyzing your week...</p>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">
          <Brain size={28} style={{ display: 'inline', marginRight: '0.75rem' }} />
          Weekly Insights
        </h1>
        <p className="page-subtitle">Patterns and reflections from your recent logs.</p>
      </div>

      {!insights || (!insights.themes.length && !insights.mood_trend.length) ? (
        <div className="card text-center text-muted" style={{ padding: 'var(--space-3xl)' }}>
          <Target size={40} style={{ marginBottom: 'var(--space-md)', opacity: 0.4 }} />
          <p>Not enough data yet.</p>
          <p className="text-sm mt-xs">Keep journaling and logging your mood to generate weekly insights.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-lg stagger-children">
          {/* AI Highlight */}
          {insights.highlight && (
            <div className="card slide-up" style={{ background: 'var(--glass-bg)', borderColor: 'var(--primary-400)' }}>
              <div className="card-header">
                <div className="card-title">AI Reflection</div>
              </div>
              <div style={{ lineHeight: 1.8, fontSize: 'var(--font-size-base)', color: 'var(--text-primary)' }}>
                {insights.highlight.split('\n').map((line: string, i: number) => (
                  <p key={i} style={{ minHeight: line ? 'auto' : '1rem' }}>{line}</p>
                ))}
              </div>
            </div>
          )}

          <div className="grid-2">
            {/* Trend Summary */}
            <div className="card slide-up">
              <div className="card-header">
                <div className="card-title">Wellness Trend</div>
                {renderTrendIcon(insights.language_shift?.trending)}
              </div>
              <p className="text-sm text-muted">
                Your overall wellness sentiment is <strong>{insights.language_shift?.trending}</strong> compared to last week.
              </p>
              
              <div className="mt-lg">
                <h4 className="text-sm mb-sm text-secondary">Stress Trend (Last 7 Logs)</h4>
                <div className="flex items-end gap-sm" style={{ height: '100px', paddingBottom: '10px', borderBottom: '1px solid var(--border-subtle)' }}>
                  {insights.mood_trend.slice(-7).map((score: number, idx: number) => {
                    const height = `${(score / 10) * 100}%`;
                    return (
                      <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', width: '100%' }}>
                          <div style={{ 
                            width: '100%', 
                            height, 
                            background: score > 7 ? 'var(--danger)' : score > 4 ? 'var(--warning)' : 'var(--success)',
                            borderRadius: '4px 4px 0 0',
                            opacity: 0.8
                          }} title={`Stress: ${score}`} />
                        </div>
                        <span className="text-xs text-muted mt-xs">{score}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Themes */}
            <div className="card slide-up">
              <div className="card-header">
                <div className="card-title">Recurring Themes</div>
              </div>
              <div className="flex flex-col gap-md">
                {insights.themes.map((t: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center p-md" style={{ background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                    <span style={{ textTransform: 'capitalize', fontWeight: 500 }}>
                      {t.theme.replace(/_/g, ' ')}
                    </span>
                    <span className="insight-badge neutral">
                      {t.frequency} occurrence{t.frequency > 1 ? 's' : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          {insights.recommendations && insights.recommendations.length > 0 && (
            <div className="card slide-up">
              <div className="card-header">
                <div className="card-title">Actionable Recommendations</div>
              </div>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
                {insights.recommendations.map((rec: string, idx: number) => (
                  <li key={idx} style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
