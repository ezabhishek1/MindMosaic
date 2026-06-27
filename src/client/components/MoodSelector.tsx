// src/components/MoodSelector.tsx
// Multi-dimensional mood input component
// 4 sliders: stress, motivation, energy, sleep quality

import { useState } from 'react';
import { api } from '../lib/api';
import { Zap, Target, Coffee, BedDouble } from 'lucide-react';

interface MoodSelectorProps {
  onComplete: () => void;
}

export default function MoodSelector({ onComplete }: MoodSelectorProps) {
  const [mood, setMood] = useState({
    stress: 5,
    motivation: 5,
    energy: 5,
    sleep_quality: 5,
  });
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const dimensions = [
    { key: 'stress', label: 'Stress Level', icon: <Zap size={16} />, lowLabel: 'Calm', highLabel: 'Stressed', color: 'var(--danger)' },
    { key: 'motivation', label: 'Motivation', icon: <Target size={16} />, lowLabel: 'Low', highLabel: 'Driven', color: 'var(--success)' },
    { key: 'energy', label: 'Energy', icon: <Coffee size={16} />, lowLabel: 'Drained', highLabel: 'Energized', color: 'var(--accent-500)' },
    { key: 'sleep_quality', label: 'Sleep Quality', icon: <BedDouble size={16} />, lowLabel: 'Poor', highLabel: 'Great', color: 'var(--info)' },
  ] as const;

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await api.logMood(mood, undefined, note || undefined);
      onComplete();
    } catch (err: any) {
      console.error('Failed to log mood:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mood-selector">
        {dimensions.map(({ key, label, icon, lowLabel, highLabel, color }) => (
          <div className="mood-dimension" key={key}>
            <div className="mood-dimension-header">
              <span className="mood-dimension-label">
                <span style={{ color }}>{icon}</span> {label}
              </span>
              <span className="mood-dimension-value" style={{ color }}>
                {mood[key as keyof typeof mood]}
              </span>
            </div>
            <input
              type="range"
              className="mood-slider"
              min={1}
              max={10}
              value={mood[key as keyof typeof mood]}
              onChange={(e) => setMood(prev => ({ ...prev, [key]: parseInt(e.target.value) }))}
              aria-label={label}
              style={{
                background: `linear-gradient(to right, ${color} ${((mood[key as keyof typeof mood] - 1) / 9) * 100}%, var(--bg-input) ${((mood[key as keyof typeof mood] - 1) / 9) * 100}%)`,
              }}
            />
            <div className="flex justify-between text-xs text-muted">
              <span>{lowLabel}</span>
              <span>{highLabel}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="input-group mt-lg">
        <label className="input-label">Quick note (optional)</label>
        <input
          className="input"
          type="text"
          placeholder="e.g., after mock test, morning check-in..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-label="Optional note"
        />
      </div>

      <button
        className="btn btn-primary mt-lg"
        onClick={handleSubmit}
        disabled={submitting}
      >
        {submitting ? 'Saving...' : '✨ Log Mood'}
      </button>
    </div>
  );
}
