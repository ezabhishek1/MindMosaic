// src/pages/DashboardPage.tsx
// Main dashboard — daily overview with mood, recent journal, quick actions

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import MoodSelector from '../components/MoodSelector';
import {
  BookOpen, MessageCircle, TrendingUp, Sun, Moon,
  Coffee, Zap, BedDouble, Target, ArrowRight,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [moodSummary, setMoodSummary] = useState<any>(null);
  const [recentEntries, setRecentEntries] = useState<any[]>([]);
  const [showMoodLog, setShowMoodLog] = useState(false);
  const [moodLogged, setMoodLogged] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [summaryRes, entriesRes] = await Promise.all([
        api.getMoodSummary(7).catch(() => null),
        api.getJournalEntries(1, 3).catch(() => null),
      ]);
      if (summaryRes?.data) setMoodSummary(summaryRes.data);
      if (entriesRes?.data) setRecentEntries(entriesRes.data);
    } catch { /* Silent — dashboard can load partially */ }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: 'Good morning', icon: <Sun size={24} /> };
    if (hour < 17) return { text: 'Good afternoon', icon: <Coffee size={24} /> };
    return { text: 'Good evening', icon: <Moon size={24} /> };
  };

  const greeting = getGreeting();

  const handleMoodLogged = () => {
    setMoodLogged(true);
    setShowMoodLog(false);
    loadDashboardData();
    setTimeout(() => setMoodLogged(false), 3000);
  };

  const getTrendIcon = (trend?: string) => {
    if (trend === 'improving') return <span style={{ color: 'var(--success)' }}>↗ Improving</span>;
    if (trend === 'declining') return <span style={{ color: 'var(--danger)' }}>↘ Needs attention</span>;
    return <span style={{ color: 'var(--text-secondary)' }}>→ Stable</span>;
  };

  return (
    <div className="fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div className="flex items-center gap-md">
          <span style={{ color: 'var(--primary-400)' }}>{greeting.icon}</span>
          <div>
            <h1 className="page-title">{greeting.text}, {user?.name || 'there'}</h1>
            <p className="page-subtitle">Here's your wellness overview for today</p>
          </div>
        </div>
      </div>

      {/* Mood logged success */}
      {moodLogged && (
        <div className="card slide-up" style={{
          background: 'var(--success-soft)', borderColor: 'var(--success)',
          marginBottom: 'var(--space-lg)', padding: 'var(--space-md) var(--space-lg)',
        }}>
          ✨ Mood logged! Tracking your wellness helps you see patterns over time.
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid-3 stagger-children" style={{ marginBottom: 'var(--space-2xl)' }}>
        <button
          className="card"
          onClick={() => setShowMoodLog(!showMoodLog)}
          style={{ cursor: 'pointer', textAlign: 'left', border: showMoodLog ? '1px solid var(--primary-400)' : undefined }}
        >
          <div className="flex items-center gap-md">
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Target size={22} color="var(--success)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>Log Mood</div>
              <div className="text-xs text-muted">Quick check-in</div>
            </div>
          </div>
        </button>

        <button
          className="card"
          onClick={() => navigate('/journal')}
          style={{ cursor: 'pointer', textAlign: 'left' }}
        >
          <div className="flex items-center gap-md">
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.05))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <BookOpen size={22} color="var(--primary-400)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>Write Journal</div>
              <div className="text-xs text-muted">Brain dump</div>
            </div>
          </div>
        </button>

        <button
          className="card"
          onClick={() => navigate('/chat')}
          style={{ cursor: 'pointer', textAlign: 'left' }}
        >
          <div className="flex items-center gap-md">
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <MessageCircle size={22} color="var(--accent-500)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>Talk to AI</div>
              <div className="text-xs text-muted">Get support</div>
            </div>
          </div>
        </button>
      </div>

      {/* Mood Logger */}
      {showMoodLog && (
        <div className="card slide-up" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div className="card-header">
            <div className="card-title">How are you feeling right now?</div>
          </div>
          <MoodSelector onComplete={handleMoodLogged} />
        </div>
      )}

      {/* Stats Row */}
      <div className="grid-4 stagger-children" style={{ marginBottom: 'var(--space-2xl)' }}>
        {[
          { label: 'Avg Stress', value: moodSummary?.avgStress?.toFixed(1) || '—', icon: <Zap size={18} />, color: 'var(--danger)' },
          { label: 'Motivation', value: moodSummary?.avgMotivation?.toFixed(1) || '—', icon: <Target size={18} />, color: 'var(--success)' },
          { label: 'Energy', value: moodSummary?.avgEnergy?.toFixed(1) || '—', icon: <Coffee size={18} />, color: 'var(--accent-500)' },
          { label: 'Sleep', value: moodSummary?.avgSleep?.toFixed(1) || '—', icon: <BedDouble size={18} />, color: 'var(--info)' },
        ].map(({ label, value, icon, color }) => (
          <div className="card stat-card" key={label}>
            <div style={{ color, marginBottom: 'var(--space-sm)' }}>{icon}</div>
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>

      {/* Wellness Trend */}
      {moodSummary && (
        <div className="card" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div className="card-header">
            <div>
              <div className="card-title">
                <TrendingUp size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
                This Week's Trend
              </div>
            </div>
            {getTrendIcon(moodSummary.trend)}
          </div>
          <p className="text-sm text-muted">
            Based on {moodSummary.totalLogs} mood check-in{moodSummary.totalLogs !== 1 ? 's' : ''} this week.
            {moodSummary.totalLogs < 3 ? ' Log more to see better patterns!' : ''}
          </p>
        </div>
      )}

      {/* Recent Journal Entries */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Recent Journal Entries</div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/journal')}>
            View all <ArrowRight size={14} />
          </button>
        </div>

        {recentEntries.length === 0 ? (
          <div className="text-center text-muted" style={{ padding: 'var(--space-2xl)' }}>
            <BookOpen size={32} style={{ marginBottom: 'var(--space-md)', opacity: 0.5 }} />
            <p>No journal entries yet.</p>
            <p className="text-sm" style={{ marginTop: 'var(--space-xs)' }}>
              Start writing to get personalized AI insights about your wellness.
            </p>
            <button className="btn btn-primary mt-md" onClick={() => navigate('/journal')}>
              Write your first entry
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-md stagger-children">
            {recentEntries.map((entry: any) => (
              <div
                key={entry.id}
                className="insight-card"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate('/journal')}
              >
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-sm)' }}>
                  <span className="text-xs text-muted">
                    {new Date(entry.timestamp).toLocaleDateString('en-US', {
                      weekday: 'short', month: 'short', day: 'numeric',
                    })}
                  </span>
                  {entry.emotional_tone && (
                    <span className={`insight-badge ${
                      entry.sentiment_score > 0 ? 'positive' : entry.sentiment_score < -0.3 ? 'negative' : 'neutral'
                    }`}>
                      {entry.emotional_tone?.replace(/_/g, ' ')}
                    </span>
                  )}
                </div>
                <p className="text-sm" style={{ lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  {entry.text?.substring(0, 150)}{entry.text?.length > 150 ? '...' : ''}
                </p>
                {entry.detected_themes && (
                  <div className="theme-tags mt-sm">
                    {(typeof entry.detected_themes === 'string'
                      ? JSON.parse(entry.detected_themes)
                      : entry.detected_themes || []
                    ).slice(0, 3).map((theme: string) => (
                      <span className="theme-tag" key={theme}>{theme.replace(/_/g, ' ')}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
